import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    MapPin, Calendar, DollarSign, ExternalLink, Edit, Trash2,
    Clock, StickyNote, Users
} from 'lucide-react';
import { JobApplication } from '@/pages/JobTracker';
import { format } from 'date-fns';

interface JobApplicationCardProps {
    application: JobApplication;
    onEdit: (application: JobApplication) => void;
    onDelete: (id: string) => void;
    getStatusColor: (status: string) => string;
    getStatusIcon: (status: string) => JSX.Element;
}

export function JobApplicationCard({
    application,
    onEdit,
    onDelete,
    getStatusColor,
    getStatusIcon
}: JobApplicationCardProps) {
    return (
        <Card className="group hover:shadow-xl transition-all duration-300 border-slate-200 overflow-hidden bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-4">
                <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0 mr-2">
                        <CardTitle className="text-lg font-bold text-slate-900 truncate" title={application.job_title}>
                            {application.job_title}
                        </CardTitle>
                        <p className="text-sm text-slate-600 font-medium mt-1">{application.company_name}</p>
                    </div>
                    <Badge className={`${getStatusColor(application.status)} flex items-center gap-1`}>
                        {getStatusIcon(application.status)}
                        <span className="capitalize">{application.status}</span>
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-4">
                {/* Location */}
                {application.location && (
                    <div className="flex items-center text-sm text-slate-600">
                        <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                        {application.location}
                    </div>
                )}

                {/* Salary Range */}
                {application.salary_range && (
                    <div className="flex items-center text-sm text-slate-600">
                        <DollarSign className="w-4 h-4 mr-2 text-slate-400" />
                        {application.salary_range}
                    </div>
                )}

                {/* Application Date */}
                {application.application_date && (
                    <div className="flex items-center text-sm text-slate-600">
                        <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                        Applied: {format(new Date(application.application_date), 'MMM dd, yyyy')}
                    </div>
                )}

                {/* Follow-up Date */}
                {application.follow_up_date && (
                    <div className="flex items-center text-sm text-slate-600">
                        <Clock className="w-4 h-4 mr-2 text-slate-400" />
                        Follow-up: {format(new Date(application.follow_up_date), 'MMM dd, yyyy')}
                    </div>
                )}

                {/* Interview Count */}
                {application.interview_dates && Array.isArray(application.interview_dates) && application.interview_dates.length > 0 && (
                    <div className="flex items-center text-sm text-slate-600">
                        <Users className="w-4 h-4 mr-2 text-slate-400" />
                        {application.interview_dates.length} interview{application.interview_dates.length > 1 ? 's' : ''}
                    </div>
                )}

                {/* Notes Preview */}
                {application.notes && (
                    <div className="flex items-start text-sm text-slate-600">
                        <StickyNote className="w-4 h-4 mr-2 text-slate-400 mt-0.5" />
                        <p className="line-clamp-2 flex-1">{application.notes}</p>
                    </div>
                )}

                {/* Offer Amount */}
                {application.offer_amount && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-green-900">Offer Amount</span>
                            <span className="text-lg font-bold text-green-700">
                                ${application.offer_amount.toLocaleString()}
                            </span>
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-2 border-t border-slate-100">
                    {application.job_url && (
                        <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 border-slate-200 text-slate-600 hover:bg-slate-50"
                            onClick={() => window.open(application.job_url!, '_blank')}
                        >
                            <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                            View Job
                        </Button>
                    )}
                    <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-200 text-slate-600 hover:bg-slate-50"
                        onClick={() => onEdit(application)}
                    >
                        <Edit className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-200 text-red-600 hover:bg-red-50 hover:border-red-100 hover:text-red-700"
                        onClick={() => {
                            if (confirm('Are you sure you want to delete this application?')) {
                                onDelete(application.id);
                            }
                        }}
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
