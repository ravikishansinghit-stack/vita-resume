import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CircleCheck as CheckCircle, Star, Users, FileText, Brain, Sparkles, Zap, Shield, Globe, Plus, CreditCard as Edit, Eye, Download, Trash2, Calendar, Clock, TrendingUp, Award, Target, Briefcase, ChevronRight, Settings, Upload, Mail } from "lucide-react";
import { ResumeSettingsDialog } from "@/components/resume/ResumeSettingsDialog";
import ResumeBuilder, { PREVIEW_STEP_INDEX } from "@/components/ResumeBuilder";
import ResumeManager from "@/components/resume/ResumeManager";
import Header from "@/components/layout/Header";
import { generatePDF } from "@/utils/puppeteerPdfGenerator";
import { useAuth } from '@/components/auth/AuthProvider';
import { useResumes } from '@/hooks/useResumes';
import TemplateShowcase from '@/components/TemplateShowcase';
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { calculateATSScore } from "@/utils/atsChecker";
import { format } from 'date-fns';
import { toast } from 'sonner';
import { SEO } from '@/components/SEO';
import { ResumeImportDialog } from "@/components/resume/ResumeImportDialog";
import { CoverLetterGenerator } from "@/components/resume/CoverLetterGenerator";
import { formatTemplateName, getResumeDisplayTitle } from "@/utils/templateFormatter";

const Index = () => {
  const navigate = useNavigate();
  const [showBuilder, setShowBuilder] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [showResumes, setShowResumes] = useState(false);
  const [importedData, setImportedData] = useState<any>(null);
  const { user, signOut, loading, session } = useAuth();
  const { resumes, loading: resumesLoading, deleteResume, updateResume } = useResumes();
  const [selectedResumeId, setSelectedResumeId] = useState<string | null>(null);
  const [initialStep, setInitialStep] = useState(0);
  const [selectedResumeForSettings, setSelectedResumeForSettings] = useState<any>(null);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [showCoverLetterDialog, setShowCoverLetterDialog] = useState(false);
  const [selectedResumeForCoverLetter, setSelectedResumeForCoverLetter] = useState<any>(null);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.resumeData) {
      setImportedData(location.state.resumeData);
      setShowBuilder(true);
      if (location.state.template) {
        // Handle template if needed
      }
    }
    if (location.state?.initialStep !== undefined) {
      setInitialStep(location.state.initialStep);
      setShowBuilder(true);
    }
  }, [location.state]);

  const handleSignOut = () => {
    setIsSignedIn(false);
    setUserName('');
    setShowResumes(false);
  };

  const handleCreateNewResume = () => {
    setShowResumes(false);
    setImportedData(null);
    setSelectedResumeId(null);
    setShowBuilder(true);
    setInitialStep(0);
  };

  const handleQuickStart = () => {
    const quickStartData = {
      personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        summary: ''
      },
      experience: [],
      education: [],
      skills: [],
      projects: []
    };
    setImportedData(quickStartData);
    setShowBuilder(true);
  };

  const handleImportResume = (data: any) => {
    setImportedData(data);
    setShowImportDialog(false);
    setShowBuilder(true);
    setInitialStep(0);
    toast.success("Resume imported successfully! Please review and edit the details.");
  };

  const handleEditResume = (resume: any) => {
    setShowResumes(false);
    const dataWithTemplate = {
      ...resume.resume_data,
      template_type: resume.template_type
    };
    setImportedData(dataWithTemplate);
    setSelectedResumeId(resume.id);
    setShowBuilder(true);
    setInitialStep(0);
  };

  const handlePreviewResume = (resume: any) => {
    setShowResumes(false);
    const dataWithTemplate = {
      ...resume.resume_data,
      template_type: resume.template_type
    };
    setImportedData(dataWithTemplate);
    setSelectedResumeId(resume.id);
    setInitialStep(PREVIEW_STEP_INDEX);
    setShowBuilder(true);
  };

  const handleDownloadResume = async (resume: any) => {
    try {
      const filename = `${resume.title.replace(/\s+/g, '_')}.pdf`;
      await generatePDF('resume-preview', filename);
      toast.success('Resume downloaded successfully!');
    } catch (error) {
      console.error('Error downloading resume:', error);
      toast.error('Failed to download resume. Please try again.');
    }
  };

  const handleGenerateCoverLetter = (resume: any) => {
    setSelectedResumeForCoverLetter(resume.resume_data);
    setShowCoverLetterDialog(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (showBuilder) {
    return <ResumeBuilder
      onBack={() => {
        setShowBuilder(false);
        setImportedData(null);
        setSelectedResumeId(null);
        if (user) {
          setShowResumes(true);
        }
      }}
      initialData={importedData}
      resumeId={selectedResumeId}
      initialStep={initialStep}
    />;
  }

  if (showResumes && user) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
        <Header />

        <main className="container mx-auto px-4 py-8">
          <div className="space-y-8">
            {/* New Feature Banner */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group cursor-pointer transition-all hover:shadow-xl hover:scale-[1.01]" onClick={() => setShowImportDialog(true)}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-white/20 transition-all"></div>
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full mb-3 border border-white/30">
                    <Sparkles className="w-3 h-3" />
                    <span className="text-xs font-medium">New AI Features</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Smart Resume Import is Here!</h3>
                  <p className="text-blue-100 max-w-xl">
                    Upload your existing PDF or resume file and let our advanced AI automatically extract and format your data. Now with OCR support!
                  </p>
                </div>
                <Button variant="secondary" className="hidden md:flex whitespace-nowrap bg-white text-blue-600 hover:bg-blue-50 border-0">
                  <Upload className="w-4 h-4 mr-2" />
                  Try It Now
                </Button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">My Resumes</h1>
                <p className="text-slate-600 mt-1">Manage and create professional resumes</p>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <Button variant="outline" onClick={() => setShowImportDialog(true)} className="flex-1 md:flex-none border-slate-200 hover:bg-slate-50 text-slate-700">
                  <Upload className="w-4 h-4 mr-2" />
                  Import Resume
                </Button>
                <Button onClick={handleCreateNewResume} className="flex-1 md:flex-none bg-slate-900 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all">
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Resume
                </Button>
              </div>
            </div>

            {resumes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600">Total Resumes</CardTitle>
                    <FileText className="h-4 w-4 text-blue-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-slate-900">{resumes.length}</div>
                  </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600">Average ATS Score</CardTitle>
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-slate-900">
                      {resumes.length > 0
                        ? Math.round(resumes.reduce((acc, resume) => acc + (resume.ats_score || 0), 0) / resumes.length)
                        : 0
                      }%
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/5">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600">Days Until Cleanup</CardTitle>
                    <Clock className="h-4 w-4 text-orange-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-slate-900">
                      {resumes.length > 0
                        ? Math.min(...resumes.map(r => Math.ceil((new Date(r.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24))))
                        : 'N/A'
                      }
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumesLoading ? (
                <div className="col-span-full text-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mx-auto mb-4"></div>
                  <p className="text-slate-600">Loading your resumes...</p>
                </div>
              ) : resumes.length > 0 ? (
                resumes.map((resume) => {
                  const atsScore = resume.ats_score || calculateATSScore(resume.resume_data).score;
                  const daysLeft = Math.ceil((new Date(resume.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

                  const getATSBadge = (score: number) => {
                    if (score >= 80) return <Badge className="bg-green-100 text-green-800 border-green-200">Excellent</Badge>;
                    if (score >= 60) return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Good</Badge>;
                    return <Badge className="bg-red-100 text-red-800 border-red-200">Needs Work</Badge>;
                  };

                  const getATSColor = (score: number) => {
                    if (score >= 80) return 'text-green-600';
                    if (score >= 60) return 'text-yellow-600';
                    return 'text-red-600';
                  };

                  return (
                    <Card key={resume.id} className="group hover:shadow-xl transition-all duration-300 border-slate-200 bg-white">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg font-bold text-slate-900 mb-1 line-clamp-1">
                              {getResumeDisplayTitle(resume.resume_data, resume.title)}
                            </CardTitle>
                            <CardDescription className="text-slate-500">
                              {formatTemplateName(resume.template_type)} Template
                            </CardDescription>
                          </div>
                          {getATSBadge(atsScore)}
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-600">ATS Score</span>
                            <span className={`text-sm font-bold ${getATSColor(atsScore)}`}>
                              {atsScore}%
                            </span>
                          </div>
                          <Progress value={atsScore} className="h-2 bg-slate-100" />
                        </div>

                        <div className="text-xs text-slate-500 space-y-1.5 pt-2 border-t border-slate-100">
                          <div className="flex items-center">
                            <Calendar className="w-3.5 h-3.5 mr-2 text-slate-400" />
                            Created: {format(new Date(resume.created_at), 'MMM dd, yyyy')}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-3.5 h-3.5 mr-2 text-slate-400" />
                            Expires in: {daysLeft} days
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditResume(resume)}
                            className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                          >
                            <Eye className="w-3.5 h-3.5 mr-1.5" />
                            Open
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleGenerateCoverLetter(resume)}
                            className="flex-1 border-purple-200 text-purple-700 hover:bg-purple-50 hover:text-purple-800"
                            title="Generate AI Cover Letter"
                          >
                            <Mail className="w-3.5 h-3.5 mr-1.5" />
                            Cover Letter
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedResumeForSettings(resume)}
                            className="border-slate-200 text-slate-700 hover:bg-slate-50"
                          >
                            <Settings className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              ) : (
                <Card className="col-span-full border-dashed border-2 border-slate-200 bg-slate-50/50">
                  <CardContent className="flex flex-col items-center justify-center py-16">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                      <FileText className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">No resumes yet</h3>
                    <p className="text-slate-500 mb-6 text-center max-w-md">
                      Create your first resume to get started with professional templates and ATS optimization.
                    </p>
                    <Button onClick={handleCreateNewResume} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Resume
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          <ResumeSettingsDialog
            isOpen={!!selectedResumeForSettings}
            onClose={() => setSelectedResumeForSettings(null)}
            resume={selectedResumeForSettings}
            onUpdate={(id, updates) => {
              return updateResume(id, updates as any);
            }}
            onDelete={deleteResume}
            onPreview={handlePreviewResume}
          />

          <ResumeImportDialog
            isOpen={showImportDialog}
            onClose={() => setShowImportDialog(false)}
            onImport={handleImportResume}
          />

          <CoverLetterGenerator
            isOpen={showCoverLetterDialog}
            onClose={() => setShowCoverLetterDialog(false)}
            resumeData={selectedResumeForCoverLetter}
          />
        </main >
      </div >
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <SEO />
      <Header />

      <section className="relative overflow-hidden pt-16 pb-32">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white border border-slate-200 px-4 py-2 rounded-full mb-8 shadow-sm">
              <img src="/tarp-logo.png" alt="Logo" className="w-5 h-5 object-contain" />
              <span className="text-slate-700 font-medium text-sm">AI-Powered Resume Creation</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight tracking-tight text-slate-900">
              Build Your Perfect <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Resume Journey
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Navigate your career with AI-powered resume creation. Build professional resumes from scratch with intelligent guidance that helps your resume soar.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-20">
              <Button
                size="lg"
                className="text-lg px-10 py-6 bg-slate-900 hover:bg-slate-800 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 rounded-full"
                onClick={handleQuickStart}
              >
                <Zap className="mr-3 w-5 h-5" />
                Take Off Now
                <ArrowRight className="ml-3 w-5 h-5" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="text-lg px-10 py-6 border-slate-200 text-slate-700 hover:bg-white hover:text-blue-600 hover:border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 rounded-full bg-white/50 backdrop-blur-sm"
                onClick={() => setShowImportDialog(true)}
              >
                <Upload className="w-5 h-5 mr-3" />
                Import Resume
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { icon: Users, label: "Active Users", value: "50K+", color: "text-blue-600" },
                { icon: Star, label: "User Rating", value: "4.9/5", color: "text-yellow-500" },
                { icon: CheckCircle, label: "ATS Friendly", value: "100%", color: "text-green-600" },
                { icon: Globe, label: "Countries", value: "100+", color: "text-purple-600" }
              ].map((stat, idx) => (
                <div key={idx} className="text-center p-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
                  </div>
                  <p className="text-sm text-slate-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                How It Works
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Create your professional resume in three simple steps
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              {[
                { step: "1", title: "Choose Your Path", desc: "Start from scratch with our guided builder or select from professional templates tailored to your industry.", gradient: "from-blue-500 to-cyan-500" },
                { step: "2", title: "Build & Optimize", desc: "Add your information with AI-powered suggestions. Get real-time ATS score feedback and optimization tips.", gradient: "from-blue-600 to-purple-600" },
                { step: "3", title: "Download & Apply", desc: "Export your polished resume as PDF and start applying to your dream jobs with confidence.", gradient: "from-purple-600 to-pink-600" }
              ].map((item, idx) => (
                <div key={idx} className="text-center group">
                  <div className={`w-20 h-20 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg transform group-hover:rotate-6 transition-transform duration-300`}>
                    <span className="text-3xl font-bold text-white">{item.step}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-64 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-1/3 -right-64 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-purple-50 border border-purple-100 px-4 py-1.5 rounded-full mb-6 shadow-sm">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span className="text-purple-700 font-medium text-sm">New AI Superpowers</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                Next-Generation AI Tools
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                We've added powerful new features to help you land your dream job faster than ever.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-24">
              {[
                {
                  icon: Mail,
                  title: "AI Cover Letter Generator",
                  desc: "Instantly generate professional, tailored cover letters that match your resume to the job description. Choose from multiple tones and styles.",
                  color: "text-purple-600",
                  bg: "bg-purple-50",
                  border: "border-purple-100",
                  gradient: "from-purple-500 to-pink-500"
                },
                {
                  icon: Upload,
                  title: "Smart Resume Import",
                  desc: "Upload any existing resume (PDF, DOCX, or Image) and our AI with OCR vision will automatically extract and format your data perfectly.",
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                  border: "border-blue-100",
                  gradient: "from-blue-500 to-cyan-500"
                },
                {
                  icon: Target,
                  title: "Real-Time ATS Checker",
                  desc: "Get instant feedback on your resume's ATS compatibility. Our system scores your resume and suggests improvements to beat the bots.",
                  color: "text-green-600",
                  bg: "bg-green-50",
                  border: "border-green-100",
                  gradient: "from-green-500 to-emerald-500"
                }
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <Card key={idx} className={`relative overflow-hidden border ${feature.border} shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group bg-white/80 backdrop-blur-sm`}>
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700`}></div>
                    <CardContent className="p-8 relative z-10">
                      <div className={`w-16 h-16 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                        <Icon className={`w-8 h-8 ${feature.color}`} />
                      </div>
                      <h3 className="text-2xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                      <p className="text-slate-600 leading-relaxed text-lg">
                        {feature.desc}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">
                Everything You Need to Succeed
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white hover:-translate-y-1 group overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                <CardHeader className="pb-6 relative z-10">
                  <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 text-orange-600">
                    <Zap className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl mb-3 text-slate-900">Instant Preview</CardTitle>
                  <CardDescription className="text-slate-600 text-base leading-relaxed">
                    See your changes in real-time as you edit. Switch templates instantly without losing any data.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white hover:-translate-y-1 group overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                <CardHeader className="pb-6 relative z-10">
                  <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 text-indigo-600">
                    <Star className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl mb-3 text-slate-900">Expert Templates</CardTitle>
                  <CardDescription className="text-slate-600 text-base leading-relaxed">
                    Choose from a curated collection of professional, ATS-optimized templates designed by HR experts.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white hover:-translate-y-1 group overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                <CardHeader className="pb-6 relative z-10">
                  <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 text-teal-600">
                    <Briefcase className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl mb-3 text-slate-900">Job Tracker</CardTitle>
                  <CardDescription className="text-slate-600 text-base leading-relaxed">
                    Keep track of all your applications, interviews, and offers in one organized dashboard.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Build Your Perfect Resume?
            </h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
              Join thousands of professionals who've landed their dream jobs with our AI-powered resume builder.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="text-lg px-10 py-6 bg-white text-slate-900 hover:bg-blue-50 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 rounded-full font-bold"
                onClick={handleQuickStart}
              >
                <Sparkles className="mr-3 w-5 h-5 text-blue-600" />
                Start From Scratch
                <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <TemplateShowcase />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                Trusted by Professionals Worldwide
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Join thousands who have successfully landed their dream jobs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Sarah Johnson", role: "Software Engineer", initial: "SJ", bg: "from-blue-500 to-purple-500", quote: "VitaBuilder helped me create a professional resume in under 15 minutes. The ATS optimization feature gave me confidence that my resume would actually be seen by recruiters." },
                { name: "Michael Ross", role: "Marketing Director", initial: "MR", bg: "from-teal-500 to-green-500", quote: "I love the clean, modern templates. I got three interview calls within a week of using my new resume. The import feature was a lifesaver!" },
                { name: "Emily Liu", role: "Product Manager", initial: "EL", bg: "from-orange-500 to-red-500", quote: "The AI suggestions helped me phrase my achievements much better than I could have on my own. Highly recommended for anyone looking to upgrade their career." }
              ].map((testimonial, idx) => (
                <Card key={idx} className="border-slate-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-slate-50/50">
                  <CardContent className="pt-8 p-8">
                    <div className="flex items-center mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-700 mb-8 leading-relaxed italic">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center">
                      <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.bg} rounded-full flex items-center justify-center mr-4 shadow-md`}>
                        <span className="text-white font-bold text-sm">{testimonial.initial}</span>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{testimonial.name}</p>
                        <p className="text-sm text-slate-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ResumeImportDialog
        isOpen={showImportDialog}
        onClose={() => setShowImportDialog(false)}
        onImport={handleImportResume}
      />
    </div>
  );
};

export default Index;