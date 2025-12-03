import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageSquare, HelpCircle, Clock, Mail, User, Search, Reply, Trash2, X } from 'lucide-react';
import type { Database } from '@/integrations/supabase/types';
import { formatDistanceToNow } from 'date-fns';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

type Feedback = Database['public']['Tables']['feedback']['Row'];

interface FeedbackBoardProps {
    feedback: Feedback[];
    onUpdateStatus: (id: string, status: 'new' | 'in_progress' | 'resolved') => void;
    onDelete?: (id: string) => void;
}

export default function FeedbackBoard({ feedback, onUpdateStatus, onDelete }: FeedbackBoardProps) {
    const [activeTab, setActiveTab] = useState('feedback');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
    const [tags, setTags] = useState<Record<string, string[]>>({});

    // Load tags from localStorage
    useEffect(() => {
        const savedTags = localStorage.getItem('feedback_tags');
        if (savedTags) {
            setTags(JSON.parse(savedTags));
        }
    }, []);

    // Save tags to localStorage
    const saveTags = (newTags: Record<string, string[]>) => {
        setTags(newTags);
        localStorage.setItem('feedback_tags', JSON.stringify(newTags));
    };

    const addTag = (feedbackId: string, tag: string) => {
        if (!tag.trim()) return;
        const currentTags = tags[feedbackId] || [];
        if (!currentTags.includes(tag.trim())) {
            const newTags = { ...tags, [feedbackId]: [...currentTags, tag.trim()] };
            saveTags(newTags);
        }
    };

    const removeTag = (feedbackId: string, tagToRemove: string) => {
        const currentTags = tags[feedbackId] || [];
        const newTags = { ...tags, [feedbackId]: currentTags.filter(t => t !== tagToRemove) };
        saveTags(newTags);
    };

    const filteredFeedback = feedback.filter(item => {
        const matchesSearch =
            item.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (item.user_email && item.user_email.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesSearch;
    });

    const feedbackItems = filteredFeedback.filter(f => f.type === 'widget');
    const helpItems = filteredFeedback.filter(f => f.type === 'contact_form');

    const renderList = (items: Feedback[]) => {
        const newItems = items.filter(i => i.status === 'new');
        const inProgressItems = items.filter(i => i.status === 'in_progress');
        const resolvedItems = items.filter(i => i.status === 'resolved');

        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* New Column */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <h3 className="font-semibold text-slate-900">New</h3>
                        <Badge variant="secondary" className="ml-auto">{newItems.length}</Badge>
                    </div>
                    <ScrollArea className="h-[600px] pr-4">
                        <div className="space-y-3">
                            {newItems.map(item => (
                                <FeedbackCard
                                    key={item.id}
                                    item={item}
                                    onUpdateStatus={onUpdateStatus}
                                    onDelete={onDelete}
                                    onView={() => setSelectedFeedback(item)}
                                    tags={tags[item.id] || []}
                                />
                            ))}
                            {newItems.length === 0 && (
                                <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-lg border border-dashed">
                                    No new items
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </div>

                {/* In Progress Column */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <h3 className="font-semibold text-slate-900">In Progress</h3>
                        <Badge variant="secondary" className="ml-auto">{inProgressItems.length}</Badge>
                    </div>
                    <ScrollArea className="h-[600px] pr-4">
                        <div className="space-y-3">
                            {inProgressItems.map(item => (
                                <FeedbackCard
                                    key={item.id}
                                    item={item}
                                    onUpdateStatus={onUpdateStatus}
                                    onDelete={onDelete}
                                    onView={() => setSelectedFeedback(item)}
                                    tags={tags[item.id] || []}
                                />
                            ))}
                            {inProgressItems.length === 0 && (
                                <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-lg border border-dashed">
                                    No items in progress
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </div>

                {/* Resolved Column */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <h3 className="font-semibold text-slate-900">Resolved</h3>
                        <Badge variant="secondary" className="ml-auto">{resolvedItems.length}</Badge>
                    </div>
                    <ScrollArea className="h-[600px] pr-4">
                        <div className="space-y-3">
                            {resolvedItems.map(item => (
                                <FeedbackCard
                                    key={item.id}
                                    item={item}
                                    onUpdateStatus={onUpdateStatus}
                                    onDelete={onDelete}
                                    onView={() => setSelectedFeedback(item)}
                                    tags={tags[item.id] || []}
                                />
                            ))}
                            {resolvedItems.length === 0 && (
                                <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-lg border border-dashed">
                                    No resolved items
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Feedback & Support</h2>
                    <p className="text-slate-600 mt-1">Manage user feedback and help requests</p>
                </div>
                <div className="relative w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search feedback..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 bg-white"
                    />
                </div>
            </div>

            <Tabs defaultValue="feedback" className="w-full" onValueChange={setActiveTab}>
                <TabsList className="grid w-full max-w-md grid-cols-2">
                    <TabsTrigger value="feedback" className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        User Feedback
                        <Badge variant="secondary" className="ml-1 bg-slate-200 text-slate-700">
                            {feedbackItems.filter(i => i.status === 'new').length}
                        </Badge>
                    </TabsTrigger>
                    <TabsTrigger value="help" className="flex items-center gap-2">
                        <HelpCircle className="w-4 h-4" />
                        Help Requests
                        <Badge variant="secondary" className="ml-1 bg-slate-200 text-slate-700">
                            {helpItems.filter(i => i.status === 'new').length}
                        </Badge>
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="feedback" className="mt-6">
                    {renderList(feedbackItems)}
                </TabsContent>

                <TabsContent value="help" className="mt-6">
                    {renderList(helpItems)}
                </TabsContent>
            </Tabs>

            {/* Detailed View Modal */}
            <Dialog open={!!selectedFeedback} onOpenChange={(open) => !open && setSelectedFeedback(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Feedback Details</DialogTitle>
                        <DialogDescription>
                            Review full details and manage this feedback item.
                        </DialogDescription>
                    </DialogHeader>
                    {selectedFeedback && (
                        <div className="space-y-6">
                            <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                    <h4 className="font-semibold text-slate-900">Status</h4>
                                    <Badge variant="outline" className={`
                                        ${selectedFeedback.status === 'new' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                                        ${selectedFeedback.status === 'in_progress' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : ''}
                                        ${selectedFeedback.status === 'resolved' ? 'bg-green-50 text-green-700 border-green-200' : ''}
                                    `}>
                                        {selectedFeedback.status.replace('_', ' ')}
                                    </Badge>
                                </div>
                                <div className="text-right space-y-1">
                                    <h4 className="font-semibold text-slate-900">Created</h4>
                                    <p className="text-sm text-slate-500">
                                        {new Date(selectedFeedback.created_at).toLocaleString()}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        ({formatDistanceToNow(new Date(selectedFeedback.created_at), { addSuffix: true })})
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h4 className="font-semibold text-slate-900">Message</h4>
                                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 text-slate-700 whitespace-pre-wrap">
                                    {selectedFeedback.message}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <h4 className="font-semibold text-slate-900">User Info</h4>
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <User className="w-4 h-4" />
                                        {selectedFeedback.user_name || 'Anonymous'}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <Mail className="w-4 h-4" />
                                        {selectedFeedback.user_email || 'No email provided'}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <h4 className="font-semibold text-slate-900">System Info</h4>
                                    <p className="text-sm text-slate-500">Type: {selectedFeedback.type}</p>
                                    <p className="text-sm text-slate-500">ID: {selectedFeedback.id.slice(0, 8)}...</p>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h4 className="font-semibold text-slate-900">Tags</h4>
                                <div className="flex flex-wrap gap-2">
                                    {(tags[selectedFeedback.id] || []).map(tag => (
                                        <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                                            {tag}
                                            <button onClick={() => removeTag(selectedFeedback.id, tag)} className="hover:text-red-500">
                                                <X className="w-3 h-3" />
                                            </button>
                                        </Badge>
                                    ))}
                                    <div className="flex items-center gap-2">
                                        <Input
                                            placeholder="Add tag..."
                                            className="h-6 w-24 text-xs"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    addTag(selectedFeedback.id, e.currentTarget.value);
                                                    e.currentTarget.value = '';
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-4 border-t">
                                {selectedFeedback.user_email && (
                                    <Button onClick={() => window.location.href = `mailto:${selectedFeedback.user_email}`}>
                                        <Reply className="w-4 h-4 mr-2" /> Reply via Email
                                    </Button>
                                )}
                                <Button variant="outline" onClick={() => setSelectedFeedback(null)}>
                                    Close
                                </Button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}

function FeedbackCard({ item, onUpdateStatus, onDelete, onView, tags }: {
    item: Feedback,
    onUpdateStatus: any,
    onDelete?: (id: string) => void,
    onView: () => void,
    tags: string[]
}) {
    const handleReply = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (item.user_email) {
            window.location.href = `mailto:${item.user_email}?subject=Re: Your Feedback on VitaBuilder&body=Hi there,%0D%0A%0D%0AThank you for your feedback: "${item.message}"%0D%0A%0D%0A...`;
        }
    };

    return (
        <Card className="bg-white shadow-sm hover:shadow-md transition-shadow border-l-4 border-l-transparent data-[status=new]:border-l-red-500 data-[status=in_progress]:border-l-yellow-500 data-[status=resolved]:border-l-green-500 cursor-pointer group" data-status={item.status} onClick={onView}>
            <CardContent className="p-4 space-y-3">
                <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Clock className="w-3 h-3" />
                        {formatDistanceToNow(new Date(item.created_at), { addSuffix: true })}
                    </div>
                    <Badge variant="outline" className={`
                        ${item.status === 'new' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                        ${item.status === 'in_progress' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : ''}
                        ${item.status === 'resolved' ? 'bg-green-50 text-green-700 border-green-200' : ''}
                    `}>
                        {item.status.replace('_', ' ')}
                    </Badge>
                </div>

                <p className="text-sm text-slate-900 font-medium line-clamp-3 group-hover:text-blue-600 transition-colors">
                    "{item.message}"
                </p>

                {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
                                {tag}
                            </span>
                        ))}
                        {tags.length > 3 && (
                            <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
                                +{tags.length - 3}
                            </span>
                        )}
                    </div>
                )}

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                        {item.user_email ? (
                            <>
                                <Mail className="w-3 h-3" />
                                <span className="truncate max-w-[120px]" title={item.user_email}>{item.user_email}</span>
                            </>
                        ) : (
                            <>
                                <User className="w-3 h-3" />
                                <span>Anonymous</span>
                            </>
                        )}
                    </div>
                    {item.user_email && (
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs hover:text-blue-600" onClick={handleReply}>
                            <Reply className="w-3 h-3 mr-1" /> Reply
                        </Button>
                    )}
                </div>

                <div className="flex gap-2 pt-2" onClick={e => e.stopPropagation()}>
                    {item.status !== 'new' && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 h-8 text-xs"
                            onClick={() => onUpdateStatus(item.id, 'new')}
                        >
                            Mark New
                        </Button>
                    )}
                    {item.status !== 'in_progress' && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 h-8 text-xs"
                            onClick={() => onUpdateStatus(item.id, 'in_progress')}
                        >
                            In Progress
                        </Button>
                    )}
                    {item.status !== 'resolved' && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 h-8 text-xs hover:bg-green-50 hover:text-green-700 hover:border-green-200"
                            onClick={() => onUpdateStatus(item.id, 'resolved')}
                        >
                            Resolve
                        </Button>
                    )}
                    {onDelete && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-slate-400 hover:text-red-600 hover:bg-red-50"
                            onClick={() => onDelete(item.id)}
                        >
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
