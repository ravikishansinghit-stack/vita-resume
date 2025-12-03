import { useState } from 'react';
import { JobApplication } from '@/pages/JobTracker';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MoreHorizontal, Plus, Calendar, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

interface JobKanbanBoardProps {
    applications: JobApplication[];
    onStatusChange: (id: string, newStatus: JobApplication['status']) => void;
    onEdit: (application: JobApplication) => void;
    onDelete: (id: string) => void;
}

const COLUMNS: { id: JobApplication['status']; title: string; color: string }[] = [
    { id: 'wishlist', title: 'Wishlist', color: 'bg-purple-100 text-purple-800' },
    { id: 'applied', title: 'Applied', color: 'bg-blue-100 text-blue-800' },
    { id: 'interviewing', title: 'Interviewing', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'offer', title: 'Offer', color: 'bg-green-100 text-green-800' },
    { id: 'rejected', title: 'Rejected', color: 'bg-red-100 text-red-800' },
];

export function JobKanbanBoard({ applications, onStatusChange, onEdit, onDelete }: JobKanbanBoardProps) {
    const [draggedId, setDraggedId] = useState<string | null>(null);

    const handleDragStart = (e: React.DragEvent, id: string) => {
        e.dataTransfer.setData('text/plain', id);
        setDraggedId(id);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent, status: JobApplication['status']) => {
        e.preventDefault();
        const id = e.dataTransfer.getData('text/plain');
        if (id) {
            onStatusChange(id, status);
        }
        setDraggedId(null);
    };

    return (
        <div className="flex h-[calc(100vh-250px)] gap-4 overflow-x-auto pb-4">
            {COLUMNS.map((column) => {
                const columnApps = applications.filter((app) => app.status === column.id);

                return (
                    <div
                        key={column.id}
                        className="flex-shrink-0 w-80 flex flex-col bg-slate-50/50 rounded-xl border border-slate-200"
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, column.id)}
                    >
                        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white/50 rounded-t-xl backdrop-blur-sm sticky top-0 z-10">
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary" className={`${column.color} border-0`}>
                                    {columnApps.length}
                                </Badge>
                                <h3 className="font-semibold text-slate-700">{column.title}</h3>
                            </div>
                        </div>

                        <ScrollArea className="flex-1 p-3">
                            <div className="space-y-3">
                                {columnApps.map((app) => (
                                    <motion.div
                                        layoutId={app.id}
                                        key={app.id}
                                        draggable
                                        onDragStart={(e) => handleDragStart(e as any, app.id)}
                                        className={`group relative bg-white rounded-lg border border-slate-200 shadow-sm p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-all ${draggedId === app.id ? 'opacity-50' : ''
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h4 className="font-semibold text-slate-900 line-clamp-1" title={app.job_title}>
                                                    {app.job_title}
                                                </h4>
                                                <p className="text-sm text-slate-500 font-medium">{app.company_name}</p>
                                            </div>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 text-slate-400 hover:text-slate-600">
                                                        <MoreHorizontal className="w-4 h-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => onEdit(app)}>Edit</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => onDelete(app.id)} className="text-red-600">
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>

                                        <div className="space-y-2 text-xs text-slate-500">
                                            {app.location && (
                                                <div className="flex items-center gap-1.5">
                                                    <span className="truncate">{app.location}</span>
                                                </div>
                                            )}

                                            <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                                                {app.application_date && (
                                                    <div className="flex items-center gap-1" title="Applied Date">
                                                        <Calendar className="w-3 h-3" />
                                                        {format(new Date(app.application_date), 'MMM d')}
                                                    </div>
                                                )}
                                                {app.salary_range && (
                                                    <div className="flex items-center gap-1 text-green-600 font-medium">
                                                        <DollarSign className="w-3 h-3" />
                                                        {app.salary_range.replace(/[^0-9kK-]/g, '')}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}

                                {columnApps.length === 0 && (
                                    <div className="h-24 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center text-slate-400 text-sm">
                                        Drop here
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </div>
                );
            })}
        </div>
    );
}
