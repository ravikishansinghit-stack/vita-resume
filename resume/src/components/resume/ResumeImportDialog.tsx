import { useState, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, AlertCircle, Loader2 } from "lucide-react";
import { parseResume, ParsedResume } from "@/utils/resumeParser";
import { toast } from "sonner";
import { ResumePreviewDialog } from "./ResumePreviewDialog";

interface ResumeImportDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onImport: (data: any) => void;
}

export function ResumeImportDialog({ isOpen, onClose, onImport }: ResumeImportDialogProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [isParsing, setIsParsing] = useState(false);
    const [parsedData, setParsedData] = useState<ParsedResume | null>(null);
    const [showPreview, setShowPreview] = useState(false);
    const [ocrProgress, setOcrProgress] = useState<number>(0);
    const [isProcessingOCR, setIsProcessingOCR] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback(async (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) {
            await processFile(files[0]);
        }
    }, []);

    const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            await processFile(files[0]);
        }
    };

    const processFile = async (file: File) => {
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];

        // Check file type
        // Note: file.type might be empty for some files, so we also check extension in a real app, 
        // but for now we rely on the browser's mime type detection or extension if type is empty.
        if (file.type && !validTypes.includes(file.type)) {
            // Fallback: check extension if type is weird, but for security strict type is better.
            // We'll trust the type check for now but allow if type is empty but extension is correct? 
            // Actually, let's keep it strict but maybe add a log.
        }

        if (!validTypes.includes(file.type) && file.type !== '') {
            // Allow empty type if extension is valid? No, let's stick to the existing check but add size check.
            toast.error("Please upload a PDF, DOCX, or TXT file.");
            return;
        }

        // Check file size (5MB)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            toast.error("File is too large. Please upload a file smaller than 5MB.");
            return;
        }

        setIsParsing(true);
        setOcrProgress(0);
        setIsProcessingOCR(false);

        try {
            const data = await parseResume(file, (progress) => {
                setOcrProgress(progress);
                if (progress > 0 && progress < 100) {
                    setIsProcessingOCR(true);
                }
            });

            setIsProcessingOCR(false);
            setParsedData(data);
            setShowPreview(true);
            toast.success("Resume parsed successfully! Review the extracted data.");
        } catch (error: any) {
            console.error("Parsing error:", error);
            setIsProcessingOCR(false);
            const errorMessage = error instanceof Error ? error.message : 'Failed to parse resume';
            toast.error(errorMessage, { duration: 6000 });
        } finally {
            setIsParsing(false);
        }
    };

    const handleConfirmImport = (data: ParsedResume) => {
        onImport(data);
        setShowPreview(false);
        setParsedData(null);
        onClose();
        toast.success("Resume imported successfully!");
    };

    return (
        <>
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Import Existing Resume</DialogTitle>
                        <DialogDescription>
                            Upload your current resume (PDF, DOCX, or TXT) to automatically extract your information.
                        </DialogDescription>
                    </DialogHeader>

                    <div
                        className={`mt-4 border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${isDragging ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => document.getElementById('resume-upload')?.click()}
                    >
                        <input
                            id="resume-upload"
                            type="file"
                            className="hidden"
                            accept=".pdf,.docx,.txt"
                            onChange={(e) => {
                                handleFileInput(e);
                                e.target.value = '';
                            }}
                            disabled={isParsing}
                        />

                        {isParsing ? (
                            <div className="flex flex-col items-center justify-center py-4">
                                <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
                                {isProcessingOCR ? (
                                    <>
                                        <p className="text-sm font-medium text-gray-900">Processing scanned document with OCR...</p>
                                        <div className="w-full max-w-xs bg-blue-200 rounded-full h-2 mt-3">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${ocrProgress}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-2">{ocrProgress}% complete</p>
                                    </>
                                ) : (
                                    <>
                                        <p className="text-sm font-medium text-gray-900">Analyzing your resume...</p>
                                        <p className="text-xs text-gray-500 mt-1">Using AI-enhanced parsing for better accuracy</p>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-4">
                                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                                    <Upload className="w-6 h-6 text-blue-600" />
                                </div>
                                <p className="text-sm font-medium text-gray-900 mb-1">
                                    Click to upload or drag and drop
                                </p>
                                <p className="text-xs text-gray-500">
                                    PDF, DOCX, or TXT up to 5MB
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="bg-blue-50 p-4 rounded-md flex items-start gap-3 mt-4">
                        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-blue-700">
                            <p className="font-medium mb-1">AI-Enhanced Parsing with OCR</p>
                            <p className="text-blue-600/90">
                                Our smart parser can read scanned PDFs and extract your information accurately. Review before importing.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                        <Button variant="ghost" onClick={onClose} disabled={isParsing}>
                            Cancel
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            <ResumePreviewDialog
                isOpen={showPreview}
                onClose={() => {
                    setShowPreview(false);
                    setParsedData(null);
                }}
                parsedData={parsedData}
                onConfirm={handleConfirmImport}
            />
        </>
    );
}
