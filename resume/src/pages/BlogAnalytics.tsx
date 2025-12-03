import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/auth/AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/layout/Header';
import { SEO } from '@/components/SEO';
import {
    TrendingUp,
    Eye,
    MessageSquare,
    Heart,
    Share2,
    Users,
    FileText,
    Download,
    Calendar,
    ArrowLeft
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

export default function BlogAnalytics() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [isAdmin, setIsAdmin] = useState(false);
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
        checkAdminAndLoadData();
    }, [user]);

    const checkAdminAndLoadData = async () => {
        if (!user) {
            navigate('/auth');
            return;
        }

        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('is_admin')
                .eq('user_id', user.id)
                .single();

            if (error) throw error;

            if (!data.is_admin) {
                toast.error('Unauthorized access');
                navigate('/');
                return;
            }

            setIsAdmin(true);
            await loadAnalytics();
        } catch (error) {
            console.error('Error checking admin status:', error);
            navigate('/');
        }
    };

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
                totalShares: Math.floor(totalViews * 0.15), // Mock share data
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
            <div className="flex items-center justify-center min-h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
            </div>
        );
    }

    if (!isAdmin) return null;

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <SEO title="Blog Analytics" description="Analytics dashboard for blog performance metrics." />
            <Header />

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <Button variant="ghost" onClick={() => navigate('/blog')} className="mb-4">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Blog Management
                            </Button>
                            <h1 className="text-4xl font-bold text-slate-900">Blog Analytics</h1>
                            <p className="text-slate-600 mt-2">Track performance and engagement metrics</p>
                        </div>
                        <Button onClick={exportReport} className="bg-slate-900 hover:bg-slate-800">
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                        </Button>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        <Card className="border-slate-200">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600">Total Posts</CardTitle>
                                <FileText className="w-4 h-4 text-slate-400" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-slate-900">{stats.totalPosts}</div>
                                <p className="text-xs text-slate-500 mt-1">Published articles</p>
                            </CardContent>
                        </Card>

                        <Card className="border-slate-200">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600">Total Views</CardTitle>
                                <Eye className="w-4 h-4 text-blue-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-slate-900">{stats.totalViews.toLocaleString()}</div>
                                <p className="text-xs text-slate-500 mt-1">All-time page views</p>
                            </CardContent>
                        </Card>

                        <Card className="border-slate-200">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600">Avg. Reading Time</CardTitle>
                                <Calendar className="w-4 h-4 text-purple-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-slate-900">{stats.avgReadingTime} min</div>
                                <p className="text-xs text-slate-500 mt-1">Average per article</p>
                            </CardContent>
                        </Card>

                        <Card className="border-slate-200">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600">Comments</CardTitle>
                                <MessageSquare className="w-4 h-4 text-green-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-slate-900">{stats.totalComments}</div>
                                <p className="text-xs text-slate-500 mt-1">Total discussions</p>
                            </CardContent>
                        </Card>

                        <Card className="border-slate-200">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600">Reactions</CardTitle>
                                <Heart className="w-4 h-4 text-red-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-slate-900">{stats.totalLikes}</div>
                                <p className="text-xs text-slate-500 mt-1">Likes & reactions</p>
                            </CardContent>
                        </Card>

                        <Card className="border-slate-200">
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
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-blue-600" />
                                Top Performing Posts
                            </CardTitle>
                            <CardDescription>Most viewed articles by traffic</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {topPosts.map((post, index) => (
                                    <div key={post.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                                            {index + 1}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-slate-900 line-clamp-1">{post.title}</h4>
                                            <p className="text-sm text-slate-500">
                                                {new Date(post.created_at).toLocaleDateString()} • {post.reading_time} min read
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <Eye className="w-4 h-4" />
                                            <span className="font-semibold">{post.views.toLocaleString()}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
