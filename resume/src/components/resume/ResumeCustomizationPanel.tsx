import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Palette, Type, Layout, Save, RotateCcw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useAuth } from '@/components/auth/AuthProvider';

interface ResumeCustomization {
    id?: string;
    resume_id: string;
    primary_color: string;
    secondary_color: string;
    accent_color: string;
    text_color: string;
    heading_font: string;
    body_font: string;
    font_size: string;
    section_order: string[];
    layout_style: string;
    spacing: string;
}

interface CustomizationPanelProps {
    resumeId?: string | null;
    onUpdate?: (customization: ResumeCustomization) => void;
}

const GOOGLE_FONTS = [
    'Inter',
    'Roboto',
    'Open Sans',
    'Lato',
    'Montserrat',
    'Poppins',
    'Raleway',
    'Ubuntu',
    'Playfair Display',
    'Merriweather',
    'Source Sans Pro',
    'Nunito',
    'PT Sans',
    'Crimson Text',
];

const PRESET_COLORS = {
    professional: {
        name: 'Professional Blue',
        primary: '#2563eb',
        secondary: '#1e40af',
        accent: '#3b82f6',
        text: '#1f2937',
    },
    modern: {
        name: 'Modern Purple',
        primary: '#7c3aed',
        secondary: '#5b21b6',
        accent: '#8b5cf6',
        text: '#1f2937',
    },
    elegant: {
        name: 'Elegant Black',
        primary: '#1f2937',
        secondary: '#111827',
        accent: '#4b5563',
        text: '#1f2937',
    },
    creative: {
        name: 'Creative Teal',
        primary: '#0d9488',
        secondary: '#0f766e',
        accent: '#14b8a6',
        text: '#1f2937',
    },
    warm: {
        name: 'Warm Orange',
        primary: '#ea580c',
        secondary: '#c2410c',
        accent: '#f97316',
        text: '#1f2937',
    },
};

export function ResumeCustomizationPanel({ resumeId, onUpdate }: CustomizationPanelProps) {
    const { user } = useAuth();
    const [customization, setCustomization] = useState<ResumeCustomization>({
        resume_id: resumeId || '',
        primary_color: '#2563eb',
        secondary_color: '#1e40af',
        accent_color: '#3b82f6',
        text_color: '#1f2937',
        heading_font: 'Inter',
        body_font: 'Inter',
        font_size: 'medium',
        section_order: ['personal', 'summary', 'experience', 'education', 'skills', 'certifications', 'projects'],
        layout_style: 'single-column',
        spacing: 'normal',
    });
    const [loading, setLoading] = useState(false); // Default to false if no resumeId
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (resumeId) {
            setLoading(true);
            loadCustomization();
        }
    }, [resumeId]);

    const loadCustomization = async () => {
        if (!resumeId) return;

        try {
            const { data, error } = await supabase
                .from('resume_customization')
                .select('*')
                .eq('resume_id', resumeId)
                .single();

            if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows

            if (data) {
                setCustomization({
                    ...data,
                    section_order: (Array.isArray(data.section_order) ? data.section_order : JSON.parse(data.section_order as string)) as string[],
                });
                // Also notify parent of loaded customization
                if (onUpdate) {
                    onUpdate({
                        ...data,
                        section_order: (Array.isArray(data.section_order) ? data.section_order : JSON.parse(data.section_order as string)) as string[],
                    });
                }
            }
        } catch (error) {
            console.error('Error loading customization:', error);
        } finally {
            setLoading(false);
        }
    };

    const saveCustomization = async () => {
        setSaving(true);
        try {
            // If no resumeId, just update local state and notify parent
            if (!resumeId) {
                if (onUpdate) {
                    onUpdate(customization);
                }
                toast.success('Preview updated (save resume to persist changes)');
                setSaving(false);
                return;
            }

            const { data, error } = await supabase
                .from('resume_customization')
                .upsert({
                    ...customization,
                    resume_id: resumeId,
                    updated_at: new Date().toISOString(),
                })
                .select()
                .single();

            if (error) throw error;

            toast.success('Customization saved successfully');
            if (onUpdate && data) {
                onUpdate({
                    ...data,
                    section_order: (Array.isArray(data.section_order) ? data.section_order : []) as string[]
                });
            }
        } catch (error) {
            console.error('Error saving customization:', error);
            toast.error('Failed to save customization');
        } finally {
            setSaving(false);
        }
    };

    const applyPreset = (presetKey: keyof typeof PRESET_COLORS) => {
        const preset = PRESET_COLORS[presetKey];
        setCustomization(prev => ({
            ...prev,
            primary_color: preset.primary,
            secondary_color: preset.secondary,
            accent_color: preset.accent,
            text_color: preset.text,
        }));
    };

    const resetToDefaults = () => {
        const defaultCustomization = {
            resume_id: resumeId || '',
            primary_color: '#2563eb',
            secondary_color: '#1e40af',
            accent_color: '#3b82f6',
            text_color: '#1f2937',
            heading_font: 'Inter',
            body_font: 'Inter',
            font_size: 'medium',
            section_order: ['personal', 'summary', 'experience', 'education', 'skills', 'certifications', 'projects'],
            layout_style: 'single-column',
            spacing: 'normal',
        };

        setCustomization(defaultCustomization);

        // Notify parent component of the reset
        if (onUpdate) {
            onUpdate(defaultCustomization);
        }

        toast.success('Customization reset to defaults');
    };

    const updateField = (field: keyof ResumeCustomization, value: any) => {
        setCustomization(prev => ({ ...prev, [field]: value }));
    };

    if (loading) {
        return (
            <Card>
                <CardContent className="py-8">
                    <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="shadow-lg border-slate-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5 text-blue-600" />
                    Resume Customization
                </CardTitle>
                <CardDescription>Customize colors, fonts, and layout to match your personal brand</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Color Presets */}
                <div className="space-y-3">
                    <Label className="text-sm font-semibold text-slate-700">Color Presets</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {Object.entries(PRESET_COLORS).map(([key, preset]) => (
                            <button
                                key={key}
                                onClick={() => applyPreset(key as keyof typeof PRESET_COLORS)}
                                className="flex items-center gap-2 p-3 border-2 border-slate-200 rounded-lg hover:border-blue-400 transition-colors"
                            >
                                <div className="flex gap-1">
                                    <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.primary }} />
                                    <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.secondary }} />
                                    <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.accent }} />
                                </div>
                                <span className="text-sm font-medium text-slate-700">{preset.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Custom Colors */}
                <div className="space-y-4">
                    <Label className="text-sm font-semibold text-slate-700">Custom Colors</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="primary_color" className="text-xs text-slate-600">Primary</Label>
                            <div className="flex gap-2">
                                <input
                                    type="color"
                                    id="primary_color"
                                    value={customization.primary_color}
                                    onChange={(e) => updateField('primary_color', e.target.value)}
                                    className="w-12 h-10 rounded border border-slate-200 cursor-pointer"
                                />
                                <input
                                    type="text"
                                    value={customization.primary_color}
                                    onChange={(e) => updateField('primary_color', e.target.value)}
                                    className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="secondary_color" className="text-xs text-slate-600">Secondary</Label>
                            <div className="flex gap-2">
                                <input
                                    type="color"
                                    id="secondary_color"
                                    value={customization.secondary_color}
                                    onChange={(e) => updateField('secondary_color', e.target.value)}
                                    className="w-12 h-10 rounded border border-slate-200 cursor-pointer"
                                />
                                <input
                                    type="text"
                                    value={customization.secondary_color}
                                    onChange={(e) => updateField('secondary_color', e.target.value)}
                                    className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="accent_color" className="text-xs text-slate-600">Accent</Label>
                            <div className="flex gap-2">
                                <input
                                    type="color"
                                    id="accent_color"
                                    value={customization.accent_color}
                                    onChange={(e) => updateField('accent_color', e.target.value)}
                                    className="w-12 h-10 rounded border border-slate-200 cursor-pointer"
                                />
                                <input
                                    type="text"
                                    value={customization.accent_color}
                                    onChange={(e) => updateField('accent_color', e.target.value)}
                                    className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="text_color" className="text-xs text-slate-600">Text</Label>
                            <div className="flex gap-2">
                                <input
                                    type="color"
                                    id="text_color"
                                    value={customization.text_color}
                                    onChange={(e) => updateField('text_color', e.target.value)}
                                    className="w-12 h-10 rounded border border-slate-200 cursor-pointer"
                                />
                                <input
                                    type="text"
                                    value={customization.text_color}
                                    onChange={(e) => updateField('text_color', e.target.value)}
                                    className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Fonts */}
                <div className="space-y-4">
                    <Label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                        <Type className="w-4 h-4" />
                        Typography
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="heading_font" className="text-xs text-slate-600">Heading Font</Label>
                            <Select value={customization.heading_font} onValueChange={(value) => updateField('heading_font', value)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {GOOGLE_FONTS.map(font => (
                                        <SelectItem key={font} value={font} style={{ fontFamily: font }}>
                                            {font}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="body_font" className="text-xs text-slate-600">Body Font</Label>
                            <Select value={customization.body_font} onValueChange={(value) => updateField('body_font', value)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {GOOGLE_FONTS.map(font => (
                                        <SelectItem key={font} value={font} style={{ fontFamily: font }}>
                                            {font}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="font_size" className="text-xs text-slate-600">Font Size</Label>
                            <Select value={customization.font_size} onValueChange={(value) => updateField('font_size', value)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="small">Small</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="large">Large</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>



                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200">
                    <Button
                        onClick={saveCustomization}
                        disabled={saving}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        <Save className="w-4 h-4 mr-2" />
                        {saving ? 'Saving...' : 'Save Customization'}
                    </Button>
                    <Button
                        onClick={resetToDefaults}
                        variant="outline"
                        className="border-slate-200"
                    >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset
                    </Button>
                </div>


            </CardContent>
        </Card>
    );
}
