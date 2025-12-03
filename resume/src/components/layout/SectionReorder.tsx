import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { GripVertical, Eye, EyeOff } from 'lucide-react';

interface Section {
    id: string;
    name: string;
    enabled: boolean;
}

interface SectionReorderProps {
    sections: Section[];
    onReorder: (sections: Section[]) => void;
    onToggle: (sectionId: string) => void;
}

const SectionReorder = ({ sections, onReorder, onToggle }: SectionReorderProps) => {
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
    const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

    const handleDragStart = (index: number) => {
        setDraggedIndex(index);
    };

    const handleDragOver = (e: React.DragEvent, index: number) => {
        e.preventDefault();
        setDragOverIndex(index);
    };

    const handleDrop = (e: React.DragEvent, dropIndex: number) => {
        e.preventDefault();

        if (draggedIndex === null) return;

        const newSections = [...sections];
        const draggedSection = newSections[draggedIndex];

        // Remove from old position
        newSections.splice(draggedIndex, 1);

        // Insert at new position
        newSections.splice(dropIndex, 0, draggedSection);

        onReorder(newSections);
        setDraggedIndex(null);
        setDragOverIndex(null);
    };

    const handleDragEnd = () => {
        setDraggedIndex(null);
        setDragOverIndex(null);
    };

    return (
        <div className="space-y-2">
            {sections.map((section, index) => (
                <div
                    key={section.id}
                    draggable
                    onDragStart={() => handleDragStart(index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDrop={(e) => handleDrop(e, index)}
                    onDragEnd={handleDragEnd}
                    className={`
            flex items-center justify-between p-3 rounded-lg border-2 transition-all cursor-move
            ${draggedIndex === index ? 'opacity-50 border-blue-400 bg-blue-50' : 'border-slate-200 bg-white'}
            ${dragOverIndex === index && draggedIndex !== index ? 'border-blue-300 bg-blue-50/50' : ''}
            hover:border-slate-300 hover:shadow-sm
          `}
                >
                    <div className="flex items-center space-x-3 flex-1">
                        <GripVertical className="w-5 h-5 text-slate-400 cursor-grab active:cursor-grabbing" />
                        <div className="flex-1">
                            <p className={`font-medium ${section.enabled ? 'text-slate-900' : 'text-slate-400'}`}>
                                {section.name}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                                {section.enabled ? 'Visible in resume' : 'Hidden from resume'}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        {section.enabled ? (
                            <Eye className="w-4 h-4 text-green-600" />
                        ) : (
                            <EyeOff className="w-4 h-4 text-slate-400" />
                        )}
                        <Switch
                            checked={section.enabled}
                            onCheckedChange={() => onToggle(section.id)}
                            className="data-[state=checked]:bg-green-600"
                        />
                    </div>
                </div>
            ))}

            <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-600">
                    <strong>💡 Tip:</strong> Drag sections to reorder them. Use the toggle to show/hide sections.
                </p>
            </div>
        </div>
    );
};

export default SectionReorder;
