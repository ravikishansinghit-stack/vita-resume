import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Copy, Download, ArrowRight, Wand2, RefreshCw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface TailoredResumeDialogProps {
    isOpen: boolean;
    onClose: () => void;
    originalText: string;
    tailoredText: string;
    changes: string[];
}

export function TailoredResumeDialog({ isOpen, onClose, originalText, tailoredText, changes }: TailoredResumeDialogProps) {
    const [activeTab, setActiveTab] = useState("tailored");

    const handleCopy = () => {
        navigator.clipboard.writeText(tailoredText);
        toast.success("Tailored resume copied to clipboard!");
    };

    const handleDownload = () => {
        const element = document.createElement("a");
        const file = new Blob([tailoredText], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "tailored_resume.txt";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        toast.success("Downloaded as tailored_resume.txt");
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-xl">
                        <Wand2 className="w-5 h-5 text-purple-600" />
                        Smart Resume Tailor
                    </DialogTitle>
                    <DialogDescription>
                        Here is your optimized resume tailored to the job description.
                    </DialogDescription>
                </DialogHeader>

                <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 mb-4">
                    <h4 className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
                        <Check className="w-4 h-4" /> Improvements Made:
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {changes.map((change, i) => (
                            <li key={i} className="text-sm text-purple-700 flex items-start gap-2">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                                {change}
                            </li>
                        ))}
                    </ul>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
                    <div className="flex items-center justify-between mb-2">
                        <TabsList>
                            <TabsTrigger value="tailored">Tailored Version</TabsTrigger>
                            <TabsTrigger value="diff">Comparison</TabsTrigger>
                        </TabsList>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={handleCopy}>
                                <Copy className="w-4 h-4 mr-2" />
                                Copy Text
                            </Button>
                            <Button variant="outline" size="sm" onClick={handleDownload}>
                                <Download className="w-4 h-4 mr-2" />
                                Download .txt
                            </Button>
                        </div>
                    </div>

                    <TabsContent value="tailored" className="flex-1 min-h-0 border rounded-md relative">
                        <ScrollArea className="h-full p-4 bg-white font-mono text-sm whitespace-pre-wrap">
                            {tailoredText}
                        </ScrollArea>
                    </TabsContent>

                    <TabsContent value="diff" className="flex-1 min-h-0 border rounded-md">
                        <div className="grid grid-cols-2 h-full divide-x">
                            <div className="flex flex-col h-full">
                                <div className="p-2 bg-slate-50 border-b text-xs font-medium text-slate-500 text-center">Original</div>
                                <ScrollArea className="flex-1 p-4 bg-slate-50/50 font-mono text-xs whitespace-pre-wrap text-slate-600">
                                    {originalText}
                                </ScrollArea>
                            </div>
                            <div className="flex flex-col h-full">
                                <div className="p-2 bg-green-50 border-b text-xs font-medium text-green-600 text-center">Tailored</div>
                                <ScrollArea className="flex-1 p-4 bg-green-50/10 font-mono text-xs whitespace-pre-wrap text-slate-800">
                                    {tailoredText}
                                </ScrollArea>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>

                <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={onClose}>Close</Button>
                    <Button onClick={handleCopy} className="bg-purple-600 hover:bg-purple-700">
                        Use This Version
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
