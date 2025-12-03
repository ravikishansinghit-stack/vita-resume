import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, ThumbsUp, Reply, Trash2, Flag } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/components/auth/AuthProvider';

interface Comment {
    id: string;
    blogId: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    content: string;
    createdAt: string;
    likes: number;
    replies: Comment[];
    parentId?: string;
}

interface CommentsProps {
    blogId: string;
}

export default function Comments({ blogId }: CommentsProps) {
    const { user } = useAuth();
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState('');
    const [replyingTo, setReplyingTo] = useState<string | null>(null);
    const [replyContent, setReplyContent] = useState('');

    useEffect(() => {
        // Load comments from localStorage
        const savedComments = JSON.parse(localStorage.getItem(`comments_${blogId}`) || '[]');
        setComments(savedComments);
    }, [blogId]);

    const saveComments = (updatedComments: Comment[]) => {
        setComments(updatedComments);
        localStorage.setItem(`comments_${blogId}`, JSON.stringify(updatedComments));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            toast.error("Please login to comment");
            return;
        }
        if (!newComment.trim()) return;

        const comment: Comment = {
            id: Date.now().toString(),
            blogId,
            userId: user.id,
            userName: user.email?.split('@')[0] || 'User', // Fallback name
            content: newComment,
            createdAt: new Date().toISOString(),
            likes: 0,
            replies: []
        };

        const updatedComments = [comment, ...comments];
        saveComments(updatedComments);
        setNewComment('');
        toast.success("Comment posted!");
    };

    const handleReply = (parentId: string) => {
        if (!user) {
            toast.error("Please login to reply");
            return;
        }
        if (!replyContent.trim()) return;

        const reply: Comment = {
            id: Date.now().toString(),
            blogId,
            userId: user.id,
            userName: user.email?.split('@')[0] || 'User',
            content: replyContent,
            createdAt: new Date().toISOString(),
            likes: 0,
            replies: [],
            parentId
        };

        const updatedComments = comments.map(comment => {
            if (comment.id === parentId) {
                return { ...comment, replies: [...comment.replies, reply] };
            }
            return comment;
        });

        saveComments(updatedComments);
        setReplyingTo(null);
        setReplyContent('');
        toast.success("Reply posted!");
    };

    const handleDelete = (commentId: string, parentId?: string) => {
        if (parentId) {
            const updatedComments = comments.map(comment => {
                if (comment.id === parentId) {
                    return {
                        ...comment,
                        replies: comment.replies.filter(reply => reply.id !== commentId)
                    };
                }
                return comment;
            });
            saveComments(updatedComments);
        } else {
            const updatedComments = comments.filter(comment => comment.id !== commentId);
            saveComments(updatedComments);
        }
        toast.success("Comment deleted");
    };

    const handleLike = (commentId: string, parentId?: string) => {
        const updateLikes = (list: Comment[]) => {
            return list.map(comment => {
                if (comment.id === commentId) {
                    return { ...comment, likes: comment.likes + 1 };
                }
                if (comment.replies.length > 0) {
                    return { ...comment, replies: updateLikes(comment.replies) };
                }
                return comment;
            });
        };

        const updatedComments = updateLikes(comments);
        saveComments(updatedComments);
    };

    const CommentItem = ({ comment, isReply = false }: { comment: Comment, isReply?: boolean }) => (
        <div className={`flex gap-4 ${isReply ? 'ml-12 mt-4' : 'mt-6'}`}>
            <Avatar className="w-10 h-10 border border-slate-200">
                <AvatarImage src={comment.userAvatar} />
                <AvatarFallback className="bg-blue-100 text-blue-700">
                    {comment.userName.charAt(0).toUpperCase()}
                </AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-900">{comment.userName}</span>
                            <span className="text-xs text-slate-500">
                                {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                            </span>
                        </div>
                        {user?.id === comment.userId && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-slate-400 hover:text-red-500"
                                onClick={() => handleDelete(comment.id, comment.parentId)}
                            >
                                <Trash2 className="w-3 h-3" />
                            </Button>
                        )}
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed">{comment.content}</p>
                </div>

                <div className="flex items-center gap-4 mt-2 ml-2">
                    <button
                        onClick={() => handleLike(comment.id, comment.parentId)}
                        className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 transition-colors"
                    >
                        <ThumbsUp className="w-3 h-3" />
                        {comment.likes > 0 && <span>{comment.likes}</span>} Like
                    </button>
                    {!isReply && (
                        <button
                            onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                            className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 transition-colors"
                        >
                            <Reply className="w-3 h-3" />
                            Reply
                        </button>
                    )}
                    <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 transition-colors ml-auto">
                        <Flag className="w-3 h-3" />
                        Report
                    </button>
                </div>

                {replyingTo === comment.id && (
                    <div className="mt-4 flex gap-3 animate-in fade-in slide-in-from-top-2">
                        <Textarea
                            value={replyContent}
                            onChange={(e) => setReplyContent(e.target.value)}
                            placeholder="Write a reply..."
                            className="min-h-[60px] text-sm"
                        />
                        <Button size="sm" onClick={() => handleReply(comment.id)}>Reply</Button>
                    </div>
                )}

                {comment.replies.map(reply => (
                    <CommentItem key={reply.id} comment={reply} isReply={true} />
                ))}
            </div>
        </div>
    );

    return (
        <div className="mt-12 pt-12 border-t border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                <MessageSquare className="w-6 h-6" />
                Comments ({comments.reduce((acc, curr) => acc + 1 + curr.replies.length, 0)})
            </h3>

            {/* Comment Form */}
            <div className="mb-10 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                {!user ? (
                    <div className="text-center py-6">
                        <p className="text-slate-600 mb-4">Please log in to join the conversation.</p>
                        <Button variant="outline">Log In</Button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="flex gap-4">
                            <Avatar className="w-10 h-10">
                                <AvatarFallback className="bg-slate-900 text-white">
                                    {user.email?.charAt(0).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 space-y-3">
                                <Textarea
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Share your thoughts..."
                                    className="min-h-[100px] resize-none border-slate-200 focus:border-blue-500"
                                />
                                <div className="flex justify-end">
                                    <Button type="submit" disabled={!newComment.trim()}>
                                        Post Comment
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </form>
                )}
            </div>

            {/* Comments List */}
            <div className="space-y-2">
                {comments.length === 0 ? (
                    <p className="text-center text-slate-500 py-8">No comments yet. Be the first to share your thoughts!</p>
                ) : (
                    comments.map(comment => (
                        <CommentItem key={comment.id} comment={comment} />
                    ))
                )}
            </div>
        </div>
    );
}
