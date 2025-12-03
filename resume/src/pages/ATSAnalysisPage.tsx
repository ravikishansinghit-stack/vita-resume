import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ArrowLeft, TrendingUp } from "lucide-react";
import ATSScoreTab from "@/components/ats/ATSScoreTab";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { SEO } from '@/components/SEO';
import Header from '@/components/layout/Header';

const ATSAnalysisPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [resumeData, setResumeData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            // Priority 1: Data passed via navigation state (from Builder)
            if (location.state?.resumeData) {
                setResumeData(location.state.resumeData);
                setLoading(false);
                return;
            }

            // Priority 2: Fetch by ID from URL
            if (id) {
                try {
                    const { data, error } = await supabase
                        .from('resumes')
                        .select('resume_data')
                        .eq('id', id)
                        .single();

                    if (error) throw error;
                    if (data) {
                        setResumeData(data.resume_data);
                    }
                } catch (error) {
                    console.error('Error fetching resume:', error);
                    toast.error('Failed to load resume for analysis');
                } finally {
                    setLoading(false);
                }
                return;
            }

            // No data found
            setLoading(false);
        };

        loadData();
    }, [location.state, id]);

    const handleBack = () => {
        if (location.key !== "default") {
            navigate(-1);
        } else {
            navigate('/');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
            </div>
        );
    }

    if (!resumeData) {
        return (
            <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
                <SEO title="Resume Not Found" />
                <Header />
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-md mx-auto text-center">
                        <h1 className="text-2xl font-bold text-slate-900 mb-2">Resume Not Found</h1>
                        <p className="text-slate-600 mb-6">We couldn't find the resume data to analyze.</p>
                        <Button onClick={() => navigate('/')} className="bg-slate-900 hover:bg-slate-800 text-white">Go Home</Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
            <SEO title="ATS Analysis" description="Analyze your resume for ATS compatibility and get actionable feedback to improve your hiring chances." />

            {/* Use consistent Header */}
            <Header />

            {/* Page Title Section - matching Dashboard style */}
            <div className="bg-white border-b border-slate-200">
                <div className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => navigate('/resume-builder', { state: { resumeData } })}
                                    className="text-slate-600 hover:bg-slate-100 -ml-2"
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to Builder
                                </Button>
                            </div>
                            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                                <TrendingUp className="w-8 h-8 text-blue-600" />
                                ATS Analysis
                            </h1>
                            <p className="text-slate-600 mt-1">
                                Comprehensive analysis to ensure your resume passes Applicant Tracking Systems
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                onClick={() => navigate('/resume-builder', { state: { resumeData } })}
                                className="hidden md:flex"
                            >
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Continue Editing
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content - matching container style */}
            <main className="container mx-auto px-4 py-12">
                <ATSScoreTab data={resumeData} />
            </main>
        </div>
    );
};

export default ATSAnalysisPage;
