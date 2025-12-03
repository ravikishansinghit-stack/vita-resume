import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/auth/AuthProvider';
import type { Database } from '@/integrations/supabase/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Pencil, Trash2, Plus, Users, FileText, BookOpen, TrendingUp, Activity, Shield, Eye, MessageCircle, Settings, Save, Search, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Header from '@/components/layout/Header';
import ResumePreview from '@/components/ResumePreview';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { SEO } from '@/components/SEO';
import RichTextEditor from '@/components/RichTextEditor';
import AnalyticsDashboard from '@/components/admin/AnalyticsDashboard';
import FeedbackBoard from '@/components/admin/FeedbackBoard';

type Tables = Database['public']['Tables'];
type Blog = Tables['blogs']['Row'];
type Profile = Tables['profiles']['Row'];
type Resume = Tables['resumes']['Row'];
type Feedback = Tables['feedback']['Row'];
type SystemSetting = Tables['system_settings']['Row'];

const COLORS = ['#2563eb', '#7c3aed', '#db2777', '#ea580c'];

export default function Admin() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [settings, setSettings] = useState<SystemSetting[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalResumes: 0,
    totalBlogs: 0,
    publishedBlogs: 0,
    averageATSScore: 0,
    highScoringResumes: 0,
    totalFeedback: 0
  });

  // Blog editing state
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    published: false,
    featured_image: '',
    video_url: '',
    tags: ''
  });

  // Settings state
  const [defaultTemplate, setDefaultTemplate] = useState('modern');
  const [isSavingSettings, setIsSavingSettings] = useState(false);

  // Resume preview state
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);

  useEffect(() => {
    if (user?.id) {
      checkAdminStatus();
    }
  }, [user?.id]);

  const checkAdminStatus = async () => {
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
      loadAllData();
    } catch (error) {
      console.error('Error checking admin status:', error);
      navigate('/');
    }
  };

  const loadAllData = async () => {
    setLoading(true);
    await Promise.all([
      loadBlogs(),
      loadProfiles(),
      loadResumes(),
      loadFeedback(),
      loadSettings()
    ]);
    setLoading(false);
  };

  const loadBlogs = async () => {
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1000);

    if (error) {
      toast.error('Failed to load blogs');
      return;
    }

    setBlogs(data || []);
    updateStats('blogs', data || []);
  };

  const loadProfiles = async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1000);

    if (error) {
      toast.error('Failed to load profiles');
      return;
    }

    setProfiles(data || []);
    updateStats('profiles', data || []);
  };

  const loadResumes = async () => {
    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1000);

    if (error) {
      toast.error('Failed to load resumes');
      return;
    }

    setResumes(data || []);
    updateStats('resumes', data || []);
  };

  const updateStats = (type: string, data: any[]) => {
    setStats(prev => {
      const newStats = { ...prev };
      if (type === 'blogs') {
        newStats.totalBlogs = data.length;
        newStats.publishedBlogs = data.filter(b => b.published).length;
      } else if (type === 'profiles') {
        newStats.totalUsers = data.length;
      } else if (type === 'resumes') {
        newStats.totalResumes = data.length;
        const scores = data.map(r => r.ats_score || 0);
        newStats.averageATSScore = scores.length ? Math.round(scores.reduce((a: number, b: number) => a + b, 0) / scores.length) : 0;
        newStats.highScoringResumes = scores.filter((s: number) => s >= 80).length;
      } else if (type === 'feedback') {
        newStats.totalFeedback = data.length;
      }
      return newStats;
    });
  };

  const loadFeedback = async () => {
    const { data, error } = await supabase
      .from('feedback')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('Error loading feedback:', error);
      return;
    }

    setFeedback(data || []);
    updateStats('feedback', data || []);
  };

  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [newAnnouncement, setNewAnnouncement] = useState('');
  const [systemHealth, setSystemHealth] = useState({ status: 'operational', latency: 0, lastChecked: new Date() });

  useEffect(() => {
    const checkHealth = async () => {
      const start = Date.now();
      await supabase.from('system_settings').select('count').single();
      const latency = Date.now() - start;
      setSystemHealth({
        status: latency < 500 ? 'operational' : 'degraded',
        latency,
        lastChecked: new Date()
      });
    };

    if (user?.id) {
      checkHealth();
      const interval = setInterval(checkHealth, 30000);
      return () => clearInterval(interval);
    }
  }, [user?.id]);

  const loadSettings = async () => {
    const { data, error } = await supabase
      .from('system_settings')
      .select('*');

    if (error) {
      console.error('Error loading settings:', error);
      return;
    }

    setSettings(data || []);
    const defaultTemp = data?.find(s => s.key === 'default_template');
    if (defaultTemp) {
      setDefaultTemplate(defaultTemp.value);
    }

    const announcementsData = data?.find(s => s.key === 'announcements');
    if (announcementsData && announcementsData.value) {
      try {
        setAnnouncements(JSON.parse(announcementsData.value));
      } catch (e) {
        setAnnouncements([]);
      }
    }
  };

  const saveDefaultTemplate = async () => {
    setIsSavingSettings(true);
    try {
      const { error } = await supabase
        .from('system_settings')
        .upsert({
          key: 'default_template',
          value: defaultTemplate,
          description: 'Default resume template for new users'
        } as Tables['system_settings']['Insert']);

      if (error) throw error;
      toast.success('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setIsSavingSettings(false);
    }
  };

  const addAnnouncement = async () => {
    if (!newAnnouncement.trim()) return;

    const newAnnouncements = [
      { id: Date.now().toString(), message: newAnnouncement, active: true, created_at: new Date().toISOString() },
      ...announcements
    ];

    setAnnouncements(newAnnouncements);
    setNewAnnouncement('');

    await saveAnnouncements(newAnnouncements);
  };

  const toggleAnnouncement = async (id: string) => {
    const newAnnouncements = announcements.map(a =>
      a.id === id ? { ...a, active: !a.active } : a
    );
    setAnnouncements(newAnnouncements);
    await saveAnnouncements(newAnnouncements);
  };

  const deleteAnnouncement = async (id: string) => {
    const newAnnouncements = announcements.filter(a => a.id !== id);
    setAnnouncements(newAnnouncements);
    await saveAnnouncements(newAnnouncements);
  };

  const saveAnnouncements = async (data: any[]) => {
    try {
      const { error } = await supabase
        .from('system_settings')
        .upsert({
          key: 'announcements',
          value: JSON.stringify(data),
          description: 'Global system announcements'
        } as Tables['system_settings']['Insert']);

      if (error) throw error;
      toast.success('Announcements updated');
    } catch (error) {
      console.error('Error saving announcements:', error);
      toast.error('Failed to save announcements');
    }
  };

  const updateFeedbackStatus = async (id: string, status: 'new' | 'in_progress' | 'resolved') => {
    try {
      const { error } = await supabase
        .from('feedback')
        .update({ status } as Tables['feedback']['Update'])
        .eq('id', id);

      if (error) throw error;

      setFeedback(prev => prev.map(item =>
        item.id === id ? { ...item, status } : item
      ));
      toast.success('Feedback status updated');
    } catch (error) {
      console.error('Error updating feedback:', error);
      toast.error('Failed to update status');
    }
  };

  const deleteFeedback = async (id: string) => {
    if (!confirm('Are you sure you want to delete this feedback?')) return;

    try {
      const { error } = await supabase
        .from('feedback')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setFeedback(prev => prev.filter(item => item.id !== id));
      toast.success('Feedback deleted successfully');
    } catch (error) {
      console.error('Error deleting feedback:', error);
      toast.error('Failed to delete feedback');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      if (editingBlog) {
        const { error } = await supabase
          .from('blogs')
          .update({
            title: formData.title,
            excerpt: formData.excerpt,
            content: formData.content,
            published: formData.published,
            featured_image: formData.featured_image || null,
            video_url: formData.video_url || null,
            tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : null,
            updated_at: new Date().toISOString()
          } as Tables['blogs']['Update'])
          .eq('id', editingBlog.id);

        if (error) throw error;
        toast.success('Blog updated successfully');
      } else {
        // Get user profile to get name
        const { data: profile } = await supabase
          .from('profiles')
          .select('full_name')
          .eq('user_id', user.id)
          .single();

        const { error } = await supabase
          .from('blogs')
          .insert({
            title: formData.title,
            excerpt: formData.excerpt,
            content: formData.content,
            published: formData.published,
            author_id: user.id,
            author_name: profile?.full_name || 'Admin',
            slug: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
            featured_image: formData.featured_image || null,
            video_url: formData.video_url || null,
            tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : null,
            reading_time: Math.ceil(formData.content.split(' ').length / 200)
          } as Tables['blogs']['Insert']);

        if (error) throw error;
        toast.success('Blog created successfully');
      }

      setIsDialogOpen(false);
      resetForm();
      loadBlogs();
    } catch (error) {
      console.error('Error saving blog:', error);
      toast.error('Failed to save blog post');
    }
  };

  const handleEdit = (blog: Blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title,
      excerpt: blog.excerpt || '',
      content: blog.content,
      published: blog.published || false,
      featured_image: blog.featured_image || '',
      video_url: blog.video_url || '',
      tags: blog.tags ? blog.tags.join(', ') : ''
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      const { error } = await supabase
        .from('blogs')
        .delete()
        .eq('id', deleteId);

      if (error) throw error;

      toast.success('Blog deleted successfully');
      setDeleteId(null);
      loadBlogs();
    } catch (error) {
      console.error('Error deleting blog:', error);
      toast.error('Failed to delete blog post');
    }
  };

  const toggleAdminStatus = async (profileId: string, currentStatus: boolean | null) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ is_admin: !currentStatus } as Tables['profiles']['Update'])
        .eq('id', profileId);

      if (error) throw error;

      setProfiles(prev => prev.map(p =>
        p.id === profileId ? { ...p, is_admin: !currentStatus } : p
      ));
      toast.success(`User admin status ${!currentStatus ? 'granted' : 'revoked'}`);
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error('Failed to update user status');
    }
  };

  const handleResetUserPassword = async (email: string) => {
    if (!confirm(`Send password reset email to ${email}?`)) return;

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;
      toast.success(`Reset email sent to ${email}`);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const viewUserResumes = (userId: string) => {
    // Filter resumes by user ID and switch tab
    // This requires adding a filter state to resumes tab, but for now I'll just filter the list locally if I can, 
    // or better, just navigate to Resumes tab and set a search query if I had one.
    // Since I don't have a search query state for resumes exposed yet, I'll just show a toast for now or 
    // implement a simple filter in the Resumes tab.
    // Let's add a resumeFilter state.
    setResumeFilter(userId);
    const tabs = document.querySelector('[data-value="resumes"]') as HTMLElement;
    if (tabs) tabs.click();
  };

  const [resumeFilter, setResumeFilter] = useState<string | null>(null);

  const resetForm = () => {
    setEditingBlog(null);
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      published: false,
      featured_image: '',
      video_url: '',
      tags: ''
    });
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
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <SEO title="Admin Dashboard" description="Admin dashboard for managing resumes, users, blogs, and system settings." />
      <Header />
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="text-slate-600 mt-1">Manage all application data and settings</p>
            </div>
            <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Super Admin Access
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-slate-100 p-1 rounded-xl w-full md:w-auto overflow-x-auto flex-nowrap justify-start">
            <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium px-6">Overview</TabsTrigger>
            <TabsTrigger value="blogs" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium px-6">Blogs</TabsTrigger>
            <TabsTrigger value="users" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium px-6">Users</TabsTrigger>
            <TabsTrigger value="resumes" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium px-6">Resumes</TabsTrigger>
            <TabsTrigger value="feedback" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium px-6">Feedback</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium px-6">Settings</TabsTrigger>
            <TabsTrigger value="announcements" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium px-6">Announcements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* System Health Monitor */}
            <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
              <div className={`w-3 h-3 rounded-full ${systemHealth.status === 'operational' ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
              <div className="flex-1">
                <h3 className="text-sm font-medium text-slate-900">System Status: {systemHealth.status === 'operational' ? 'Operational' : 'Degraded'}</h3>
                <p className="text-xs text-slate-500">Latency: {systemHealth.latency}ms • Last checked: {systemHealth.lastChecked.toLocaleTimeString()}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
                Refresh Dashboard
              </Button>
            </div>
            <AnalyticsDashboard blogs={blogs} resumes={resumes} profiles={profiles} feedback={feedback} />
          </TabsContent>

          <TabsContent value="blogs" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Blog Management</h2>
                <p className="text-slate-600 mt-1">Create and manage blog posts with rich media</p>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={(open) => {
                setIsDialogOpen(open);
                if (!open) resetForm();
              }}>
                <DialogTrigger asChild>
                  <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-lg hover:shadow-xl transition-all">
                    <Plus className="h-4 w-4 mr-2" />
                    New Blog Post
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">
                      {editingBlog ? 'Edit Blog Post' : 'Create New Blog Post'}
                    </DialogTitle>
                    <DialogDescription>
                      {editingBlog ? 'Update your blog post with rich media content' : 'Create a new blog post with images, videos, and ads'}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info Section */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-slate-900 flex items-center gap-2 border-b pb-2">
                        <span>📝</span> Basic Information
                      </h3>

                      <div>
                        <Label htmlFor="title">Title *</Label>
                        <Input
                          id="title"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="Enter an engaging blog title"
                          required
                          className="bg-white"
                        />
                      </div>

                      <div>
                        <Label htmlFor="excerpt">Excerpt</Label>
                        <Textarea
                          id="excerpt"
                          value={formData.excerpt}
                          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                          placeholder="Brief summary (recommended for better engagement)"
                          className="h-20 bg-white"
                        />
                        <p className="text-xs text-slate-500 mt-1">This appears in blog listings and search results</p>
                      </div>

                      <div>
                        <Label htmlFor="content">Content *</Label>
                        <RichTextEditor
                          value={formData.content}
                          onChange={(value) => setFormData({ ...formData, content: value })}
                          placeholder="Write your blog content here... Use the toolbar to format text, add images, videos, and more."
                        />
                        <p className="text-xs text-slate-500 mt-1">Full rich text editor with formatting, images, videos, and more</p>
                      </div>
                    </div>

                    {/* Media Section */}
                    <div className="space-y-4 pt-4 border-t">
                      <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                        <span>🖼️</span> Media Content
                      </h3>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="featured_image">Featured Image URL</Label>
                          <Input
                            id="featured_image"
                            value={formData.featured_image}
                            onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                            placeholder="https://example.com/image.jpg"
                            className="bg-white"
                          />
                          <p className="text-xs text-slate-500 mt-1">Main image for the blog post</p>
                          {formData.featured_image && (
                            <div className="mt-2 rounded-lg overflow-hidden border border-slate-200">
                              <img src={formData.featured_image} alt="Preview" className="w-full h-32 object-cover" onError={(e) => {
                                e.currentTarget.src = '';
                                e.currentTarget.style.display = 'none';
                              }} />
                            </div>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="video_url">Video URL (YouTube/Vimeo)</Label>
                          <Input
                            id="video_url"
                            value={formData.video_url}
                            onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                            placeholder="https://youtube.com/watch?v=..."
                            className="bg-white"
                          />
                          <p className="text-xs text-slate-500 mt-1">Embed a video in your post</p>
                        </div>
                      </div>
                    </div>

                    {/* Tags & Categories */}
                    <div className="space-y-4 pt-4 border-t">
                      <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                        <span>🏷️</span> Tags & Categories
                      </h3>

                      <div>
                        <Label>Tags (comma-separated)</Label>
                        <Input
                          value={formData.tags}
                          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                          placeholder="career, resume, tips, interview"
                          className="bg-white"
                        />
                        <p className="text-xs text-slate-500 mt-1">Help readers find related content</p>
                      </div>
                    </div>

                    {/* Publishing Options */}
                    <div className="space-y-4 pt-4 border-t">
                      <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                        <span>⚙️</span> Publishing Options
                      </h3>

                      <div className="flex items-center space-x-2 bg-slate-50 p-4 rounded-lg">
                        <Switch
                          id="published"
                          checked={formData.published}
                          onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
                        />
                        <div>
                          <Label htmlFor="published" className="cursor-pointer">Publish immediately</Label>
                          <p className="text-xs text-slate-500">Make this post visible to readers</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 bg-blue-50 p-4 rounded-lg border border-blue-100">
                        <Switch id="ads_enabled" defaultChecked />
                        <div>
                          <Label htmlFor="ads_enabled" className="cursor-pointer">Enable ads</Label>
                          <p className="text-xs text-slate-500">Show advertisements in this post</p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 pt-6 border-t">
                      <Button type="button" variant="outline" onClick={() => {
                        setIsDialogOpen(false);
                        resetForm();
                      }}>
                        Cancel
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={(e) => {
                          const originalPublished = formData.published;
                          setFormData({ ...formData, published: false });
                          setTimeout(() => {
                            const form = e.currentTarget.closest('form');
                            if (form) {
                              const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
                              form.dispatchEvent(submitEvent);
                            }
                            setFormData({ ...formData, published: originalPublished });
                          }, 0);
                        }}
                      >
                        Save as Draft
                      </Button>
                      <Button type="submit" className="bg-slate-900 hover:bg-slate-800">
                        {editingBlog ? 'Update Post' : 'Publish Post'}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {blogs.length === 0 ? (
                <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50">
                  <CardContent className="py-16 text-center">
                    <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">No blog posts yet</h3>
                    <p className="text-slate-500 mb-4">Create your first blog post to get started</p>
                    <Button onClick={() => setIsDialogOpen(true)} variant="outline">
                      <Plus className="h-4 w-4 mr-2" />
                      Create First Post
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                blogs.map((blog) => (
                  <Card key={blog.id} className="shadow-sm hover:shadow-md transition-shadow border-slate-200 overflow-hidden">
                    <div className="flex">
                      {/* Thumbnail */}
                      <div className="w-32 h-32 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {blog.featured_image ? (
                          <img src={blog.featured_image} alt={blog.title} className="w-full h-full object-cover" onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement!.innerHTML = '<span class="text-4xl">📄</span>';
                          }} />
                        ) : (
                          <span className="text-4xl">📄</span>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <CardTitle className="text-lg font-bold text-slate-900">{blog.title}</CardTitle>
                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${blog.published
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-slate-100 text-slate-700'
                                  }`}>
                                  {blog.published ? 'Published' : 'Draft'}
                                </span>
                              </div>
                              <CardDescription className="text-slate-500 text-sm">
                                By {blog.author_name} • {new Date(blog.created_at).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </CardDescription>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => handleEdit(blog)}
                                className="h-8 w-8 text-slate-600 hover:text-blue-600 hover:bg-blue-50"
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => setDeleteId(blog.id)}
                                className="h-8 w-8 text-slate-600 hover:text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          {blog.excerpt && (
                            <p className="text-sm text-slate-600 mb-2 font-medium line-clamp-2">{blog.excerpt}</p>
                          )}
                          <p className="text-sm text-slate-500 line-clamp-2">{blog.content}</p>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>


          <TabsContent value="users" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
              <CardHeader>
                <CardTitle className="text-slate-900">User Management</CardTitle>
                <CardDescription className="text-slate-500">Manage user accounts and permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {profiles.map((profile) => (
                    <div key={profile.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors bg-white">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                          {profile.full_name?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{profile.full_name || 'N/A'}</p>
                          <p className="text-sm text-slate-500">{profile.email || 'No email'}</p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            Joined: {new Date(profile.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {profile.is_admin && (
                          <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
                            Admin
                          </span>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleAdminStatus(profile.id, profile.is_admin)}
                          disabled={profile.user_id === user?.id}
                          className="border-slate-200 hover:bg-slate-100"
                        >
                          <Shield className="h-3 w-3 mr-1" />
                          {profile.is_admin ? 'Revoke Admin' : 'Make Admin'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => viewUserResumes(profile.user_id)}
                          className="border-slate-200 hover:bg-slate-100"
                        >
                          <FileText className="h-3 w-3 mr-1" />
                          Resumes
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => profile.email && handleResetUserPassword(profile.email)}
                          className="border-slate-200 hover:bg-slate-100 text-red-600 hover:text-red-700"
                        >
                          <Shield className="h-3 w-3 mr-1" />
                          Reset Pwd
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resumes" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
              <CardHeader>
                <CardTitle className="text-slate-900">All Resumes</CardTitle>
                <CardDescription className="text-slate-500">View all resumes created by users</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resumeFilter && (
                    <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
                      <span className="text-sm text-blue-700">Filtering by User ID: {resumeFilter}</span>
                      <Button variant="ghost" size="sm" onClick={() => setResumeFilter(null)} className="h-6 text-blue-700 hover:bg-blue-100">
                        Clear Filter
                      </Button>
                    </div>
                  )}
                  {resumes.filter(r => !resumeFilter || r.user_id === resumeFilter).map((resume) => (
                    <div key={resume.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors bg-white">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{resume.title}</p>
                          <p className="text-sm text-slate-500 capitalize">{resume.template_type} Template</p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {new Date(resume.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right mr-4">
                          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">ATS Score</p>
                          <p className={`text-lg font-bold ${resume.ats_score >= 80 ? 'text-green-600' :
                            resume.ats_score >= 60 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                            {resume.ats_score}%
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedResume(resume)}
                          className="border-slate-200 hover:bg-slate-100"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="feedback" className="space-y-6">
            <FeedbackBoard feedback={feedback} onUpdateStatus={updateFeedbackStatus} onDelete={deleteFeedback} />
          </TabsContent>


          <TabsContent value="settings" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
              <CardHeader>
                <CardTitle className="text-slate-900">System Settings</CardTitle>
                <CardDescription className="text-slate-500">Configure global application settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border border-slate-100 rounded-lg bg-white">
                  <div className="space-y-0.5">
                    <Label className="text-base font-medium text-slate-900">Default Resume Template</Label>
                    <p className="text-sm text-slate-500">
                      Select the default template for new users
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <select
                      value={defaultTemplate}
                      onChange={(e) => setDefaultTemplate(e.target.value)}
                      className="h-10 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
                    >
                      <option value="modern">Modern</option>
                      <option value="classic">Classic</option>
                      <option value="creative">Creative</option>
                      <option value="professional">Professional</option>
                    </select>
                    <Button
                      onClick={saveDefaultTemplate}
                      disabled={isSavingSettings}
                      className="bg-slate-900 hover:bg-slate-800"
                    >
                      {isSavingSettings ? 'Saving...' : 'Save'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="announcements" className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
              <CardHeader>
                <CardTitle className="text-slate-900">Global Announcements</CardTitle>
                <CardDescription className="text-slate-500">Manage banners shown to all users</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-4">
                  <Input
                    placeholder="Enter new announcement message..."
                    value={newAnnouncement}
                    onChange={(e) => setNewAnnouncement(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={addAnnouncement} className="bg-slate-900 text-white">
                    <Plus className="w-4 h-4 mr-2" /> Add
                  </Button>
                </div>

                <div className="space-y-4">
                  {announcements.map((announcement) => (
                    <div key={announcement.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg bg-white">
                      <div className="flex items-center gap-4 flex-1">
                        <Switch
                          checked={announcement.active}
                          onCheckedChange={() => toggleAnnouncement(announcement.id)}
                        />
                        <span className={`text-sm ${announcement.active ? 'text-slate-900 font-medium' : 'text-slate-400'}`}>
                          {announcement.message}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-slate-400">
                          {new Date(announcement.created_at).toLocaleDateString()}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteAnnouncement(announcement.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {announcements.length === 0 && (
                    <div className="text-center py-8 text-slate-500">
                      No announcements created
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the blog post.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Resume Preview Dialog */}
      <Dialog open={!!selectedResume} onOpenChange={(open) => !open && setSelectedResume(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Resume Preview: {selectedResume?.title}</DialogTitle>
          </DialogHeader>
          {selectedResume && (
            <div className="mt-4">
              <ResumePreview
                data={selectedResume.resume_data as any}
                onUpdate={() => { }}
                readOnly={true}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div >
  );
}
