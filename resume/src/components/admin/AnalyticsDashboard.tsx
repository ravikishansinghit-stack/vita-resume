import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, PieChart, Pie, Cell, Legend, LineChart, Line, ComposedChart, Scatter
} from 'recharts';
import { format, subDays, isSameDay, parseISO, startOfDay, eachDayOfInterval } from 'date-fns';
import { Users, FileText, BookOpen, TrendingUp, Activity, Eye, MessageSquare, Share2, Zap } from 'lucide-react';
import type { Database } from '@/integrations/supabase/types';

type Blog = Database['public']['Tables']['blogs']['Row'];
type Resume = Database['public']['Tables']['resumes']['Row'];
type Profile = Database['public']['Tables']['profiles']['Row'];
type Feedback = Database['public']['Tables']['feedback']['Row'];

interface AnalyticsDashboardProps {
    blogs: Blog[];
    resumes: Resume[];
    profiles: Profile[];
    feedback: Feedback[];
}

const COLORS = ['#2563eb', '#7c3aed', '#db2777', '#ea580c', '#16a34a', '#0891b2'];

export default function AnalyticsDashboard({ blogs, resumes, profiles, feedback }: AnalyticsDashboardProps) {

    // Process data for Growth Chart (Last 30 Days)
    const growthData = useMemo(() => {
        const today = new Date();
        const last30Days = eachDayOfInterval({
            start: subDays(today, 29),
            end: today
        });

        return last30Days.map(day => {
            return {
                date: format(day, 'MMM dd'),
                resumes: resumes.filter(r => isSameDay(parseISO(r.created_at), day)).length,
                blogs: blogs.filter(b => isSameDay(parseISO(b.created_at), day)).length,
                users: profiles.filter(p => isSameDay(parseISO(p.created_at), day)).length,
            };
        });
    }, [blogs, resumes, profiles]);

    // ATS Score Distribution
    const atsScoreData = useMemo(() => {
        const buckets = [
            { name: '0-20', count: 0 },
            { name: '21-40', count: 0 },
            { name: '41-60', count: 0 },
            { name: '61-80', count: 0 },
            { name: '81-100', count: 0 },
        ];

        resumes.forEach(r => {
            const score = r.ats_score || 0;
            if (score <= 20) buckets[0].count++;
            else if (score <= 40) buckets[1].count++;
            else if (score <= 60) buckets[2].count++;
            else if (score <= 80) buckets[3].count++;
            else buckets[4].count++;
        });

        return buckets;
    }, [resumes]);

    // Template Usage
    const templateData = useMemo(() => {
        const counts: Record<string, number> = {};
        resumes.forEach(r => {
            const type = r.template_type || 'modern';
            counts[type] = (counts[type] || 0) + 1;
        });
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [resumes]);

    // Blog Engagement (Views vs Reading Time)
    const blogEngagementData = useMemo(() => {
        return blogs
            .filter(b => b.published)
            .map(b => ({
                name: b.title.substring(0, 20) + '...',
                views: b.view_count || 0,
                readingTime: b.reading_time || 0,
                fullTitle: b.title
            }))
            .sort((a, b) => b.views - a.views)
            .slice(0, 10);
    }, [blogs]);

    // Funnel Data (Real)
    const funnelData = useMemo(() => {
        const totalUsers = profiles.length;
        const usersWithResume = new Set(resumes.map(r => r.user_id)).size;
        const usersWithMultipleResumes = new Set(
            Object.entries(
                resumes.reduce((acc, r) => {
                    acc[r.user_id] = (acc[r.user_id] || 0) + 1;
                    return acc;
                }, {} as Record<string, number>)
            ).filter(([_, count]) => count > 1).map(([id]) => id)
        ).size;
        const usersWithHighAts = new Set(resumes.filter(r => (r.ats_score || 0) > 70).map(r => r.user_id)).size;

        return [
            { stage: 'Total Users', count: totalUsers, fill: '#94a3b8' },
            { stage: 'Created Resume', count: usersWithResume, fill: '#60a5fa' },
            { stage: 'Multi-Resume', count: usersWithMultipleResumes, fill: '#3b82f6' },
            { stage: 'High ATS (>70)', count: usersWithHighAts, fill: '#2563eb' },
        ];
    }, [profiles, resumes]);

    // Feedback Status Stats (Real)
    const feedbackStatusData = useMemo(() => {
        const counts = { new: 0, in_progress: 0, resolved: 0 };
        feedback.forEach(f => {
            if (f.status in counts) counts[f.status as keyof typeof counts]++;
        });
        return [
            { name: 'New', value: counts.new, color: '#ef4444' },
            { name: 'In Progress', value: counts.in_progress, color: '#f59e0b' },
            { name: 'Resolved', value: counts.resolved, color: '#10b981' },
        ].filter(d => d.value > 0);
    }, [feedback]);

    // Calculate Totals
    const totals = {
        users: profiles.length,
        resumes: resumes.length,
        blogs: blogs.length,
        views: blogs.reduce((acc, b) => acc + (b.view_count || 0), 0),
        avgAts: resumes.length ? Math.round(resumes.reduce((acc, r) => acc + (r.ats_score || 0), 0) / resumes.length) : 0
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Key Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{totals.users}</div>
                        <p className="text-xs text-slate-500 mt-1">Registered accounts</p>
                    </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Total Resumes</CardTitle>
                        <FileText className="h-4 w-4 text-purple-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{totals.resumes}</div>
                        <p className="text-xs text-slate-500 mt-1">Created by users</p>
                    </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Blog Views</CardTitle>
                        <Eye className="h-4 w-4 text-pink-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{totals.views.toLocaleString()}</div>
                        <p className="text-xs text-slate-500 mt-1">Total article reads</p>
                    </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Avg ATS Score</CardTitle>
                        <TrendingUp className="h-4 w-4 text-orange-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{totals.avgAts}%</div>
                        <p className="text-xs text-slate-500 mt-1">Across all resumes</p>
                    </CardContent>
                </Card>
            </div>

            {/* Growth Chart */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                <CardHeader>
                    <CardTitle className="text-slate-900 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-blue-600" />
                        Platform Growth (Last 30 Days)
                    </CardTitle>
                    <CardDescription>Daily trend of new users, resumes, and blogs</CardDescription>
                </CardHeader>
                <CardContent className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={growthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorResumes" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorBlogs" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ffc658" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#ffc658" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            />
                            <Legend />
                            <Area type="monotone" dataKey="resumes" stroke="#8884d8" fillOpacity={1} fill="url(#colorResumes)" name="Resumes Created" />
                            <Area type="monotone" dataKey="users" stroke="#82ca9d" fillOpacity={1} fill="url(#colorUsers)" name="New Users" />
                            <Area type="monotone" dataKey="blogs" stroke="#ffc658" fillOpacity={1} fill="url(#colorBlogs)" name="Blogs Published" />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Resume Analytics Section */}
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader>
                        <CardTitle className="text-slate-900 flex items-center gap-2">
                            <Zap className="w-5 h-5 text-yellow-500" />
                            Resume Performance
                        </CardTitle>
                        <CardDescription>Distribution of ATS scores across all resumes</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={atsScoreData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip
                                    cursor={{ fill: '#f1f5f9' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} name="Resumes" barSize={50}>
                                    {atsScoreData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Template Usage */}
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader>
                        <CardTitle className="text-slate-900 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-purple-500" />
                            Template Popularity
                        </CardTitle>
                        <CardDescription>Most used resume templates</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={templateData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {templateData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Advanced Analytics Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* User Engagement Funnel (Real Data) */}
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader>
                        <CardTitle className="text-slate-900 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-green-600" />
                            User Engagement Funnel
                        </CardTitle>
                        <CardDescription>Conversion from signup to power user</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart layout="vertical" data={funnelData} margin={{ left: 40, right: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="stage" type="category" width={120} axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={30}>
                                    {funnelData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Feedback Status Distribution (Real Data) */}
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader>
                        <CardTitle className="text-slate-900 flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-indigo-600" />
                            Feedback Status
                        </CardTitle>
                        <CardDescription>Distribution of feedback by status</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={feedbackStatusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {feedbackStatusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>



            {/* Blog Performance */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                <CardHeader>
                    <CardTitle className="text-slate-900 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-pink-500" />
                        Top Blog Content
                    </CardTitle>
                    <CardDescription>Comparison of views vs reading time for top posts</CardDescription>
                </CardHeader>
                <CardContent className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={blogEngagementData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid stroke="#f5f5f5" vertical={false} />
                            <XAxis dataKey="name" scale="band" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                            <YAxis yAxisId="left" orientation="left" stroke="#8884d8" axisLine={false} tickLine={false} />
                            <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            />
                            <Legend />
                            <Bar yAxisId="left" dataKey="views" barSize={20} fill="#413ea0" radius={[4, 4, 0, 0]} name="Views" />
                            <Line yAxisId="right" type="monotone" dataKey="readingTime" stroke="#ff7300" strokeWidth={2} name="Reading Time (min)" />
                        </ComposedChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activity (Restored) */}
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader>
                        <CardTitle className="text-slate-900 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-blue-600" />
                            Recent Activity
                        </CardTitle>
                        <CardDescription>Latest resumes created by users</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {resumes.slice(0, 5).map((resume) => (
                                <div key={resume.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                        <FileText className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-slate-900 truncate">{resume.title}</p>
                                        <p className="text-xs text-slate-500">
                                            {format(new Date(resume.created_at), 'MMM dd, yyyy')}
                                        </p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${(resume.ats_score || 0) >= 80 ? 'bg-green-100 text-green-700' :
                                            (resume.ats_score || 0) >= 60 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            ATS: {resume.ats_score || 0}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Feedback Overview */}
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader>
                        <CardTitle className="text-slate-900 flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-green-600" />
                            Feedback & Support
                        </CardTitle>
                        <CardDescription>Overview of user feedback and help requests</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="p-4 rounded-lg bg-red-50 border border-red-100">
                                <div className="text-2xl font-bold text-red-700">
                                    {feedback.filter(f => f.status === 'new').length}
                                </div>
                                <div className="text-xs text-red-600 font-medium">New Items</div>
                            </div>
                            <div className="p-4 rounded-lg bg-green-50 border border-green-100">
                                <div className="text-2xl font-bold text-green-700">
                                    {feedback.filter(f => f.status === 'resolved').length}
                                </div>
                                <div className="text-xs text-green-600 font-medium">Resolved</div>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-600 flex items-center gap-2">
                                    <MessageSquare className="w-4 h-4" /> Feedback
                                </span>
                                <span className="font-medium text-slate-900">
                                    {feedback.filter(f => f.type === 'widget').length}
                                </span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-blue-500 rounded-full"
                                    style={{ width: `${(feedback.filter(f => f.type === 'widget').length / (feedback.length || 1)) * 100}%` }}
                                />
                            </div>

                            <div className="flex items-center justify-between text-sm mt-4">
                                <span className="text-slate-600 flex items-center gap-2">
                                    <Activity className="w-4 h-4" /> Help Requests
                                </span>
                                <span className="font-medium text-slate-900">
                                    {feedback.filter(f => f.type === 'contact_form').length}
                                </span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-purple-500 rounded-full"
                                    style={{ width: `${(feedback.filter(f => f.type === 'contact_form').length / (feedback.length || 1)) * 100}%` }}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
