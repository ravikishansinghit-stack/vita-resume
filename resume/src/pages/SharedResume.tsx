import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from "@/components/ui/button";
import { Download, Share2, Sparkles, FileText } from "lucide-react";
import { generatePDF } from "@/utils/puppeteerPdfGenerator";
import { toast } from "sonner";
import ResumePreview from "@/components/ResumePreview";
import { SEO } from '@/components/SEO';

const SharedResume = () => {
    const { id } = useParams<{ id: string }>();
    const [resume, setResume] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResume = async () => {
            if (!id) return;

            try {
                const { data, error } = await supabase
                    .from('resumes')
                    .select('*')
                    .eq('id', id)
                    .single();

                if (error) {
                    console.error('Error fetching resume:', error);
                    setError('Resume not found or is private.');
                } else if (data) {
                    // Check visibility
                    if (!data.is_public) {
                        // If we are the owner, we can see it. But since this is a public route,
                        // we rely on RLS. If RLS returned data, it means we have access.
                        // However, strictly speaking for a "Shared" link, if it's private,
                        // it should probably be hidden unless the user is logged in as the owner.
                        // For now, if we got data, we show it, but we can warn if it's private.
                        // Actually, let's respect the is_public flag for anonymous users.
                        // We can check if a user is logged in, but simpler is:
                        // If RLS allows it, we show it. 
                        // But wait, if I am logged in as User A, and I try to view User B's private resume,
                        // RLS should block it.
                        // If I am anonymous, RLS should block it.
                        // So if we have data, it's either public OR we are the owner.
                        setResume(data);
                    } else {
                        setResume(data);
                    }
                }
            } catch (err) {
                console.error('Error:', err);
                setError('An unexpected error occurred.');
            } finally {
                setLoading(false);
            }
        };

        fetchResume();
    }, [id]);

    const handleDownload = async () => {
        if (!resume) return;
        try {
            // Use high-quality PDF generator for perfect output
            // We need to ensure the element exists in the DOM
            const element = document.getElementById('resume-content');
            if (element) {
                await generatePDF();
                toast.success("Resume downloaded successfully!");
            } else {
                console.error('Resume content element not found');
                toast.error('Could not generate PDF. Please try again.');
            }
        } catch (error) {
            console.error('Error downloading resume:', error);
            toast.error('Failed to download resume.');
        }
    };

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied to clipboard!");
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4 font-sans selection:bg-blue-100 selection:text-blue-900">
                <SEO title="Resume Not Found" />
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <FileText className="w-12 h-12 text-slate-400" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2">
                    {error === 'Private' ? 'Private Resume' : 'Resume Not Found'}
                </h1>
                <p className="text-slate-600 mb-8 text-center max-w-md">
                    {error === 'Private'
                        ? 'This resume is set to private. Please ask the owner to make it public.'
                        : 'This resume does not exist or has been removed.'}
                </p>
                <Button onClick={() => window.location.href = '/'} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8 py-6 shadow-lg">
                    Go Home
                </Button>
            </div>
        );
    }

    if (!resume) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4 font-sans selection:bg-blue-100 selection:text-blue-900">
                <SEO title="Resume Not Found" />
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <FileText className="w-12 h-12 text-slate-400" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2">Resume Not Found</h1>
                <p className="text-slate-600 mb-8 text-center max-w-md">This resume is either private or does not exist.</p>
                <Button onClick={() => window.location.href = '/'} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8 py-6 shadow-lg">
                    Go Home
                </Button>
            </div>
        );
    }

    const candidateName = resume.resume_data?.personalInfo?.fullName || 'Candidate';
    const pageTitle = `${candidateName} - ${resume.title}`;

    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
            <SEO
                title={pageTitle}
                description={`View the professional resume of ${candidateName}. Created with VitaBuilder.`}
            />
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-50 border-b border-slate-200">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center border border-slate-200">
                            <img src="/tarp-logo.png" alt="VitaBuilder" className="w-6 h-6 object-contain" />
                        </div>
                        <span className="font-bold text-xl hidden sm:inline text-slate-900">VitaBuilder</span>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handleCopyLink} className="border-slate-200 text-slate-700 hover:bg-slate-50">
                            <Share2 className="w-4 h-4 mr-2" />
                            Share
                        </Button>
                        <Button onClick={handleDownload} className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg">
                            <Download className="w-4 h-4 mr-2" />
                            Download PDF
                        </Button>
                    </div>
                </div>
            </div>

            {/* Resume Preview */}
            <div className="container mx-auto px-4 py-12 flex justify-center">
                <div id="resume-content" className="w-full max-w-[210mm] shadow-2xl rounded-lg overflow-hidden">
                    <ResumePreview
                        data={resume.resume_data}
                        onUpdate={() => { }}
                        readOnly={true}
                        templateName={resume.template_type}
                    />
                </div>
            </div>

            {/* Footer Badge */}
            <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-xl border border-slate-200 text-sm font-medium text-slate-600 flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer" onClick={() => window.location.href = '/'}>
                <Sparkles className="w-4 h-4 text-blue-600" />
                Built with <span className="font-bold text-slate-900">VitaBuilder</span>
            </div>
        </div>
    );
};

export default SharedResume;
