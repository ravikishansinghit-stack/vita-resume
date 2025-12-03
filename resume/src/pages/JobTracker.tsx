import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    Plus, Briefcase, Calendar, DollarSign, MapPin, ExternalLink,
    Clock, CheckCircle2, XCircle, AlertCircle, TrendingUp, Target,
    LayoutGrid, List
} from 'lucide-react';
import { JobKanbanBoard } from '@/components/job-tracker/JobKanbanBoard';
import Header from '@/components/layout/Header';
import { SEO } from '@/components/SEO';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { JobApplicationDialog } from '@/components/job-tracker/JobApplicationDialog';
import { JobApplicationCard } from '@/components/job-tracker/JobApplicationCard';
import { JobStatsCards } from '@/components/job-tracker/JobStatsCards';
import { OfferComparison } from '@/components/job-tracker/OfferComparison';

export type JobApplication = {
    id: string;
    user_id: string;
    resume_id: string | null;
    company_name: string;
    job_title: string;
    job_description: string | null;
    job_url: string | null;
    location: string | null;
    salary_range: string | null;
    status: 'wishlist' | 'applied' | 'interviewing' | 'offer' | 'rejected' | 'accepted' | 'withdrawn';
    application_date: string | null;
    interview_dates: any;
    interview_notes: string | null;
    offer_amount: number | null;
    offer_details: any;
    follow_up_date: string | null;
    notes: string | null;
    contacts: any;
    created_at: string;
    updated_at: string;
};

export default function JobTracker() {
    const { user } = useAuth();
    const [applications, setApplications] = useState<JobApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedApplication, setSelectedApplication] = useState<JobApplication | null>(null);
    const [activeTab, setActiveTab] = useState('board');
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        if (user) {
            loadApplications();
        }
    }, [user]);

    const handleStatusChange = async (id: string, newStatus: JobApplication['status']) => {
        try {
            // Optimistic update
            setApplications(apps => apps.map(app =>
                app.id === id ? { ...app, status: newStatus } : app
            ));

            const { error } = await supabase
                .from('job_applications')
                .update({ status: newStatus, updated_at: new Date().toISOString() })
                .eq('id', id);

            if (error) {
                // Revert on error
                loadApplications();
                throw error;
            }

            toast.success(`Application moved to ${newStatus}`);
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error('Failed to update status');
        }
    };

    const loadApplications = async () => {
        try {
            const { data, error } = await supabase
                .from('job_applications')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setApplications(data || []);
        } catch (error) {
            console.error('Error loading applications:', error);
            toast.error('Failed to load job applications');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateApplication = () => {
        setSelectedApplication(null);
        setDialogOpen(true);
    };

    const handleEditApplication = (application: JobApplication) => {
        setSelectedApplication(application);
        setDialogOpen(true);
    };

    const handleDeleteApplication = async (id: string) => {
        try {
            const { error } = await supabase
                .from('job_applications')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setApplications(applications.filter(app => app.id !== id));
            toast.success('Application deleted successfully');
        } catch (error) {
            console.error('Error deleting application:', error);
            toast.error('Failed to delete application');
        }
    };

    const handleSaveApplication = async (data: Partial<JobApplication>) => {
        try {
            if (selectedApplication) {
                // Update existing
                const { error } = await supabase
                    .from('job_applications')
                    .update({ ...data, updated_at: new Date().toISOString() })
                    .eq('id', selectedApplication.id);

                if (error) throw error;

                setApplications(applications.map(app =>
                    app.id === selectedApplication.id ? { ...app, ...data } : app
                ));
                toast.success('Application updated successfully');
            } else {
                // Create new
                const { data: newApp, error } = await supabase
                    .from('job_applications')
                    .insert([{ ...data, user_id: user!.id } as any])
                    .select()
                    .single();

                if (error) throw error;

                setApplications([newApp, ...applications]);
                toast.success('Application created successfully');
            }

            setDialogOpen(false);
        } catch (error) {
            console.error('Error saving application:', error);
            toast.error('Failed to save application');
        }
    };

    const filterApplications = (status?: string) => {
        if (!status || status === 'all') return applications;
        return applications.filter(app => app.status === status);
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'wishlist': return <Target className="w-4 h-4" />;
            case 'applied': return <Clock className="w-4 h-4" />;
            case 'interviewing': return <Calendar className="w-4 h-4" />;
            case 'offer': return <DollarSign className="w-4 h-4" />;
            case 'accepted': return <CheckCircle2 className="w-4 h-4" />;
            case 'rejected': return <XCircle className="w-4 h-4" />;
            case 'withdrawn': return <AlertCircle className="w-4 h-4" />;
            default: return <Briefcase className="w-4 h-4" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'wishlist': return 'bg-purple-100 text-purple-800';
            case 'applied': return 'bg-blue-100 text-blue-800';
            case 'interviewing': return 'bg-yellow-100 text-yellow-800';
            case 'offer': return 'bg-green-100 text-green-800';
            case 'accepted': return 'bg-emerald-100 text-emerald-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            case 'withdrawn': return 'bg-gray-100 text-gray-800';
            default: return 'bg-slate-100 text-slate-800';
        }
    };

    const offerApplications = applications.filter(app => app.status === 'offer');

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mx-auto mb-4"></div>
                    <p className="text-slate-600">Loading your applications...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
            <SEO
                title="Job Application Tracker"
                description="Track your job applications, interviews, and offers in one place"
            />
            <Header />

            <div className="container mx-auto px-4 py-12">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900 mb-2">Job Application Tracker</h1>
                        <p className="text-lg text-slate-600">
                            Manage your job search journey in one place
                        </p>
                    </div>
                    <Button
                        onClick={handleCreateApplication}
                        className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Application
                    </Button>
                </div>

                {/* Stats Cards */}
                <JobStatsCards applications={applications} />

                {/* Main Content */}
                {/* Main Content */}
                <div className="mt-8">
                    <div className="flex items-center justify-between mb-6">
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                            <div className="flex items-center justify-between mb-6">
                                <TabsList className="bg-white p-1 rounded-xl shadow-sm border border-slate-200">
                                    <TabsTrigger value="board" className="rounded-lg gap-2">
                                        <LayoutGrid className="w-4 h-4" />
                                        Board
                                    </TabsTrigger>
                                    <TabsTrigger value="list" className="rounded-lg gap-2">
                                        <List className="w-4 h-4" />
                                        List
                                    </TabsTrigger>
                                    <TabsTrigger value="comparison" className="rounded-lg gap-2">
                                        <TrendingUp className="w-4 h-4" />
                                        Compare
                                    </TabsTrigger>
                                </TabsList>

                                {activeTab === 'list' && (
                                    <div className="flex gap-2">
                                        <select
                                            className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                                            onChange={(e) => setFilterStatus(e.target.value)}
                                            value={filterStatus}
                                        >
                                            <option value="all">All Statuses</option>
                                            <option value="wishlist">Wishlist</option>
                                            <option value="applied">Applied</option>
                                            <option value="interviewing">Interviewing</option>
                                            <option value="offer">Offers</option>
                                            <option value="accepted">Accepted</option>
                                            <option value="rejected">Rejected</option>
                                        </select>
                                    </div>
                                )}
                            </div>

                            <TabsContent value="board" className="mt-0">
                                <JobKanbanBoard
                                    applications={applications}
                                    onStatusChange={handleStatusChange}
                                    onEdit={handleEditApplication}
                                    onDelete={handleDeleteApplication}
                                />
                            </TabsContent>

                            <TabsContent value="list" className="mt-0 space-y-6">
                                {filterApplications(filterStatus).length === 0 ? (
                                    <Card className="border-dashed border-2 border-slate-200 bg-white/50">
                                        <CardContent className="flex flex-col items-center justify-center py-16">
                                            <Briefcase className="w-16 h-16 text-slate-300 mb-4" />
                                            <h3 className="text-xl font-bold text-slate-900 mb-2">No applications found</h3>
                                            <p className="text-slate-500 mb-6 text-center max-w-md">
                                                {filterStatus === 'all'
                                                    ? 'Start tracking your job applications to stay organized'
                                                    : `No applications in ${filterStatus} status`
                                                }
                                            </p>
                                            <Button onClick={handleCreateApplication} className="bg-blue-600 hover:bg-blue-700">
                                                <Plus className="w-4 h-4 mr-2" />
                                                Add Application
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {filterApplications(filterStatus).map(application => (
                                            <JobApplicationCard
                                                key={application.id}
                                                application={application}
                                                onEdit={handleEditApplication}
                                                onDelete={handleDeleteApplication}
                                                getStatusColor={getStatusColor}
                                                getStatusIcon={getStatusIcon}
                                            />
                                        ))}
                                    </div>
                                )}
                            </TabsContent>

                            <TabsContent value="comparison" className="mt-0">
                                <OfferComparison offers={offerApplications} />
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </div>

            {/* Application Dialog */}
            <JobApplicationDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                application={selectedApplication}
                onSave={handleSaveApplication}
            />
        </div>
    );
}
