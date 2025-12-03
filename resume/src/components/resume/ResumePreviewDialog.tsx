import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, AlertCircle, Edit2, Trash2 } from "lucide-react";
import { ParsedResume } from "@/utils/resumeParser";

interface ResumePreviewDialogProps {
    isOpen: boolean;
    onClose: () => void;
    parsedData: ParsedResume | null;
    onConfirm: (data: ParsedResume) => void;
}

export function ResumePreviewDialog({ isOpen, onClose, parsedData, onConfirm }: ResumePreviewDialogProps) {
    const [editedData, setEditedData] = useState<ParsedResume | null>(parsedData);

    useEffect(() => {
        if (parsedData) {
            setEditedData(parsedData);
        }
    }, [parsedData]);

    if (!parsedData || !editedData) return null;

    const handleConfirm = () => {
        onConfirm(editedData);
        onClose();
    };

    const updatePersonalInfo = (field: string, value: string) => {
        setEditedData({
            ...editedData,
            personalInfo: { ...editedData.personalInfo, [field]: value }
        });
    };

    const updateExperience = (index: number, field: string, value: any) => {
        const newExp = [...editedData.experience];
        newExp[index] = { ...newExp[index], [field]: value };
        setEditedData({ ...editedData, experience: newExp });
    };

    const updateEducation = (index: number, field: string, value: string) => {
        const newEdu = [...editedData.education];
        newEdu[index] = { ...newEdu[index], [field]: value };
        setEditedData({ ...editedData, education: newEdu });
    };

    const updateProject = (index: number, field: string, value: string) => {
        const newProj = [...editedData.projects];
        newProj[index] = { ...newProj[index], [field]: value };
        setEditedData({ ...editedData, projects: newProj });
    };

    const removeExperience = (index: number) => {
        const newExp = editedData.experience.filter((_, i) => i !== index);
        setEditedData({ ...editedData, experience: newExp });
    };

    const removeEducation = (index: number) => {
        const newEdu = editedData.education.filter((_, i) => i !== index);
        setEditedData({ ...editedData, education: newEdu });
    };

    const removeProject = (index: number) => {
        const newProj = editedData.projects.filter((_, i) => i !== index);
        setEditedData({ ...editedData, projects: newProj });
    };

    const getCompletionStatus = () => {
        const checks = {
            name: !!editedData.personalInfo.fullName,
            email: !!editedData.personalInfo.email,
            phone: !!editedData.personalInfo.phone,
            experience: editedData.experience.length > 0,
            education: editedData.education.length > 0,
            skills: editedData.skills.length > 0,
            projects: editedData.projects.length > 0
        };

        const completed = Object.values(checks).filter(Boolean).length;
        const total = Object.values(checks).length;

        return { checks, completed, total, percentage: Math.round((completed / total) * 100) };
    };

    const status = getCompletionStatus();

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Edit2 className="w-5 h-5" />
                        Review & Edit Parsed Resume
                    </DialogTitle>
                    <DialogDescription>
                        Review the extracted information and make any necessary corrections before importing.
                    </DialogDescription>
                </DialogHeader>

                {/* Completion Status */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-blue-900">
                            Extraction Completeness: {status.percentage}%
                        </span>
                        <span className="text-xs text-blue-700">
                            {status.completed} of {status.total} sections
                        </span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-2">
                        <div
                            className="bg-blue-600 h-2 rounded-full transition-all"
                            style={{ width: `${status.percentage}%` }}
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-3 text-xs">
                        {Object.entries(status.checks).map(([key, value]) => (
                            <div key={key} className="flex items-center gap-1">
                                {value ? (
                                    <CheckCircle2 className="w-3 h-3 text-green-600" />
                                ) : (
                                    <AlertCircle className="w-3 h-3 text-yellow-600" />
                                )}
                                <span className={value ? "text-green-700" : "text-yellow-700"}>
                                    {key.charAt(0).toUpperCase() + key.slice(1)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <Tabs defaultValue="personal" className="w-full">
                    <TabsList className="grid w-full grid-cols-5">
                        <TabsTrigger value="personal">Personal</TabsTrigger>
                        <TabsTrigger value="experience">
                            Exp ({editedData.experience.length})
                        </TabsTrigger>
                        <TabsTrigger value="education">
                            Edu ({editedData.education.length})
                        </TabsTrigger>
                        <TabsTrigger value="projects">
                            Proj ({editedData.projects.length})
                        </TabsTrigger>
                        <TabsTrigger value="skills">
                            Skills ({editedData.skills.length})
                        </TabsTrigger>
                    </TabsList>

                    {/* Personal Info Tab */}
                    <TabsContent value="personal" className="space-y-4 mt-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>Full Name *</Label>
                                <Input
                                    value={editedData.personalInfo.fullName}
                                    onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                                    placeholder="John Doe"
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Email *</Label>
                                <Input
                                    type="email"
                                    value={editedData.personalInfo.email}
                                    onChange={(e) => updatePersonalInfo('email', e.target.value)}
                                    placeholder="john@example.com"
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Phone *</Label>
                                <Input
                                    value={editedData.personalInfo.phone}
                                    onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                                    placeholder="+1 234 567 8900"
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Location</Label>
                                <Input
                                    value={editedData.personalInfo.location}
                                    onChange={(e) => updatePersonalInfo('location', e.target.value)}
                                    placeholder="New York, NY"
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>LinkedIn</Label>
                                <Input
                                    value={editedData.personalInfo.linkedIn}
                                    onChange={(e) => updatePersonalInfo('linkedIn', e.target.value)}
                                    placeholder="linkedin.com/in/johndoe"
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label>Portfolio/Website</Label>
                                <Input
                                    value={editedData.personalInfo.portfolio}
                                    onChange={(e) => updatePersonalInfo('portfolio', e.target.value)}
                                    placeholder="johndoe.com"
                                    className="mt-1"
                                />
                            </div>
                        </div>
                        <div>
                            <Label>Professional Summary</Label>
                            <Textarea
                                value={editedData.personalInfo.summary}
                                onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                                placeholder="Brief professional summary..."
                                rows={4}
                                className="mt-1"
                            />
                        </div>
                    </TabsContent>

                    {/* Experience Tab */}
                    <TabsContent value="experience" className="space-y-4 mt-4">
                        {editedData.experience.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p>No experience entries found. You can add them manually in the builder.</p>
                            </div>
                        ) : (
                            editedData.experience.map((exp, index) => (
                                <div key={index} className="border rounded-lg p-4 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-medium">Experience #{index + 1}</h4>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => removeExperience(index)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <Label className="text-xs">Job Title</Label>
                                            <Input
                                                value={exp.jobTitle}
                                                onChange={(e) => updateExperience(index, 'jobTitle', e.target.value)}
                                                placeholder="Software Engineer"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">Company</Label>
                                            <Input
                                                value={exp.company}
                                                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                                                placeholder="Google"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">Start Date</Label>
                                            <Input
                                                value={exp.startDate}
                                                onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                                                placeholder="Jan 2020"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">End Date</Label>
                                            <Input
                                                value={exp.endDate}
                                                onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                                                placeholder="Present"
                                                className="mt-1"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <Label className="text-xs">Description</Label>
                                        <Textarea
                                            value={exp.description}
                                            onChange={(e) => updateExperience(index, 'description', e.target.value)}
                                            placeholder="Job responsibilities..."
                                            rows={3}
                                            className="mt-1"
                                        />
                                    </div>
                                </div>
                            ))
                        )}
                    </TabsContent>

                    {/* Education Tab */}
                    <TabsContent value="education" className="space-y-4 mt-4">
                        {editedData.education.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p>No education entries found. You can add them manually in the builder.</p>
                            </div>
                        ) : (
                            editedData.education.map((edu, index) => (
                                <div key={index} className="border rounded-lg p-4 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-medium">Education #{index + 1}</h4>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => removeEducation(index)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <Label className="text-xs">School/University</Label>
                                            <Input
                                                value={edu.school}
                                                onChange={(e) => updateEducation(index, 'school', e.target.value)}
                                                placeholder="MIT"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">Degree</Label>
                                            <Input
                                                value={edu.degree}
                                                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                                                placeholder="Bachelor of Science"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">Field of Study</Label>
                                            <Input
                                                value={edu.field}
                                                onChange={(e) => updateEducation(index, 'field', e.target.value)}
                                                placeholder="Computer Science"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">Graduation Year</Label>
                                            <Input
                                                value={edu.graduationDate}
                                                onChange={(e) => updateEducation(index, 'graduationDate', e.target.value)}
                                                placeholder="2020"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">GPA (Optional)</Label>
                                            <Input
                                                value={edu.gpa}
                                                onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                                                placeholder="3.8"
                                                className="mt-1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </TabsContent>

                    {/* Projects Tab */}
                    <TabsContent value="projects" className="space-y-4 mt-4">
                        {editedData.projects.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p>No projects found. You can add them manually in the builder.</p>
                            </div>
                        ) : (
                            editedData.projects.map((proj, index) => (
                                <div key={index} className="border rounded-lg p-4 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-medium">Project #{index + 1}</h4>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => removeProject(index)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <Label className="text-xs">Project Name</Label>
                                            <Input
                                                value={proj.name}
                                                onChange={(e) => updateProject(index, 'name', e.target.value)}
                                                placeholder="My Awesome App"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">Technologies</Label>
                                            <Input
                                                value={proj.technologies}
                                                onChange={(e) => updateProject(index, 'technologies', e.target.value)}
                                                placeholder="React, Node.js"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">Live URL</Label>
                                            <Input
                                                value={proj.url}
                                                onChange={(e) => updateProject(index, 'url', e.target.value)}
                                                placeholder="https://myapp.com"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">GitHub URL</Label>
                                            <Input
                                                value={proj.github}
                                                onChange={(e) => updateProject(index, 'github', e.target.value)}
                                                placeholder="https://github.com/..."
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">Start Date</Label>
                                            <Input
                                                value={proj.startDate}
                                                onChange={(e) => updateProject(index, 'startDate', e.target.value)}
                                                placeholder="Jan 2024"
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs">End Date</Label>
                                            <Input
                                                value={proj.endDate}
                                                onChange={(e) => updateProject(index, 'endDate', e.target.value)}
                                                placeholder="Mar 2024"
                                                className="mt-1"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <Label className="text-xs">Description</Label>
                                        <Textarea
                                            value={proj.description}
                                            onChange={(e) => updateProject(index, 'description', e.target.value)}
                                            placeholder="Project details..."
                                            rows={3}
                                            className="mt-1"
                                        />
                                    </div>
                                </div>
                            ))
                        )}
                    </TabsContent>

                    {/* Skills Tab */}
                    <TabsContent value="skills" className="mt-4">
                        <div>
                            <Label>Skills (comma-separated)</Label>
                            <Textarea
                                value={editedData.skills.join(', ')}
                                onChange={(e) => setEditedData({
                                    ...editedData,
                                    skills: e.target.value.split(',').map(s => s.trim()).filter(s => s)
                                })}
                                placeholder="JavaScript, React, Node.js, Python..."
                                rows={6}
                                className="mt-1"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                {editedData.skills.length} skills detected
                            </p>
                        </div>
                    </TabsContent>
                </Tabs>

                <DialogFooter className="mt-6">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button onClick={handleConfirm} disabled={status.percentage < 50}>
                        {status.percentage < 50 ? 'Complete Required Fields' : 'Import Resume'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
