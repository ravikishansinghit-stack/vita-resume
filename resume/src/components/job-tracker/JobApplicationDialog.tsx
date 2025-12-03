import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { JobApplication } from '@/pages/JobTracker';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface JobApplicationDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    application: JobApplication | null;
    onSave: (data: Partial<JobApplication>) => void;
}

export function JobApplicationDialog({ open, onOpenChange, application, onSave }: JobApplicationDialogProps) {
    const [formData, setFormData] = useState<Partial<JobApplication>>({
        company_name: '',
        job_title: '',
        job_description: '',
        job_url: '',
        location: '',
        salary_range: '',
        status: 'wishlist',
        application_date: null,
        follow_up_date: null,
        notes: '',
        interview_notes: '',
        offer_amount: null,
    });

    useEffect(() => {
        if (application) {
            setFormData(application);
        } else {
            setFormData({
                company_name: '',
                job_title: '',
                job_description: '',
                job_url: '',
                location: '',
                salary_range: '',
                status: 'wishlist',
                application_date: null,
                follow_up_date: null,
                notes: '',
                interview_notes: '',
                offer_amount: null,
            });
        }
    }, [application, open]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    const updateField = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{application ? 'Edit Application' : 'Add New Application'}</DialogTitle>
                    <DialogDescription>
                        {application ? 'Update your job application details' : 'Track a new job application'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-900">Basic Information</h3>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="company_name">Company Name *</Label>
                                <Input
                                    id="company_name"
                                    value={formData.company_name}
                                    onChange={(e) => updateField('company_name', e.target.value)}
                                    required
                                    placeholder="e.g., Google"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="job_title">Job Title *</Label>
                                <Input
                                    id="job_title"
                                    value={formData.job_title}
                                    onChange={(e) => updateField('job_title', e.target.value)}
                                    required
                                    placeholder="e.g., Senior Software Engineer"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    value={formData.location || ''}
                                    onChange={(e) => updateField('location', e.target.value)}
                                    placeholder="e.g., San Francisco, CA"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="salary_range">Salary Range</Label>
                                <Input
                                    id="salary_range"
                                    value={formData.salary_range || ''}
                                    onChange={(e) => updateField('salary_range', e.target.value)}
                                    placeholder="e.g., $120k - $150k"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="job_url">Job Posting URL</Label>
                            <Input
                                id="job_url"
                                type="url"
                                value={formData.job_url || ''}
                                onChange={(e) => updateField('job_url', e.target.value)}
                                placeholder="https://..."
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="job_description">Job Description</Label>
                            <Textarea
                                id="job_description"
                                value={formData.job_description || ''}
                                onChange={(e) => updateField('job_description', e.target.value)}
                                placeholder="Paste the job description here..."
                                rows={4}
                            />
                        </div>
                    </div>

                    {/* Status & Dates */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-900">Status & Timeline</h3>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="status">Status</Label>
                                <Select value={formData.status} onValueChange={(value) => updateField('status', value)}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="wishlist">Wishlist</SelectItem>
                                        <SelectItem value="applied">Applied</SelectItem>
                                        <SelectItem value="interviewing">Interviewing</SelectItem>
                                        <SelectItem value="offer">Offer</SelectItem>
                                        <SelectItem value="accepted">Accepted</SelectItem>
                                        <SelectItem value="rejected">Rejected</SelectItem>
                                        <SelectItem value="withdrawn">Withdrawn</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Application Date</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !formData.application_date && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {formData.application_date ? format(new Date(formData.application_date), "PPP") : "Pick a date"}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={formData.application_date ? new Date(formData.application_date) : undefined}
                                            onSelect={(date) => updateField('application_date', date?.toISOString())}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            <div className="space-y-2">
                                <Label>Follow-up Date</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !formData.follow_up_date && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {formData.follow_up_date ? format(new Date(formData.follow_up_date), "PPP") : "Pick a date"}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={formData.follow_up_date ? new Date(formData.follow_up_date) : undefined}
                                            onSelect={(date) => updateField('follow_up_date', date?.toISOString())}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>
                    </div>

                    {/* Offer Details */}
                    {(formData.status === 'offer' || formData.status === 'accepted') && (
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-slate-900">Offer Details</h3>

                            <div className="space-y-2">
                                <Label htmlFor="offer_amount">Offer Amount ($)</Label>
                                <Input
                                    id="offer_amount"
                                    type="number"
                                    value={formData.offer_amount || ''}
                                    onChange={(e) => updateField('offer_amount', parseFloat(e.target.value))}
                                    placeholder="e.g., 120000"
                                />
                            </div>
                        </div>
                    )}

                    {/* Notes */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-900">Notes</h3>

                        <div className="space-y-2">
                            <Label htmlFor="notes">General Notes</Label>
                            <Textarea
                                id="notes"
                                value={formData.notes || ''}
                                onChange={(e) => updateField('notes', e.target.value)}
                                placeholder="Any additional notes about this application..."
                                rows={3}
                            />
                        </div>

                        {formData.status === 'interviewing' && (
                            <div className="space-y-2">
                                <Label htmlFor="interview_notes">Interview Notes</Label>
                                <Textarea
                                    id="interview_notes"
                                    value={formData.interview_notes || ''}
                                    onChange={(e) => updateField('interview_notes', e.target.value)}
                                    placeholder="Notes from interviews..."
                                    rows={3}
                                />
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4 border-t">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                            {application ? 'Update Application' : 'Add Application'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
