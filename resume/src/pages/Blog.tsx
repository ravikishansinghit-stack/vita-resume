import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/auth/AuthProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Plus, Edit, Trash2, Eye, Sparkles, Calendar, Image as ImageIcon, Video, DollarSign, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { SEO } from '@/components/SEO';
import Header from '@/components/layout/Header';

interface BlogFormData {
  title: string;
  content: string;
  excerpt: string;
  tags: string;
  featured_image: string;
  video_url: string;
  media_urls: string[];
  ad_enabled: boolean;
  ad_positions: string[];
}

export default function Blog() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);
  const [editingPost, setEditingPost] = useState<any>(null);
  const [formData, setFormData] = useState<BlogFormData>({
    title: '',
    content: '',
    excerpt: '',
    tags: '',
    featured_image: '',
    video_url: '',
    media_urls: [],
    ad_enabled: true,
    ad_positions: ['top', 'middle', 'bottom']
  });
  const [newMediaUrl, setNewMediaUrl] = useState('');

  useEffect(() => {
    checkAdminStatus();
  }, [user]);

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
      loadBlogs();
    } catch (error) {
      console.error('Error checking admin status:', error);
      navigate('/');
    }
  };

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error('Error loading blogs:', error);
      toast.error('Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  const calculateReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  const handleSubmit = async (published: boolean) => {
    if (!user) return;

    try {
      const slug = generateSlug(formData.title);
      const readingTime = calculateReadingTime(formData.content);

      // Get user profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('user_id', user.id)
        .single();

      const blogData = {
        title: formData.title,
        content: formData.content,
        excerpt: formData.excerpt,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        featured_image: formData.featured_image || null,
        video_url: formData.video_url || null,
        media_urls: formData.media_urls.length > 0 ? formData.media_urls : null,
        ad_placement: {
          enabled: formData.ad_enabled,
          positions: formData.ad_positions
        },
        slug,
        reading_time: readingTime,
        published,
        author_id: user.id,
        author_name: profile?.full_name || 'Admin'
      };

      if (editingPost) {
        const { error } = await supabase
          .from('blogs')
          .update(blogData)
          .eq('id', editingPost.id);

        if (error) throw error;
        toast.success('Blog updated successfully');
      } else {
        const { error } = await supabase
          .from('blogs')
          .insert(blogData);

        if (error) throw error;
        toast.success('Blog created successfully');
      }

      resetForm();
      loadBlogs();
    } catch (error) {
      console.error('Error saving blog:', error);
      toast.error('Failed to save blog post');
    }
  };

  const handleEdit = (post: any) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      content: post.content,
      excerpt: post.excerpt || '',
      tags: post.tags?.join(', ') || '',
      featured_image: post.featured_image || '',
      video_url: post.video_url || '',
      media_urls: post.media_urls || [],
      ad_enabled: post.ad_placement?.enabled ?? true,
      ad_positions: post.ad_placement?.positions || ['top', 'middle', 'bottom']
    });
    setIsCreating(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;

    try {
      const { error } = await supabase
        .from('blogs')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Blog deleted successfully');
      loadBlogs();
    } catch (error) {
      console.error('Error deleting blog:', error);
      toast.error('Failed to delete blog post');
    }
  };

  const addMediaUrl = () => {
    if (newMediaUrl.trim()) {
      setFormData({
        ...formData,
        media_urls: [...formData.media_urls, newMediaUrl.trim()]
      });
      setNewMediaUrl('');
    }
  };

  const removeMediaUrl = (index: number) => {
    setFormData({
      ...formData,
      media_urls: formData.media_urls.filter((_, i) => i !== index)
    });
  };

  const toggleAdPosition = (position: string) => {
    const positions = formData.ad_positions.includes(position)
      ? formData.ad_positions.filter(p => p !== position)
      : [...formData.ad_positions, position];
    setFormData({ ...formData, ad_positions: positions });
  };

  const resetForm = () => {
    setEditingPost(null);
    setIsCreating(false);
    setFormData({
      title: '',
      content: '',
      excerpt: '',
      tags: '',
      featured_image: '',
      video_url: '',
      media_urls: [],
      ad_enabled: true,
      ad_positions: ['top', 'middle', 'bottom']
    });
  };

  const getStatusBadge = (published: boolean) => {
    return published ? (
      <Badge className="bg-green-100 text-green-700 hover:bg-green-200">Published</Badge>
    ) : (
      <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-200">Draft</Badge>
    );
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
      <SEO title="Blog Management" description="Create and manage blog posts for VitaBuilder." />
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {!isCreating ? (
            <>
              <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Blog Management</h2>
                  <p className="text-slate-600 mt-1">Create and manage blog posts with rich media</p>
                </div>
                <div className="flex gap-3">
                  <Button onClick={() => navigate('/blog-analytics')} variant="outline" className="rounded-full px-6">
                    <Eye className="w-4 h-4 mr-2" />
                    Analytics
                  </Button>
                  <Button onClick={() => setIsCreating(true)} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-6">
                    <Plus className="w-4 h-4 mr-2" />
                    New Post
                  </Button>
                </div>
              </div>

              <Tabs defaultValue="all" className="space-y-6">
                <TabsList className="bg-slate-100 p-1 rounded-xl">
                  <TabsTrigger value="all" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium">
                    All Posts ({posts.length})
                  </TabsTrigger>
                  <TabsTrigger value="published" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium">
                    Published ({posts.filter(p => p.published).length})
                  </TabsTrigger>
                  <TabsTrigger value="draft" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium">
                    Drafts ({posts.filter(p => !p.published).length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-4">
                  {posts.length === 0 ? (
                    <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50">
                      <CardContent className="flex flex-col items-center justify-center py-16">
                        <Sparkles className="w-12 h-12 text-slate-400 mb-4" />
                        <h3 className="text-lg font-bold text-slate-900 mb-2">No blog posts yet</h3>
                        <p className="text-slate-500 mb-6 text-center max-w-md">
                          Create your first blog post with images, videos, and ads
                        </p>
                        <Button onClick={() => setIsCreating(true)} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full">
                          <Plus className="w-4 h-4 mr-2" />
                          Create First Post
                        </Button>
                      </CardContent>
                    </Card>
                  ) : (
                    posts.map((post) => (
                      <Card key={post.id} className="hover:shadow-lg transition-all duration-300 border-slate-200">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <CardTitle className="text-xl font-bold text-slate-900">{post.title}</CardTitle>
                                {getStatusBadge(post.published)}
                                {post.featured_image && (
                                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100">
                                    <ImageIcon className="w-3 h-3 mr-1" />
                                    Image
                                  </Badge>
                                )}
                                {post.video_url && (
                                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-100">
                                    <Video className="w-3 h-3 mr-1" />
                                    Video
                                  </Badge>
                                )}
                                {post.ad_placement?.enabled && (
                                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-100">
                                    <DollarSign className="w-3 h-3 mr-1" />
                                    Ads
                                  </Badge>
                                )}
                              </div>
                              <CardDescription className="flex items-center gap-4 text-sm text-slate-500 flex-wrap">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {format(new Date(post.created_at), 'MMM dd, yyyy')}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Eye className="w-3.5 h-3.5" />
                                  {post.view_count || 0} views
                                </span>
                                <span>{post.reading_time || 5} min read</span>
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {post.featured_image && (
                            <div className="rounded-lg overflow-hidden">
                              <img src={post.featured_image} alt={post.title} className="w-full h-48 object-cover" />
                            </div>
                          )}
                          <p className="text-slate-600">{post.excerpt}</p>
                          {post.tags && post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {post.tags.map((tag: string, idx: number) => (
                                <Badge key={idx} variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-slate-200">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                          <div className="flex gap-2 pt-2">
                            <Button size="sm" variant="outline" onClick={() => handleEdit(post)} className="border-slate-200 text-slate-700 hover:bg-slate-50">
                              <Edit className="w-3.5 h-3.5 mr-1.5" />
                              Edit
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleDelete(post.id)} className="border-slate-200 text-red-600 hover:bg-red-50 hover:border-red-100">
                              <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                              Delete
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </TabsContent>

                <TabsContent value="published" className="space-y-4">
                  {posts.filter(p => p.published).map(post => (
                    <Card key={post.id} className="border-slate-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleEdit(post)}>
                      <CardHeader>
                        <CardTitle className="text-slate-900">{post.title}</CardTitle>
                        <CardDescription className="text-slate-500">{post.excerpt}</CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="draft" className="space-y-4">
                  {posts.filter(p => !p.published).map(post => (
                    <Card key={post.id} className="border-slate-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleEdit(post)}>
                      <CardHeader>
                        <CardTitle className="text-slate-900">{post.title}</CardTitle>
                        <CardDescription className="text-slate-500">{post.excerpt}</CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>
            </>
          ) : (
            <Card className="border-slate-200 shadow-lg">
              <CardHeader className="border-b border-slate-100 bg-slate-50/50">
                <CardTitle className="text-xl font-bold text-slate-900">
                  {editingPost ? 'Edit' : 'Create New'} Blog Post
                </CardTitle>
                <CardDescription className="text-slate-500">
                  Add rich media content including images, videos, and configure ad placements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-slate-700 font-medium">Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter blog post title"
                      className="bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="excerpt" className="text-slate-700 font-medium">Excerpt</Label>
                    <Textarea
                      id="excerpt"
                      value={formData.excerpt}
                      onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                      placeholder="Short summary of your post"
                      className="h-20 bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="content" className="text-slate-700 font-medium">Content *</Label>
                    <Textarea
                      id="content"
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      placeholder="Write your blog post content here..."
                      className="min-h-[300px] font-mono bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags" className="text-slate-700 font-medium">Tags (comma-separated)</Label>
                    <Input
                      id="tags"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      placeholder="career, resume, tips"
                      className="bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Media Section */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    Media Content
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="featured_image" className="text-slate-700 font-medium">Featured Image URL</Label>
                    <Input
                      id="featured_image"
                      value={formData.featured_image}
                      onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                      placeholder="https://example.com/image.jpg"
                      className="bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                    {formData.featured_image && (
                      <div className="mt-2 rounded-lg overflow-hidden border border-slate-200">
                        <img src={formData.featured_image} alt="Preview" className="w-full h-48 object-cover" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="video_url" className="text-slate-700 font-medium">Video URL (YouTube, Vimeo, etc.)</Label>
                    <Input
                      id="video_url"
                      value={formData.video_url}
                      onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-700 font-medium">Additional Media URLs</Label>
                    <div className="flex gap-2">
                      <Input
                        value={newMediaUrl}
                        onChange={(e) => setNewMediaUrl(e.target.value)}
                        placeholder="https://example.com/media.jpg"
                        className="bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addMediaUrl())}
                      />
                      <Button type="button" onClick={addMediaUrl} variant="outline" className="shrink-0">
                        <Upload className="w-4 h-4 mr-2" />
                        Add
                      </Button>
                    </div>
                    {formData.media_urls.length > 0 && (
                      <div className="space-y-2 mt-3">
                        {formData.media_urls.map((url, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg">
                            <span className="flex-1 text-sm text-slate-600 truncate">{url}</span>
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() => removeMediaUrl(index)}
                              className="shrink-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Ad Configuration */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Ad Configuration
                  </h3>

                  <div className="flex items-center space-x-2 bg-slate-50 p-4 rounded-lg">
                    <Switch
                      id="ad_enabled"
                      checked={formData.ad_enabled}
                      onCheckedChange={(checked) => setFormData({ ...formData, ad_enabled: checked })}
                    />
                    <Label htmlFor="ad_enabled" className="cursor-pointer">Enable Ads on this post</Label>
                  </div>

                  {formData.ad_enabled && (
                    <div className="space-y-2">
                      <Label className="text-slate-700 font-medium">Ad Positions</Label>
                      <div className="grid grid-cols-3 gap-3">
                        {['top', 'middle', 'bottom'].map((position) => (
                          <button
                            key={position}
                            type="button"
                            onClick={() => toggleAdPosition(position)}
                            className={`p-3 rounded-lg border-2 transition-all capitalize ${formData.ad_positions.includes(position)
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                              }`}
                          >
                            {position}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-6 border-t border-slate-100">
                  <Button
                    type="button"
                    onClick={() => handleSubmit(false)}
                    variant="outline"
                    className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-50"
                  >
                    Save as Draft
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleSubmit(true)}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white"
                  >
                    Publish Now
                  </Button>
                  <Button
                    type="button"
                    onClick={resetForm}
                    variant="ghost"
                    className="text-slate-500 hover:text-slate-700"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
