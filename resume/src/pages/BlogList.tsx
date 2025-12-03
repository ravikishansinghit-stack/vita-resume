import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, Search, Clock, Eye, TrendingUp, Bookmark, Heart, ThumbsUp } from 'lucide-react';
import { toast } from 'sonner';
import Header from '@/components/layout/Header';
import { SEO } from '@/components/SEO';
import ReadingProgress from '@/components/blog/ReadingProgress';
import SocialShare from '@/components/blog/SocialShare';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Comments from '@/components/blog/Comments';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import TableOfContents from '@/components/blog/TableOfContents';
import ImageLightbox from '@/components/blog/ImageLightbox';

interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  author_name: string;
  published: boolean;
  created_at: string;
  featured_image?: string | null;
  video_url?: string | null;
  media_urls?: string[] | null;
  tags?: string[] | null;
  reading_time?: number | null;
  view_count?: number | null;
  ad_placement?: {
    enabled: boolean;
    positions: string[];
  } | null;
  slug?: string | null;
}

// Sidebar Ad Component
const SidebarAd = () => (
  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
    <p className="text-xs text-slate-400 uppercase tracking-wider mb-3 text-center">Sponsored</p>
    <div className="text-center space-y-4">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
        <TrendingUp className="w-8 h-8 text-white" />
      </div>
      <h3 className="font-bold text-slate-900">Boost Your Career</h3>
      <p className="text-sm text-slate-600">Get AI-powered resume optimization.</p>
      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
        Try Premium
      </Button>
    </div>
  </div>
);

export default function BlogList() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'trending'>('newest');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [authorFilter, setAuthorFilter] = useState<string>('all');
  const [userReactions, setUserReactions] = useState<Record<string, string>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    loadBlogs();
    const liked = JSON.parse(localStorage.getItem('likedPosts') || '[]');
    const saved = JSON.parse(localStorage.getItem('savedPosts') || '[]');
    const reactions = JSON.parse(localStorage.getItem('userReactions') || '{}');
    setLikedPosts(liked);
    setSavedPosts(saved);
    setUserReactions(reactions);
  }, []);

  useEffect(() => {
    if (selectedBlog) {
      incrementViewCount(selectedBlog.id);
    }
  }, [selectedBlog]);

  const loadBlogs = async () => {
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBlogs((data || []) as unknown as Blog[]);
    } catch (error) {
      console.error('Error loading blogs:', error);
      toast.error('Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  const incrementViewCount = async (blogId: string) => {
    try {
      const { data: blog } = await supabase
        .from('blogs')
        .select('view_count')
        .eq('id', blogId)
        .single();

      if (blog) {
        await supabase
          .from('blogs')
          .update({ view_count: (blog.view_count || 0) + 1 })
          .eq('id', blogId);
      }
    } catch (error) {
      console.error('Error incrementing view count:', error);
    }
  };

  const handleReaction = (id: string, emoji: string) => {
    const newReactions = { ...userReactions, [id]: emoji };
    if (userReactions[id] === emoji) {
      delete newReactions[id];
    }
    setUserReactions(newReactions);
    localStorage.setItem('userReactions', JSON.stringify(newReactions));

    // Also update likedPosts for backward compatibility
    if (!likedPosts.includes(id)) {
      const newLiked = [...likedPosts, id];
      setLikedPosts(newLiked);
      localStorage.setItem('likedPosts', JSON.stringify(newLiked));
    }

    toast.success("Reaction added!");
  };

  const toggleSave = (id: string) => {
    const newSaved = savedPosts.includes(id)
      ? savedPosts.filter(p => p !== id)
      : [...savedPosts, id];
    setSavedPosts(newSaved);
    localStorage.setItem('savedPosts', JSON.stringify(newSaved));
    toast.success(savedPosts.includes(id) ? "Article removed from bookmarks" : "Article saved to bookmarks");
  };

  const allTags = Array.from(new Set(blogs.flatMap(blog => blog.tags || [])));
  const allAuthors = Array.from(new Set(blogs.map(blog => blog.author_name)));

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || blog.tags?.includes(selectedTag);

    // Date filter
    let matchesDate = true;
    const blogDate = new Date(blog.created_at);
    const now = new Date();
    if (dateFilter === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      matchesDate = blogDate >= weekAgo;
    } else if (dateFilter === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      matchesDate = blogDate >= monthAgo;
    }

    // Author filter
    const matchesAuthor = authorFilter === 'all' || blog.author_name === authorFilter;

    return matchesSearch && matchesTag && matchesDate && matchesAuthor;
  });

  const displayBlogs = [...filteredBlogs].sort((a, b) => {
    if (sortBy === 'popular') {
      return (b.view_count || 0) - (a.view_count || 0);
    }
    if (sortBy === 'trending') {
      // Simple trending score: views / days_old (boost recent popular posts)
      const getTrendingScore = (blog: Blog) => {
        const daysOld = Math.max(1, (new Date().getTime() - new Date(blog.created_at).getTime()) / (1000 * 60 * 60 * 24));
        return (blog.view_count || 0) / daysOld;
      };
      return getTrendingScore(b) - getTrendingScore(a);
    }
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  // Individual Blog Post View
  if (selectedBlog) {
    const relatedPosts = blogs
      .filter(b =>
        b.id !== selectedBlog.id &&
        b.tags?.some(t => selectedBlog.tags?.includes(t))
      )
      .slice(0, 3);

    const currentReaction = userReactions[selectedBlog.id];
    const isSaved = savedPosts.includes(selectedBlog.id);

    return (
      <div className="min-h-screen bg-white font-sans">
        <ReadingProgress />
        <SEO
          title={selectedBlog.title}
          description={selectedBlog.excerpt || selectedBlog.content.substring(0, 150)}
          type="article"
          image={selectedBlog.featured_image || undefined}
        />
        <Header />

        <div className="bg-slate-50 border-b border-slate-200">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            <Button variant="ghost" onClick={() => setSelectedBlog(null)} className="mb-6 hover:bg-slate-200">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Articles
            </Button>

            {selectedBlog.tags && selectedBlog.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedBlog.tags.map((tag, idx) => (
                  <Badge key={idx} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">{tag}</Badge>
                ))}
              </div>
            )}

            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">{selectedBlog.title}</h1>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 pt-6 mt-6">
              <div className="flex items-center gap-6 text-sm text-slate-500 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                    {selectedBlog.author_name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-slate-700">{selectedBlog.author_name}</p>
                    <p className="text-xs text-slate-500">Author</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(selectedBlog.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                {selectedBlog.reading_time && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{selectedBlog.reading_time} min read</span>
                  </div>
                )}
                {selectedBlog.view_count !== undefined && (
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    <span>{selectedBlog.view_count} views</span>
                  </div>
                )}
              </div>

              <SocialShare title={selectedBlog.title} url={window.location.href} />
            </div>
          </div>
        </div>

        {/* Image Lightbox */}
        {lightboxOpen && (
          <ImageLightbox
            images={lightboxImages}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxOpen(false)}
          />
        )}

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <article className="prose prose-slate prose-lg max-w-none">
                {selectedBlog.featured_image && (
                  <img src={selectedBlog.featured_image} alt={selectedBlog.title} className="w-full rounded-xl mb-8 shadow-lg" />
                )}

                <div dangerouslySetInnerHTML={{ __html: selectedBlog.content }} />
              </article>

              <div className="mt-12 pt-8 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={currentReaction ? "default" : "outline"}
                          size="sm"
                          className={currentReaction ? "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100" : "text-slate-600 hover:text-blue-600 hover:border-blue-200"}
                        >
                          {currentReaction ? (
                            <span className="mr-2 text-lg">{currentReaction}</span>
                          ) : (
                            <Heart className="w-4 h-4 mr-2" />
                          )}
                          {currentReaction ? "Reacted" : "Like"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-2 flex gap-2">
                        {['👍', '❤️', '🎉', '💡', '👏'].map(emoji => (
                          <button
                            key={emoji}
                            onClick={() => handleReaction(selectedBlog.id, emoji)}
                            className="text-2xl hover:scale-125 transition-transform p-1"
                          >
                            {emoji}
                          </button>
                        ))}
                      </PopoverContent>
                    </Popover>
                    <p className="text-sm text-slate-500">Found this helpful? Share with your network!</p>
                  </div>
                  <div className="flex gap-3">
                    <SocialShare title={selectedBlog.title} url={window.location.href} />
                    <Button
                      variant={isSaved ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleSave(selectedBlog.id)}
                      className={isSaved ? "bg-blue-600 text-white" : ""}
                    >
                      <Bookmark className={`w-4 h-4 mr-2 ${isSaved ? "fill-current" : ""}`} />
                      {isSaved ? "Saved" : "Save Article"}
                    </Button>
                  </div>
                </div>
              </div>

              <Comments blogId={selectedBlog.id} />

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="mt-16 pt-12 border-t border-slate-200">
                  <h3 className="text-2xl font-bold text-slate-900 mb-8">Related Articles</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {relatedPosts.map(post => (
                      <Card
                        key={post.id}
                        className="group cursor-pointer hover:shadow-lg transition-all"
                        onClick={() => {
                          setSelectedBlog(post);
                          window.scrollTo(0, 0);
                        }}
                      >
                        {post.featured_image && (
                          <div className="h-40 overflow-hidden rounded-t-xl">
                            <img
                              src={post.featured_image}
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        )}
                        <CardContent className="p-4">
                          <h4 className="font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                            {post.title}
                          </h4>
                          <p className="text-sm text-slate-500 line-clamp-2 mb-3">
                            {post.excerpt || post.content.replace(/<[^>]*>/g, '').substring(0, 100)}...
                          </p>
                          <div className="flex items-center text-xs text-slate-400 gap-2">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(post.created_at).toLocaleDateString()}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar - Table of Contents */}
            <div className="hidden lg:block">
              <TableOfContents content={selectedBlog.content} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Blog List View
  return (
    <div className="min-h-screen bg-white font-sans">
      <SEO title="Blog - Career Insights & Tips" description="Expert advice and insights on resume building, career development, and job search strategies." />
      <Header />

      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4">Career Insights</h1>
            <p className="text-xl text-slate-600 mb-8">Expert advice, industry trends, and actionable tips to accelerate your career journey.</p>

            <div className="relative flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="pl-12 h-12 bg-white border-slate-300 focus:border-blue-500 focus:ring-blue-500 text-lg"
                />
                {showSuggestions && searchQuery.trim().length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                    {filteredBlogs.slice(0, 5).map(blog => (
                      <div
                        key={blog.id}
                        className="p-3 hover:bg-slate-50 cursor-pointer flex items-center gap-3 border-b border-slate-50 last:border-0"
                        onClick={() => {
                          setSelectedBlog(blog);
                          setSearchQuery('');
                          setShowSuggestions(false);
                        }}
                      >
                        <Search className="w-4 h-4 text-slate-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-900 line-clamp-1">{blog.title}</p>
                          <p className="text-xs text-slate-500 line-clamp-1">{blog.author_name}</p>
                        </div>
                      </div>
                    ))}
                    {filteredBlogs.length === 0 && (
                      <div className="p-4 text-center text-slate-500 text-sm">No matches found</div>
                    )}
                  </div>
                )}
              </div>
              <div className="flex gap-2 w-full md:w-auto flex-wrap">
                <Select value={sortBy} onValueChange={(value: 'newest' | 'popular' | 'trending') => setSortBy(value)}>
                  <SelectTrigger className="h-12 bg-white border-slate-300 w-[140px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="trending">Trending</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="h-12 bg-white border-slate-300 w-[140px]">
                    <SelectValue placeholder="Date" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Time</SelectItem>
                    <SelectItem value="week">Past Week</SelectItem>
                    <SelectItem value="month">Past Month</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={authorFilter} onValueChange={setAuthorFilter}>
                  <SelectTrigger className="h-12 bg-white border-slate-300 w-[140px]">
                    <SelectValue placeholder="Author" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Authors</SelectItem>
                    {allAuthors.map(author => (
                      <SelectItem key={author} value={author}>{author}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-blue-600 mb-4"></div>
                <p className="text-slate-600">Loading articles...</p>
              </div>
            ) : displayBlogs.length === 0 ? (
              <Card className="border-dashed border-2 border-slate-200">
                <CardContent className="py-16 text-center">
                  <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">No articles found</h3>
                  <p className="text-slate-500">{searchQuery || selectedTag ? 'Try adjusting your filters' : 'Check back soon for new content'}</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {displayBlogs.map((blog) => {
                  const hasImage = blog.featured_image || (blog.excerpt?.startsWith('http') ? blog.excerpt : null);
                  const imageUrl = blog.featured_image || (blog.excerpt?.startsWith('http') ? blog.excerpt : null);
                  const displayExcerpt = blog.excerpt && !blog.excerpt.startsWith('http') ? blog.excerpt :
                    blog.content.replace(/<[^>]*>/g, '').substring(0, 150);

                  return (
                    <Card
                      key={blog.id}
                      className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-slate-200 overflow-hidden"
                      onClick={() => setSelectedBlog(blog)}
                    >
                      <div className="flex flex-col md:flex-row">
                        {/* Featured Image - Left Side */}
                        {hasImage && (
                          <div className="md:w-80 h-56 md:h-auto flex-shrink-0 relative overflow-hidden bg-slate-100">
                            <img
                              src={imageUrl!}
                              alt={blog.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                            {/* Overlay gradient for better text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          </div>
                        )}

                        {/* Content - Right Side */}
                        <CardContent className="p-6 flex-1 flex flex-col justify-between">
                          <div>
                            {/* Tags */}
                            {blog.tags && blog.tags.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-3">
                                {blog.tags.slice(0, 3).map((tag, tagIdx) => (
                                  <Badge
                                    key={tagIdx}
                                    variant="outline"
                                    className="text-xs bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 cursor-pointer"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedTag(tag);
                                    }}
                                  >
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            {/* Title */}
                            <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-3 line-clamp-2">
                              {blog.title}
                            </h2>

                            {/* Excerpt */}
                            <p className="text-slate-600 mb-4 line-clamp-3 leading-relaxed">
                              {displayExcerpt}
                            </p>
                          </div>

                          {/* Meta Information */}
                          <div className="flex items-center gap-4 text-sm text-slate-500 pt-4 border-t border-slate-100">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                                {blog.author_name.charAt(0)}
                              </div>
                              <span className="font-medium text-slate-700">{blog.author_name}</span>
                            </div>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              <span>{new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                            </div>
                            {blog.reading_time && (
                              <>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5" />
                                  <span>{blog.reading_time} min read</span>
                                </div>
                              </>
                            )}
                            {blog.view_count !== undefined && blog.view_count > 0 && (
                              <>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                  <Eye className="h-3.5 w-3.5" />
                                  <span>{blog.view_count} views</span>
                                </div>
                              </>
                            )}
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="text-lg">📑</span>
                  Popular Topics
                </h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant={selectedTag === null ? "default" : "outline"} className="cursor-pointer" onClick={() => setSelectedTag(null)}>All</Badge>
                  {allTags.slice(0, 10).map((tag, idx) => (
                    <Badge key={idx} variant={selectedTag === tag ? "default" : "outline"} className="cursor-pointer" onClick={() => setSelectedTag(tag)}>{tag}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <SidebarAd />

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Trending Articles
                </h3>
                <div className="space-y-4">
                  {blogs.sort((a, b) => (b.view_count || 0) - (a.view_count || 0)).slice(0, 5).map((blog, idx) => (
                    <div key={blog.id} className="flex gap-3 cursor-pointer group" onClick={() => setSelectedBlog(blog)}>
                      <span className="text-2xl font-bold text-slate-200 group-hover:text-blue-600 transition-colors">{idx + 1}</span>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">{blog.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Eye className="w-3 h-3" />
                          <span>{blog.view_count || 0} views</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-100">
              <CardContent className="p-6">
                <h3 className="font-bold text-slate-900 mb-2">📬 Stay Updated</h3>
                <p className="text-sm text-slate-600 mb-4">Get the latest career tips delivered to your inbox weekly.</p>
                <Input placeholder="Your email" className="mb-3 bg-white" />
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white">Subscribe</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
