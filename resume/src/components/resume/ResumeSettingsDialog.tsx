import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trash2, Copy, Check, Eye, Globe } from 'lucide-react';
import { SavedResume } from '@/hooks/useResumes';
import { toast } from 'sonner';

interface ResumeSettingsDialogProps {
    isOpen: boolean;
    onClose: () => void;
    resume: SavedResume | null;
    onUpdate: (id: string, updates: Partial<SavedResume>) => Promise<void>;
    onDelete: (id: string) => Promise<void>;
    onPreview: (resume: SavedResume) => void;
}

export function ResumeSettingsDialog({ isOpen, onClose, resume, onUpdate, onDelete, onPreview }: ResumeSettingsDialogProps) {
    const [title, setTitle] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (resume) {
            setTitle(resume.title);
        }
    }, [resume]);

    const handleSave = async () => {
        console.log("Handle save clicked", title);
        if (!resume) return;
        if (title.trim() === '') {
            toast.error("Title cannot be empty");
            return;
        }

        try {
            setIsSaving(true);
            console.log("Calling onUpdate with", resume.id, title);
            await onUpdate(resume.id, { title });
            console.log("Update finished");
            onClose();
        } catch (error) {
            console.error("Error in handleSave:", error);
            toast.error("Failed to save changes");
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!resume) return;
        if (confirm("Are you sure you want to delete this resume? This action cannot be undone.")) {
            setIsDeleting(true);
            await onDelete(resume.id);
            setIsDeleting(false);
            onClose();
        }
    };

    const handleShare = () => {
        if (!resume) return;
        const url = `${window.location.origin}/r/${resume.id}`;
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        toast.success("Link copied to clipboard");
    };

    if (!resume) return null;

    const shareUrl = `${window.location.origin}/r/${resume.id}`;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-xl">Resume Settings</DialogTitle>
                    <DialogDescription>
                        Manage configuration for <span className="font-medium text-foreground">"{resume.title}"</span>
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-6 py-4">
                    {/* Rename Section */}
                    <div className="grid gap-2">
                        <Label htmlFor="title" className="text-sm font-medium">
                            Resume Name
                        </Label>
                        <Input
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter resume name"
                            className="h-10"
                        />
                    </div>

                    {/* Share Section */}
                    <div className="grid gap-2">
                        <Label className="text-sm font-medium">Share Link</Label>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <Globe className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    readOnly
                                    value={shareUrl}
                                    className="pl-9 h-10 bg-muted/50"
                                />
                            </div>
                            <Button
                                variant="outline"
                                className="h-10 px-4 shrink-0"
                                onClick={handleShare}
                            >
                                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                        <p className="text-[0.8rem] text-muted-foreground">
                            Anyone with this link can view your resume.
                        </p>
                    </div>

                    {/* Preview Action */}
                    <div className="grid gap-2">
                        <Label className="text-sm font-medium">Preview</Label>
                        <Button
                            variant="secondary"
                            className="w-full justify-start h-10"
                            onClick={() => onPreview(resume)}
                        >
                            <Eye className="mr-2 h-4 w-4" />
                            Open Resume Preview
                        </Button>
                    </div>
                </div>

                <DialogFooter className="flex items-center justify-between sm:justify-between gap-4 border-t pt-4 mt-2">
                    <Button
                        variant="ghost"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 px-2"
                        onClick={handleDelete}
                        disabled={isDeleting}
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Resume
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={onClose} disabled={isSaving}>Cancel</Button>
                        <Button onClick={handleSave} disabled={isSaving}>
                            {isSaving ? "Saving..." : "Save Changes"}
                        </Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
