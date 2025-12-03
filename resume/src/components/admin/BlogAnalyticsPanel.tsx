import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    TrendingUp,
    Eye,
    MessageSquare,
    Heart,
    Share2,
    FileText,
    Download,
    Calendar,
} from 'lucide-react';
import { toast } from 'sonner';

interface BlogStats {
    totalPosts: number;
    totalViews: number;
    totalComments: number;
    totalLikes: number;
    totalShares: number;
    avgReadingTime: number;
}

interface PostPerformance {
    id: string;
    title: string;
    views: number;
    created_at: string;
    reading_time: number;
}

export default function BlogAnalyticsPanel() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState<BlogStats>({
        totalPosts: 0,
        totalViews: 0,
        totalComments: 0,
        totalLikes: 0,
        totalShares: 0,
        avgReadingTime: 0
    });
    const [topPosts, setTopPosts] = useState<PostPerformance[]>([]);

    useEffect(() => {
        loadAnalytics();
    }, []);

    const loadAnalytics = async () => {
        setLoading(true);
        try {
            const { data: blogs, error } = await supabase
                .from('blogs')
                .select('*')
                .eq('published', true);

            if (error) throw error;

            // Calculate stats
            const totalViews = blogs?.reduce((sum, blog) => sum + (blog.view_count || 0), 0) || 0;
            const avgReadingTime = blogs?.length
                ? blogs.reduce((sum, blog) => sum + (blog.reading_time || 0), 0) / blogs.length
                : 0;

            // Get comment counts from localStorage (since we're using localStorage for comments)
            let totalComments = 0;
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key?.startsWith('comments_')) {
                    const comments = JSON.parse(localStorage.getItem(key) || '[]');
                    totalComments += comments.length;
                }
            }

            // Get likes from localStorage
            const likedPosts = JSON.parse(localStorage.getItem('likedPosts') || '[]');
            const userReactions = JSON.parse(localStorage.getItem('userReactions') || '{}');

            setStats({
                totalPosts: blogs?.length || 0,
                totalViews,
                totalComments,
                totalLikes: likedPosts.length + Object.keys(userReactions).length,
                totalShares: 0, // Shares are not currently tracked in database
                avgReadingTime: Math.round(avgReadingTime)
            });

            // Get top performing posts
            const sorted = [...(blogs || [])].sort((a, b) => (b.view_count || 0) - (a.view_count || 0));
            setTopPosts(sorted.slice(0, 10).map(blog => ({
                id: blog.id,
                title: blog.title,
                views: blog.view_count || 0,
                created_at: blog.created_at,
                reading_time: blog.reading_time || 0
            })));

        } catch (error) {
            console.error('Error loading analytics:', error);
            toast.error('Failed to load analytics');
        } finally {
            setLoading(false);
        }
    };

    const exportReport = () => {
        const report = {
            generatedAt: new Date().toISOString(),
            stats,
            topPosts
        };

        const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `blog-analytics-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('Report exported successfully');
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6 mt-8">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-bold text-slate-900">Blog Performance</h3>
                    <p className="text-slate-600 text-sm">Detailed analytics for published content</p>
                </div>
                <Button onClick={exportReport} variant="outline" size="sm" className="bg-white hover:bg-slate-50">
                    <Download className="w-4 h-4 mr-2" />
                    Export Data
                </Button>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Total Views</CardTitle>
                        <Eye className="w-4 h-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{stats.totalViews.toLocaleString()}</div>
                        <p className="text-xs text-slate-500 mt-1">All-time page views</p>
                    </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Avg. Reading Time</CardTitle>
                        <Calendar className="w-4 h-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{stats.avgReadingTime} min</div>
                        <p className="text-xs text-slate-500 mt-1">Average per article</p>
                    </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Engagement</CardTitle>
                        <MessageSquare className="w-4 h-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{stats.totalComments + stats.totalLikes + stats.totalShares}</div>
                        <p className="text-xs text-slate-500 mt-1">Total interactions</p>
                    </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Comments</CardTitle>
                        <MessageSquare className="w-4 h-4 text-slate-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{stats.totalComments}</div>
                        <p className="text-xs text-slate-500 mt-1">User discussions</p>
                    </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Reactions</CardTitle>
                        <Heart className="w-4 h-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{stats.totalLikes}</div>
                        <p className="text-xs text-slate-500 mt-1">Likes & hearts</p>
                    </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-600">Shares</CardTitle>
                        <Share2 className="w-4 h-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{stats.totalShares}</div>
                        <p className="text-xs text-slate-500 mt-1">Social shares</p>
                    </CardContent>
                </Card>
            </div>

            {/* Top Performing Posts */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-slate-900">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        Top Performing Posts
                    </CardTitle>
                    <CardDescription>Most viewed articles by traffic</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {topPosts.map((post, index) => (
                            <div key={post.id} className="flex items-center gap-4 p-4 bg-slate-50/50 rounded-lg hover:bg-slate-50 transition-colors border border-slate-100">
                                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                    {index + 1}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-slate-900 line-clamp-1 text-sm">{post.title}</h4>
                                    <p className="text-xs text-slate-500">
                                        {new Date(post.created_at).toLocaleDateString()} • {post.reading_time} min read
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 text-slate-600">
                                    <Eye className="w-4 h-4" />
                                    <span className="font-semibold text-sm">{post.views.toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
