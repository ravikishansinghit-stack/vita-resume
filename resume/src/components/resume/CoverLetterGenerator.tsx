import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Loader2, Download, Sparkles, Copy, Briefcase, RefreshCw, Wand2, CheckCircle2 } from "lucide-react";
import { generateCoverLetterAI } from "@/utils/puterAI";
import { toast } from "sonner";
import jsPDF from "jspdf";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

interface CoverLetterGeneratorProps {
    isOpen: boolean;
    onClose: () => void;
    resumeData: any;
}

type ToneType = 'professional' | 'enthusiastic' | 'creative';
type LengthType = 'concise' | 'standard' | 'detailed';

export const CoverLetterGenerator = ({ isOpen, onClose, resumeData }: CoverLetterGeneratorProps) => {
    const [jobDescription, setJobDescription] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [position, setPosition] = useState("");
    const [generatedLetters, setGeneratedLetters] = useState<string[]>([]);
    const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
    const [isGenerating, setIsGenerating] = useState(false);
    const [tone, setTone] = useState<ToneType>('professional');
    const [length, setLength] = useState<LengthType>('standard');
    const [matchedSkills, setMatchedSkills] = useState<string[]>([]);

    // Auto-extract company name and position from job description
    const analyzeJobDescription = (jd: string) => {
        // Simple extraction logic - can be enhanced with AI
        const companyMatch = jd.match(/(?:at|@|for)\s+([A-Z][a-zA-Z\s&]+?)(?:\s|,|\.|$)/);
        const positionMatch = jd.match(/(?:position|role|job|opening):\s*([A-Za-z\s]+)/i);

        if (companyMatch && !companyName) {
            setCompanyName(companyMatch[1].trim());
        }
        if (positionMatch && !position) {
            setPosition(positionMatch[1].trim());
        }

        // Extract matched skills
        const userSkills = resumeData?.skills || [];
        const jdLower = jd.toLowerCase();
        const matched = userSkills.filter((skill: string) =>
            jdLower.includes(skill.toLowerCase())
        );
        setMatchedSkills(matched);
    };

    const getTonePrompt = (selectedTone: ToneType) => {
        switch (selectedTone) {
            case 'enthusiastic':
                return 'Use an enthusiastic, energetic tone that shows genuine excitement about the opportunity. Be warm and personable while maintaining professionalism.';
            case 'creative':
                return 'Use a creative, unique tone that stands out. Be bold and show personality while remaining professional. Use storytelling elements.';
            default:
                return 'Use a professional, formal business tone. Be respectful, concise, and focused on qualifications.';
        }
    };

    const getLengthPrompt = (selectedLength: LengthType) => {
        switch (selectedLength) {
            case 'concise':
                return 'Keep it very brief - 200-250 words maximum. Focus only on the most critical qualifications.';
            case 'detailed':
                return 'Write a comprehensive letter of 400-500 words. Include detailed examples and elaborate on key achievements.';
            default:
                return 'Write a standard cover letter of 300-350 words. Balance detail with brevity.';
        }
    };

    const handleGenerate = async () => {
        if (!jobDescription.trim()) {
            toast.error("Please paste a job description first.");
            return;
        }

        if (!resumeData) {
            toast.error("No resume data found. Please create a resume first.");
            return;
        }

        setIsGenerating(true);
        try {
            // Analyze JD for company and skills
            analyzeJobDescription(jobDescription);

            const resumeContext = `
        Name: ${resumeData.personalInfo?.fullName || 'Candidate'}
        Email: ${resumeData.personalInfo?.email || ''}
        Phone: ${resumeData.personalInfo?.phone || ''}
        Summary: ${resumeData.personalInfo?.summary || ''}
        
        EXPERIENCE:
        ${JSON.stringify(resumeData.experience || [], null, 2)}
        
        SKILLS:
        ${(resumeData.skills || []).join(', ')}
        
        EDUCATION:
        ${JSON.stringify(resumeData.education || [], null, 2)}
        
        PROJECTS:
        ${JSON.stringify(resumeData.projects || [], null, 2)}
        
        CERTIFICATIONS:
        ${JSON.stringify(resumeData.certifications || [], null, 2)}
      `;

            const enhancedPrompt = `
        You are an expert career coach and professional resume writer.
        Write a compelling, personalized cover letter based on the following information.
        
        CANDIDATE'S RESUME:
        ${resumeContext}
        
        JOB DESCRIPTION:
        ${jobDescription}
        
        ${companyName ? `COMPANY NAME: ${companyName}` : ''}
        ${position ? `POSITION: ${position}` : ''}
        
        WRITING INSTRUCTIONS:
        - ${getTonePrompt(tone)}
        - ${getLengthPrompt(length)}
        - Use the candidate's ACTUAL name from the resume (${resumeData.personalInfo?.fullName || 'the candidate'})
        - ${companyName ? `Address the letter to ${companyName}` : 'Use "Dear Hiring Manager"'}
        - Highlight these matching skills if relevant: ${matchedSkills.join(', ')}
        - Connect specific experiences from the resume to job requirements
        - Use quantifiable achievements from the resume
        - Include a strong opening hook
        - End with a clear call to action
        - Use proper business letter formatting
        - Do NOT include placeholders like [Your Name] or [Date]
        - Return ONLY the cover letter body, no preamble
        
        Format the letter with proper paragraphs and spacing.
      `;

            const letter = await generateCoverLetterAI(resumeContext, enhancedPrompt);
            setGeneratedLetters([letter, ...generatedLetters]);
            setCurrentLetterIndex(0);
            toast.success("Cover letter generated successfully!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to generate cover letter. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleRegenerateWithVariation = async () => {
        if (!jobDescription.trim()) {
            toast.error("Please paste a job description first.");
            return;
        }

        setIsGenerating(true);
        try {
            const resumeContext = `
        Name: ${resumeData.personalInfo?.fullName || 'Candidate'}
        Summary: ${resumeData.personalInfo?.summary || ''}
        Experience: ${JSON.stringify(resumeData.experience || [])}
        Skills: ${(resumeData.skills || []).join(', ')}
      `;

            const variationPrompt = `
        Generate a DIFFERENT version of a cover letter with a unique approach.
        Use different opening hooks, different examples, and different phrasing.
        Make it distinct from previous versions while maintaining quality.
        
        ${getTonePrompt(tone)}
        ${getLengthPrompt(length)}
      `;

            const letter = await generateCoverLetterAI(resumeContext, `${jobDescription}\n\n${variationPrompt}`);
            setGeneratedLetters([letter, ...generatedLetters]);
            setCurrentLetterIndex(0);
            toast.success("New variation generated!");
        } catch (error) {
            toast.error("Failed to generate variation.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleDownload = () => {
        const currentLetter = generatedLetters[currentLetterIndex];
        const doc = new jsPDF();

        // Add header with contact info
        doc.setFont("times", "normal");
        doc.setFontSize(11);

        let yPos = 20;

        // Add candidate info at top
        if (resumeData?.personalInfo) {
            doc.setFontSize(12);
            doc.setFont("times", "bold");
            doc.text(resumeData.personalInfo.fullName || '', 20, yPos);
            yPos += 6;

            doc.setFontSize(10);
            doc.setFont("times", "normal");
            if (resumeData.personalInfo.email) {
                doc.text(resumeData.personalInfo.email, 20, yPos);
                yPos += 5;
            }
            if (resumeData.personalInfo.phone) {
                doc.text(resumeData.personalInfo.phone, 20, yPos);
                yPos += 5;
            }
            yPos += 10; // Extra space before letter
        }

        // Add date
        const today = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        doc.text(today, 20, yPos);
        yPos += 10;

        // Add company name if available
        if (companyName) {
            doc.setFont("times", "bold");
            doc.text(companyName, 20, yPos);
            yPos += 10;
            doc.setFont("times", "normal");
        }

        // Add letter content
        doc.setFontSize(11);
        const pageWidth = doc.internal.pageSize.getWidth();
        const margin = 20;
        const maxLineWidth = pageWidth - (margin * 2);

        const splitText = doc.splitTextToSize(currentLetter, maxLineWidth);
        doc.text(splitText, margin, yPos);

        const fileName = `cover_letter_${companyName || position || 'application'}.pdf`.replace(/\s+/g, '_');
        doc.save(fileName);
        toast.success("Cover letter downloaded!");
    };

    const handleCopy = () => {
        const currentLetter = generatedLetters[currentLetterIndex];
        navigator.clipboard.writeText(currentLetter);
        toast.success("Copied to clipboard!");
    };

    const currentLetter = generatedLetters[currentLetterIndex] || "";

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-6xl h-[90vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-2xl">
                        <Sparkles className="w-6 h-6 text-purple-600" />
                        Advanced AI Cover Letter Generator
                    </DialogTitle>
                    <DialogDescription>
                        Customize tone, length, and generate multiple variations tailored to your resume and the job.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden p-1 min-h-0">
                    {/* Left Panel - Input & Settings */}
                    <div className="lg:col-span-1 flex flex-col gap-4 h-full overflow-y-auto">
                        <Card>
                            <CardContent className="pt-6 space-y-4">
                                <div>
                                    <Label className="text-sm font-medium">Company Name (Optional)</Label>
                                    <input
                                        type="text"
                                        className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        placeholder="e.g., Google, Microsoft"
                                        value={companyName}
                                        onChange={(e) => setCompanyName(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <Label className="text-sm font-medium">Position (Optional)</Label>
                                    <input
                                        type="text"
                                        className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        placeholder="e.g., Senior Software Engineer"
                                        value={position}
                                        onChange={(e) => setPosition(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <Label className="text-sm font-medium mb-2 block">Tone</Label>
                                    <Select value={tone} onValueChange={(value: ToneType) => setTone(value)}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="professional">Professional</SelectItem>
                                            <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                                            <SelectItem value="creative">Creative</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <Label className="text-sm font-medium mb-2 block">Length</Label>
                                    <Select value={length} onValueChange={(value: LengthType) => setLength(value)}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="concise">Concise (200-250 words)</SelectItem>
                                            <SelectItem value="standard">Standard (300-350 words)</SelectItem>
                                            <SelectItem value="detailed">Detailed (400-500 words)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {matchedSkills.length > 0 && (
                                    <div>
                                        <Label className="text-sm font-medium mb-2 block flex items-center gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                                            Matched Skills ({matchedSkills.length})
                                        </Label>
                                        <div className="flex flex-wrap gap-2">
                                            {matchedSkills.map((skill, idx) => (
                                                <Badge key={idx} variant="secondary" className="bg-green-50 text-green-700 border-green-200">
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <div className="flex flex-col gap-2 flex-1">
                            <Label className="flex items-center gap-2 font-medium text-sm text-slate-700">
                                <Briefcase className="w-4 h-4" />
                                Job Description *
                            </Label>
                            <Textarea
                                placeholder="Paste the complete job posting here..."
                                className="flex-1 resize-none bg-slate-50 border-slate-200 focus:border-purple-400 focus:ring-purple-400 min-h-[200px]"
                                value={jobDescription}
                                onChange={(e) => {
                                    setJobDescription(e.target.value);
                                    if (e.target.value.length > 100) {
                                        analyzeJobDescription(e.target.value);
                                    }
                                }}
                            />
                        </div>

                        <div className="flex gap-2">
                            <Button
                                onClick={handleGenerate}
                                disabled={isGenerating || !jobDescription.trim()}
                                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-md transition-all"
                            >
                                {isGenerating ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Wand2 className="w-4 h-4 mr-2" />
                                        Generate
                                    </>
                                )}
                            </Button>

                            {generatedLetters.length > 0 && (
                                <Button
                                    onClick={handleRegenerateWithVariation}
                                    disabled={isGenerating}
                                    variant="outline"
                                    className="border-purple-200 text-purple-700 hover:bg-purple-50"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Right Panel - Generated Letters */}
                    <div className="lg:col-span-2 flex flex-col gap-4 h-full">
                        <div className="flex justify-between items-center">
                            <div className="font-medium text-sm text-slate-700 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-purple-500" />
                                Generated Cover Letters
                                {generatedLetters.length > 0 && (
                                    <Badge variant="secondary">{generatedLetters.length} version{generatedLetters.length > 1 ? 's' : ''}</Badge>
                                )}
                            </div>
                            {currentLetter && (
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" onClick={handleCopy} title="Copy to Clipboard">
                                        <Copy className="w-4 h-4 mr-2" />
                                        Copy
                                    </Button>
                                    <Button variant="default" size="sm" onClick={handleDownload} className="bg-slate-900 text-white hover:bg-slate-800">
                                        <Download className="w-4 h-4 mr-2" />
                                        Download PDF
                                    </Button>
                                </div>
                            )}
                        </div>

                        {generatedLetters.length > 1 && (
                            <Tabs value={currentLetterIndex.toString()} onValueChange={(val) => setCurrentLetterIndex(parseInt(val))}>
                                <TabsList className="w-full justify-start overflow-x-auto">
                                    {generatedLetters.map((_, idx) => (
                                        <TabsTrigger key={idx} value={idx.toString()}>
                                            Version {idx + 1}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                            </Tabs>
                        )}

                        <Textarea
                            className="flex-1 resize-none font-serif text-base leading-relaxed p-6 bg-white border-slate-200 shadow-sm"
                            value={currentLetter}
                            onChange={(e) => {
                                const updated = [...generatedLetters];
                                updated[currentLetterIndex] = e.target.value;
                                setGeneratedLetters(updated);
                            }}
                            placeholder="Your generated cover letter will appear here. You can customize tone, length, and generate multiple variations..."
                        />

                        {currentLetter && (
                            <div className="text-xs text-slate-500 flex items-center gap-4">
                                <span>Words: {currentLetter.split(/\s+/).length}</span>
                                <span>Characters: {currentLetter.length}</span>
                            </div>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
