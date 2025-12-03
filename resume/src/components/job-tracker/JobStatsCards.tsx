import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Clock, CheckCircle2, TrendingUp } from 'lucide-react';
import { JobApplication } from '@/pages/JobTracker';

interface JobStatsCardsProps {
    applications: JobApplication[];
}

export function JobStatsCards({ applications }: JobStatsCardsProps) {
    const stats = {
        total: applications.length,
        active: applications.filter(app => ['applied', 'interviewing'].includes(app.status)).length,
        offers: applications.filter(app => app.status === 'offer').length,
        responseRate: applications.length > 0
            ? Math.round((applications.filter(app => ['interviewing', 'offer', 'accepted'].includes(app.status)).length / applications.length) * 100)
            : 0,
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600">Total Applications</CardTitle>
                    <Briefcase className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
                    <p className="text-xs text-slate-500 mt-1">All time</p>
                </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600">Active Applications</CardTitle>
                    <Clock className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-slate-900">{stats.active}</div>
                    <p className="text-xs text-slate-500 mt-1">In progress</p>
                </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600">Offers Received</CardTitle>
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-slate-900">{stats.offers}</div>
                    <p className="text-xs text-slate-500 mt-1">Pending decision</p>
                </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600">Response Rate</CardTitle>
                    <TrendingUp className="h-4 w-4 text-purple-600" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-slate-900">{stats.responseRate}%</div>
                    <p className="text-xs text-slate-500 mt-1">Interview or offer</p>
                </CardContent>
            </Card>
        </div>
    );
}
