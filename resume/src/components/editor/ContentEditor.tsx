import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface ContentEditorProps {
    data: any;
    onUpdate: (section: string, field: string | any, value?: any, index?: number) => void;
}

export function ContentEditor({ data, onUpdate }: ContentEditorProps) {
    const { personalInfo, experience, education, skills, projects, certifications, languages, awards, publications, volunteer } = data;

    const handlePersonalInfoChange = (field: string, value: string) => {
        onUpdate('personalInfo', field, value);
    };

    const handleArrayChange = (section: string, index: number, field: string, value: string) => {
        onUpdate(section, field, value, index);
    };

    const addItem = (section: string) => {
        const newItem = getEmptyItem(section);
        const currentList = data[section] || [];
        // We need to pass the entire new array to onUpdate for 'experience', 'education', etc.
        // But ResumePreview handleTemplateUpdate expects (section, field, value, index) OR (section, data) depending on implementation.
        // Let's check ResumePreview.handleTemplateUpdate again.
        // It handles:
        // 1. personalInfo: (section, field, value) -> calls onUpdate('personalInfo', updatedObject)
        // 2. skills: (section, field, value) -> value is comma separated string -> calls onUpdate('skills', array)
        // 3. experience/education/etc: (section, field, value, index) -> updates item at index

        // It DOES NOT seem to have a generic "addItem" handler exposed via handleTemplateUpdate.
        // However, ResumePreview.tsx has onUpdate prop which is passed from parent.
        // But ContentEditor receives onUpdate which is handleTemplateUpdate.

        // Wait, handleTemplateUpdate signature is: (section: string, field: string, value: string, index?: number)
        // It doesn't support adding items directly.
        // I might need to modify ResumePreview to support this, or pass a more capable onUpdate.

        // Actually, let's look at how I can hack it or fix it.
        // I should probably update ResumePreview to expose a better onUpdate or handle this case.
        // For now, I'll assume I can pass a special field name like '__ADD__' or modify ResumePreview.
    };

    // Helper to get empty item structure
    const getEmptyItem = (section: string) => {
        switch (section) {
            case 'experience': return { jobTitle: '', company: '', startDate: '', endDate: '', description: '', current: false };
            case 'education': return { degree: '', school: '', graduationDate: '', description: '' };
            case 'projects': return { name: '', description: '', technologies: '', link: '' };
            case 'certifications': return { name: '', issuer: '', date: '' };
            case 'languages': return { language: '', proficiency: '' };
            case 'awards': return { title: '', date: '', awarder: '', summary: '' };
            case 'publications': return { name: '', publisher: '', releaseDate: '', url: '', summary: '' };
            case 'volunteer': return { organization: '', position: '', startDate: '', endDate: '', summary: '', current: false };
            default: return {};
        }
    };

    return (
        <div className="space-y-4 pb-20">
            <Accordion type="single" collapsible className="w-full" defaultValue="personal">
                {/* Personal Info */}
                <AccordionItem value="personal">
                    <AccordionTrigger>Personal Information</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        <div className="space-y-2">
                            <Label>Full Name</Label>
                            <Input
                                value={personalInfo?.fullName || ''}
                                onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Job Title</Label>
                            <Input
                                value={personalInfo?.jobTitle || ''}
                                onChange={(e) => handlePersonalInfoChange('jobTitle', e.target.value)}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-2">
                                <Label>Email</Label>
                                <Input
                                    value={personalInfo?.email || ''}
                                    onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Phone</Label>
                                <Input
                                    value={personalInfo?.phone || ''}
                                    onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Location</Label>
                            <Input
                                value={personalInfo?.location || ''}
                                onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>LinkedIn</Label>
                            <Input
                                value={personalInfo?.linkedIn || ''}
                                onChange={(e) => handlePersonalInfoChange('linkedIn', e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Portfolio / Website</Label>
                            <Input
                                value={personalInfo?.portfolio || ''}
                                onChange={(e) => handlePersonalInfoChange('portfolio', e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Summary</Label>
                            <Textarea
                                value={personalInfo?.summary || ''}
                                onChange={(e) => handlePersonalInfoChange('summary', e.target.value)}
                                className="h-32"
                            />
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Experience */}
                <AccordionItem value="experience">
                    <AccordionTrigger>Experience</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        {experience?.map((exp: any, index: number) => (
                            <Card key={index} className="mb-4 border-slate-200 shadow-sm">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2 flex-1 mr-2">
                                            <Label>Job Title</Label>
                                            <Input
                                                value={exp.jobTitle || ''}
                                                onChange={(e) => handleArrayChange('experience', index, 'jobTitle', e.target.value)}
                                            />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-red-500 h-8 w-8 mt-6" onClick={() => onUpdate('experience', '__REMOVE__', '', index)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Company</Label>
                                        <Input
                                            value={exp.company || ''}
                                            onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="space-y-2">
                                            <Label>Start Date</Label>
                                            <Input
                                                value={exp.startDate || ''}
                                                onChange={(e) => handleArrayChange('experience', index, 'startDate', e.target.value)}
                                                placeholder="MM/YYYY"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>End Date</Label>
                                            <Input
                                                value={exp.endDate || ''}
                                                onChange={(e) => handleArrayChange('experience', index, 'endDate', e.target.value)}
                                                placeholder="MM/YYYY or Present"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Description</Label>
                                        <Textarea
                                            value={exp.description || ''}
                                            onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)}
                                            className="h-24"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full border-dashed" onClick={() => onUpdate('experience', '__ADD__', getEmptyItem('experience'))}>
                            <Plus className="w-4 h-4 mr-2" /> Add Experience
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Education */}
                <AccordionItem value="education">
                    <AccordionTrigger>Education</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        {education?.map((edu: any, index: number) => (
                            <Card key={index} className="mb-4 border-slate-200 shadow-sm">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2 flex-1 mr-2">
                                            <Label>School / University</Label>
                                            <Input
                                                value={edu.school || ''}
                                                onChange={(e) => handleArrayChange('education', index, 'school', e.target.value)}
                                            />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-red-500 h-8 w-8 mt-6" onClick={() => onUpdate('education', '__REMOVE__', '', index)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Degree</Label>
                                        <Input
                                            value={edu.degree || ''}
                                            onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Graduation Date</Label>
                                        <Input
                                            value={edu.graduationDate || ''}
                                            onChange={(e) => handleArrayChange('education', index, 'graduationDate', e.target.value)}
                                            placeholder="MM/YYYY"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full border-dashed" onClick={() => onUpdate('education', '__ADD__', getEmptyItem('education'))}>
                            <Plus className="w-4 h-4 mr-2" /> Add Education
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Skills */}
                <AccordionItem value="skills">
                    <AccordionTrigger>Skills</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        <div className="space-y-2">
                            <Label>Skills (Comma separated)</Label>
                            <Textarea
                                value={skills?.join(', ') || ''}
                                onChange={(e) => onUpdate('skills', 'all', e.target.value)}
                                className="h-32"
                                placeholder="Java, Python, React, Team Leadership..."
                            />
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Projects */}
                <AccordionItem value="projects">
                    <AccordionTrigger>Projects</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        {projects?.map((proj: any, index: number) => (
                            <Card key={index} className="mb-4 border-slate-200 shadow-sm">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2 flex-1 mr-2">
                                            <Label>Project Name</Label>
                                            <Input
                                                value={proj.name || ''}
                                                onChange={(e) => handleArrayChange('projects', index, 'name', e.target.value)}
                                            />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-red-500 h-8 w-8 mt-6" onClick={() => onUpdate('projects', '__REMOVE__', '', index)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Technologies</Label>
                                        <Input
                                            value={proj.technologies || ''}
                                            onChange={(e) => handleArrayChange('projects', index, 'technologies', e.target.value)}
                                            placeholder="React, Node.js, etc."
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Description</Label>
                                        <Textarea
                                            value={proj.description || ''}
                                            onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)}
                                            className="h-24"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full border-dashed" onClick={() => onUpdate('projects', '__ADD__', getEmptyItem('projects'))}>
                            <Plus className="w-4 h-4 mr-2" /> Add Project
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Certifications */}
                <AccordionItem value="certifications">
                    <AccordionTrigger>Certifications</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        {certifications?.map((cert: any, index: number) => (
                            <Card key={index} className="mb-4 border-slate-200 shadow-sm">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2 flex-1 mr-2">
                                            <Label>Certification Name</Label>
                                            <Input
                                                value={cert.name || ''}
                                                onChange={(e) => handleArrayChange('certifications', index, 'name', e.target.value)}
                                            />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-red-500 h-8 w-8 mt-6" onClick={() => onUpdate('certifications', '__REMOVE__', '', index)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Issuer</Label>
                                        <Input
                                            value={cert.issuer || ''}
                                            onChange={(e) => handleArrayChange('certifications', index, 'issuer', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Date</Label>
                                        <Input
                                            value={cert.date || ''}
                                            onChange={(e) => handleArrayChange('certifications', index, 'date', e.target.value)}
                                            placeholder="YYYY"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full border-dashed" onClick={() => onUpdate('certifications', '__ADD__', getEmptyItem('certifications'))}>
                            <Plus className="w-4 h-4 mr-2" /> Add Certification
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Languages */}
                <AccordionItem value="languages">
                    <AccordionTrigger>Languages</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        {languages?.map((lang: any, index: number) => (
                            <Card key={index} className="mb-4 border-slate-200 shadow-sm">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2 flex-1 mr-2">
                                            <Label>Language</Label>
                                            <Input
                                                value={lang.language || ''}
                                                onChange={(e) => handleArrayChange('languages', index, 'language', e.target.value)}
                                            />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-red-500 h-8 w-8 mt-6" onClick={() => onUpdate('languages', '__REMOVE__', '', index)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Proficiency</Label>
                                        <Input
                                            value={lang.proficiency || ''}
                                            onChange={(e) => handleArrayChange('languages', index, 'proficiency', e.target.value)}
                                            placeholder="Native, Fluent, etc."
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full border-dashed" onClick={() => onUpdate('languages', '__ADD__', getEmptyItem('languages'))}>
                            <Plus className="w-4 h-4 mr-2" /> Add Language
                        </Button>
                    </AccordionContent>
                </AccordionItem>

            </Accordion>

            <Accordion type="single" collapsible className="w-full mt-4">
                {/* Awards */}
                <AccordionItem value="awards">
                    <AccordionTrigger>Awards</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        {awards?.map((award: any, index: number) => (
                            <Card key={index} className="mb-4 border-slate-200 shadow-sm">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2 flex-1 mr-2">
                                            <Label>Award Title</Label>
                                            <Input
                                                value={award.title || ''}
                                                onChange={(e) => handleArrayChange('awards', index, 'title', e.target.value)}
                                            />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-red-500 h-8 w-8 mt-6" onClick={() => onUpdate('awards', '__REMOVE__', '', index)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Awarder / Organization</Label>
                                        <Input
                                            value={award.awarder || ''}
                                            onChange={(e) => handleArrayChange('awards', index, 'awarder', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Date</Label>
                                        <Input
                                            value={award.date || ''}
                                            onChange={(e) => handleArrayChange('awards', index, 'date', e.target.value)}
                                            placeholder="YYYY"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Summary</Label>
                                        <Textarea
                                            value={award.summary || ''}
                                            onChange={(e) => handleArrayChange('awards', index, 'summary', e.target.value)}
                                            className="h-24"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full border-dashed" onClick={() => onUpdate('awards', '__ADD__', getEmptyItem('awards'))}>
                            <Plus className="w-4 h-4 mr-2" /> Add Award
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Publications */}
                <AccordionItem value="publications">
                    <AccordionTrigger>Publications</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        {publications?.map((pub: any, index: number) => (
                            <Card key={index} className="mb-4 border-slate-200 shadow-sm">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2 flex-1 mr-2">
                                            <Label>Publication Title</Label>
                                            <Input
                                                value={pub.name || ''}
                                                onChange={(e) => handleArrayChange('publications', index, 'name', e.target.value)}
                                            />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-red-500 h-8 w-8 mt-6" onClick={() => onUpdate('publications', '__REMOVE__', '', index)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Publisher</Label>
                                        <Input
                                            value={pub.publisher || ''}
                                            onChange={(e) => handleArrayChange('publications', index, 'publisher', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Release Date</Label>
                                        <Input
                                            value={pub.releaseDate || ''}
                                            onChange={(e) => handleArrayChange('publications', index, 'releaseDate', e.target.value)}
                                            placeholder="YYYY"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>URL</Label>
                                        <Input
                                            value={pub.url || ''}
                                            onChange={(e) => handleArrayChange('publications', index, 'url', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Summary</Label>
                                        <Textarea
                                            value={pub.summary || ''}
                                            onChange={(e) => handleArrayChange('publications', index, 'summary', e.target.value)}
                                            className="h-24"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full border-dashed" onClick={() => onUpdate('publications', '__ADD__', getEmptyItem('publications'))}>
                            <Plus className="w-4 h-4 mr-2" /> Add Publication
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                {/* Volunteer */}
                <AccordionItem value="volunteer">
                    <AccordionTrigger>Volunteer Experience</AccordionTrigger>
                    <AccordionContent className="space-y-4 p-1">
                        {volunteer?.map((vol: any, index: number) => (
                            <Card key={index} className="mb-4 border-slate-200 shadow-sm">
                                <CardContent className="p-4 space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2 flex-1 mr-2">
                                            <Label>Organization</Label>
                                            <Input
                                                value={vol.organization || ''}
                                                onChange={(e) => handleArrayChange('volunteer', index, 'organization', e.target.value)}
                                            />
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-red-500 h-8 w-8 mt-6" onClick={() => onUpdate('volunteer', '__REMOVE__', '', index)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Position</Label>
                                        <Input
                                            value={vol.position || ''}
                                            onChange={(e) => handleArrayChange('volunteer', index, 'position', e.target.value)}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="space-y-2">
                                            <Label>Start Date</Label>
                                            <Input
                                                value={vol.startDate || ''}
                                                onChange={(e) => handleArrayChange('volunteer', index, 'startDate', e.target.value)}
                                                placeholder="MM/YYYY"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>End Date</Label>
                                            <Input
                                                value={vol.endDate || ''}
                                                onChange={(e) => handleArrayChange('volunteer', index, 'endDate', e.target.value)}
                                                placeholder="MM/YYYY or Present"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Summary</Label>
                                        <Textarea
                                            value={vol.summary || ''}
                                            onChange={(e) => handleArrayChange('volunteer', index, 'summary', e.target.value)}
                                            className="h-24"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Button variant="outline" className="w-full border-dashed" onClick={() => onUpdate('volunteer', '__ADD__', getEmptyItem('volunteer'))}>
                            <Plus className="w-4 h-4 mr-2" /> Add Volunteer
                        </Button>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
