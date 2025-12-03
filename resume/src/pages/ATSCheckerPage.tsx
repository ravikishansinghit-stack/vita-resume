import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileText, TrendingUp, ArrowRight, CheckCircle2, AlertTriangle, XCircle, Search } from "lucide-react";
import { SEO } from '@/components/SEO';
import Header from '@/components/layout/Header';
import { toast } from 'sonner';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { extractTextFromFile } from '@/utils/fileParser';
import { analyzeResume, ATSAnalysisResult } from '@/utils/atsAnalyzer';
import { ATSResultsDisplay } from '@/components/ats/ATSResultsDisplay';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Shield, Lock, Eye, BarChart, CheckCircle } from "lucide-react";

export default function ATSCheckerPage() {
    const navigate = useNavigate();
    const [resumeText, setResumeText] = useState('');
    const [analyzing, setAnalyzing] = useState(false);
    const [results, setResults] = useState<ATSAnalysisResult | null>(null);
    const [fileName, setFileName] = useState<string>('');
    const [ocrProgress, setOcrProgress] = useState<number>(0);
    const [isProcessingOCR, setIsProcessingOCR] = useState(false);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name);
        setOcrProgress(0);
        setIsProcessingOCR(false);
        const toastId = toast.loading('Reading file...');

        try {
            const text = await extractTextFromFile(file, (progress) => {
                setOcrProgress(progress);
                if (progress > 0 && progress < 100) {
                    setIsProcessingOCR(true);
                    toast.loading(`Processing scanned document... ${progress}%`, { id: toastId });
                }
            });

            setResumeText(text);
            setIsProcessingOCR(false);
            toast.dismiss(toastId);
            toast.success('Resume uploaded successfully');

            // Auto-analyze
            handleAnalyze(text);
        } catch (error) {
            console.error(error);
            setIsProcessingOCR(false);
            toast.dismiss(toastId);
            const errorMessage = error instanceof Error ? error.message : 'Failed to read file';
            toast.error(errorMessage, { duration: 6000 });
            setFileName('');
        }
    };

    const handleAnalyze = async (textToAnalyze?: string | React.MouseEvent) => {
        // Handle both direct calls with string and event handlers
        const text = typeof textToAnalyze === 'string' ? textToAnalyze : resumeText;

        if (!text.trim()) {
            toast.error('Please paste or upload your resume first');
            return;
        }

        setAnalyzing(true);
        try {
            // Perform analysis
            const analysisResults = analyzeResume(text);

            // Simulate processing delay for better UX
            await new Promise(resolve => setTimeout(resolve, 1500));

            setResults(analysisResults);
            toast.success('Analysis complete!');
        } catch (error) {
            console.error(error);
            toast.error('Failed to analyze resume');
        } finally {
            setAnalyzing(false);
        }
    };

    const ScoreGauge = ({ score }: { score: number }) => {
        const data = [
            { name: 'Score', value: score },
            { name: 'Remaining', value: 100 - score }
        ];
        const COLORS = [score >= 80 ? '#22c55e' : score >= 60 ? '#eab308' : '#ef4444', '#e2e8f0'];

        return (
            <div className="h-48 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            startAngle={180}
                            endAngle={0}
                            paddingAngle={0}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center mt-4">
                    <div className="text-4xl font-bold text-slate-900">{score}%</div>
                    <div className="text-sm text-slate-500">ATS Score</div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
            <SEO
                title="Free ATS Resume Checker"
                description="Upload your resume and get instant ATS compatibility analysis. Optimize your resume for Applicant Tracking Systems with AI-powered suggestions."
            />
            <Header />

            <div className="container mx-auto px-4 py-12">
                {/* Hero Section */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                        <TrendingUp className="w-8 h-8 text-blue-600" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                        Free ATS Resume Checker
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Upload your resume and get instant feedback on ATS compatibility.
                        We analyze keywords, formatting, and content against industry standards.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
                    {/* Input Section */}
                    <div className={`space-y-6 ${results ? 'lg:col-span-5' : 'lg:col-span-8 lg:col-start-3'}`}>
                        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-xl">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-blue-600" />
                                    Your Resume
                                </CardTitle>
                                <CardDescription>
                                    Upload your resume file and get instant ATS analysis
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex flex-col items-center justify-center py-12">
                                    <label className="w-full max-w-md cursor-pointer">
                                        <input
                                            type="file"
                                            accept=".pdf,.docx,.txt"
                                            onChange={handleFileUpload}
                                            className="hidden"
                                        />
                                        <div className="border-dashed border-3 border-blue-300 rounded-2xl p-12 hover:bg-blue-50 hover:border-blue-500 transition-all text-center bg-gradient-to-br from-blue-50/50 to-purple-50/50">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                                                    <Upload className="w-10 h-10 text-blue-600" />
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">
                                                        {fileName ? fileName : 'Drop your resume here'}
                                                    </h3>
                                                    <p className="text-sm text-slate-500">
                                                        {fileName ? 'File uploaded successfully! Analysis in progress...' : 'Supports PDF, DOCX, and TXT files'}
                                                    </p>
                                                </div>
                                                {!fileName && (
                                                    <Button
                                                        type="button"
                                                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg"
                                                    >
                                                        Choose File
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </label>
                                </div>
                            </CardContent>
                        </Card>

                        {(analyzing || isProcessingOCR) && (
                            <Card className="shadow-lg border-blue-200 bg-blue-50/50">
                                <CardContent className="py-6">
                                    <div className="flex flex-col items-center justify-center gap-3">
                                        <div className="w-6 h-6 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                                        {isProcessingOCR ? (
                                            <>
                                                <span className="text-blue-700 font-medium">Processing scanned document with OCR...</span>
                                                <div className="w-full max-w-xs bg-blue-200 rounded-full h-2 mt-2">
                                                    <div
                                                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                                        style={{ width: `${ocrProgress}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm text-blue-600">{ocrProgress}%</span>
                                            </>
                                        ) : (
                                            <span className="text-blue-700 font-medium">Analyzing your resume...</span>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Results Section */}
                    {results && (
                        <div className="lg:col-span-7">
                            <ATSResultsDisplay results={results} />
                        </div>
                    )}
                </div>



                {/* Educational Section */}
                <div className="max-w-7xl mx-auto mt-24 space-y-24">

                    {/* Why ATS Matters */}
                    <section>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why ATS Optimization Matters</h2>
                            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                                75% of resumes are rejected by Applicant Tracking Systems before they ever reach a human recruiter. Don't let yours be one of them.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            <Card className="border-0 shadow-lg bg-white">
                                <CardContent className="pt-6">
                                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                                        <AlertTriangle className="w-6 h-6 text-red-600" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">The 75% Rejection Rule</h3>
                                    <p className="text-slate-600">
                                        Most resumes contain formatting errors or lack keywords that cause immediate rejection by ATS software.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="border-0 shadow-lg bg-white">
                                <CardContent className="pt-6">
                                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                                        <Search className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Keyword Matching</h3>
                                    <p className="text-slate-600">
                                        ATS bots scan for specific skills and job titles. If you don't match the job description, you don't rank.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="border-0 shadow-lg bg-white">
                                <CardContent className="pt-6">
                                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Formatting is Key</h3>
                                    <p className="text-slate-600">
                                        Complex layouts, columns, and graphics confuse ATS parsers. Our tool ensures your format is readable.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    {/* How Scoring Works */}
                    <section className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl font-bold text-slate-900 mb-6">How Our ATS Scoring Works</h2>
                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                            <span className="font-bold text-blue-600">1</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">Content Analysis</h4>
                                            <p className="text-slate-600">We scan for essential sections (Experience, Education, Skills) and contact information.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                            <span className="font-bold text-blue-600">2</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">Keyword Density</h4>
                                            <p className="text-slate-600">We identify industry-standard keywords and check if your resume includes them effectively.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                            <span className="font-bold text-blue-600">3</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">Formatting Check</h4>
                                            <p className="text-slate-600">We detect unreadable fonts, tables, or graphics that might block ATS parsing.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                            <span className="font-bold text-blue-600">4</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">Measurable Impact</h4>
                                            <p className="text-slate-600">We look for numbers and metrics (e.g., "increased revenue by 20%") that prove your value.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <BarChart className="w-5 h-5 text-blue-600" />
                                    Scoring Breakdown
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Keywords & Skills</span>
                                            <span className="font-bold">25%</span>
                                        </div>
                                        <Progress value={25} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Content & Impact</span>
                                            <span className="font-bold">20%</span>
                                        </div>
                                        <Progress value={20} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Formatting & Readability</span>
                                            <span className="font-bold">15%</span>
                                        </div>
                                        <Progress value={15} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Contact & Essentials</span>
                                            <span className="font-bold">40%</span>
                                        </div>
                                        <Progress value={40} className="h-2" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section className="max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Frequently Asked Questions</h2>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-1">
                                <AccordionTrigger>What is a good ATS score?</AccordionTrigger>
                                <AccordionContent>
                                    A score of <strong>80% or higher</strong> is considered excellent and indicates your resume is well-optimized. Scores between 60-79% are good but have room for improvement. Anything below 60% may need significant reworking.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2">
                                <AccordionTrigger>Is my data safe?</AccordionTrigger>
                                <AccordionContent>
                                    <strong>Yes, absolutely.</strong> Your resume is processed locally in your browser or securely transmitted for analysis and never shared with third parties. We prioritize your privacy and security above all else.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3">
                                <AccordionTrigger>How can I improve my score?</AccordionTrigger>
                                <AccordionContent>
                                    To improve your score, focus on:
                                    <ul className="list-disc pl-5 mt-2 space-y-1">
                                        <li>Using standard section headings (Experience, Education).</li>
                                        <li>Including keywords from the job description.</li>
                                        <li>Using simple, clean formatting without tables or columns.</li>
                                        <li>Adding quantifiable results (numbers/%) to your bullet points.</li>
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4">
                                <AccordionTrigger>Is this tool really free?</AccordionTrigger>
                                <AccordionContent>
                                    Yes! Our ATS Checker is completely free to use. We believe everyone deserves a fair chance at landing their dream job.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </section>

                    {/* Security Badge */}
                    <section className="bg-blue-900 text-white rounded-2xl p-8 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-800 rounded-full mb-4">
                            <Shield className="w-8 h-8 text-blue-200" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Enterprise-Grade Security</h2>
                        <p className="text-blue-200 max-w-2xl mx-auto">
                            We use advanced encryption and local processing to ensure your personal data remains private and secure. Your resume never leaves our secure environment without your permission.
                        </p>
                    </section>

                </div>

                {/* CTA Section */}
                <div className="mt-24 text-center">
                    <Card className="max-w-3xl mx-auto shadow-2xl border-0 bg-slate-900 text-white overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
                        <CardContent className="py-12 relative z-10">
                            <h3 className="text-3xl font-bold mb-4">Ready to build a perfect resume?</h3>
                            <p className="text-slate-300 mb-8 text-lg max-w-xl mx-auto">
                                Use our AI-powered resume builder with real-time ATS scoring to create a resume that gets you hired.
                            </p>
                            <Button
                                onClick={() => navigate('/auth')}
                                className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-6 text-lg rounded-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                            >
                                Get Started Free
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div >
    );
}
