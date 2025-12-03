import React from 'react';
import { Bold, Italic, Underline, Type, Palette, AlignLeft, AlignCenter, AlignRight, Undo, Redo, RemoveFormatting } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useEditor } from './EditorContext';
import { Label } from '@/components/ui/label';

const FONT_FAMILIES = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
    'Raleway', 'Ubuntu', 'Playfair Display', 'Merriweather', 'Arial', 'Times New Roman'
];

const FONT_SIZES = [
    { label: 'Small', value: '2' }, // HTML font size 1-7
    { label: 'Normal', value: '3' },
    { label: 'Large', value: '4' },
    { label: 'Extra Large', value: '5' },
    { label: 'Huge', value: '6' },
];

export const TextFormattingToolbar = () => {
    const { activeElement, executeCommand } = useEditor();



    return (
        <div className="space-y-3 p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
                <Label className="text-xs font-semibold text-slate-500">Text Formatting</Label>
                <span className="text-[10px] text-slate-400">Selected</span>
            </div>

            <div className="flex flex-wrap gap-1">
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => executeCommand('bold')}
                    onMouseDown={(e) => e.preventDefault()}
                    title="Bold"
                >
                    <Bold className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => executeCommand('italic')}
                    onMouseDown={(e) => e.preventDefault()}
                    title="Italic"
                >
                    <Italic className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => executeCommand('underline')}
                    onMouseDown={(e) => e.preventDefault()}
                    title="Underline"
                >
                    <Underline className="h-4 w-4" />
                </Button>

                <div className="w-px h-6 bg-slate-200 mx-1" />

                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => executeCommand('undo')}
                    onMouseDown={(e) => e.preventDefault()}
                    title="Undo"
                >
                    <Undo className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => executeCommand('redo')}
                    onMouseDown={(e) => e.preventDefault()}
                    title="Redo"
                >
                    <Redo className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => executeCommand('removeFormat')}
                    onMouseDown={(e) => e.preventDefault()}
                    title="Remove Formatting"
                >
                    <RemoveFormatting className="h-4 w-4" />
                </Button>

                <div className="w-px h-6 bg-slate-200 mx-1" />

                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" title="Text Color">
                            <Palette className="h-4 w-4" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-40 p-2">
                        <div className="grid grid-cols-5 gap-1">
                            {['#000000', '#444444', '#888888', '#ffffff', '#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981', '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef', '#f43f5e'].map(color => (
                                <button
                                    key={color}
                                    className="w-6 h-6 rounded-full border border-slate-200"
                                    style={{ backgroundColor: color }}
                                    onClick={() => executeCommand('foreColor', color)}
                                />
                            ))}
                        </div>
                    </PopoverContent>
                </Popover>
            </div>

            <div className="grid grid-cols-2 gap-2">
                <Select onValueChange={(val) => executeCommand('fontName', val)}>
                    <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Font" />
                    </SelectTrigger>
                    <SelectContent>
                        {FONT_FAMILIES.map(font => (
                            <SelectItem key={font} value={font} style={{ fontFamily: font }}>{font}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select onValueChange={(val) => executeCommand('fontSize', val)}>
                    <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Size" />
                    </SelectTrigger>
                    <SelectContent>
                        {FONT_SIZES.map(size => (
                            <SelectItem key={size.value} value={size.value}>{size.label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
};
