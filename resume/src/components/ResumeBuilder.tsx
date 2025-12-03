import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, FileText, User, Briefcase, GraduationCap, Wrench, Eye, Share2, Link, TrendingUp, Sparkles, Award, Globe } from "lucide-react";
import { generatePDF } from "@/utils/puppeteerPdfGenerator";
import { triggerSuccessConfetti } from "@/utils/confetti";
import { supabase } from "@/integrations/supabase/client";
import PersonalInfoForm from "./forms/PersonalInfoForm";
import ExperienceForm from "./forms/ExperienceForm";
import EducationForm from "./forms/EducationForm";
import SkillsForm from "./forms/SkillsForm";
import ProjectsForm from "./forms/ProjectsForm";
import CertificationsForm from "./forms/CertificationsForm";
import LanguagesForm from "./forms/LanguagesForm";
import ResumePreview from "./ResumePreview";
import ATSScoreBar from "./ats/ATSScoreBar";
import AuthGateModal from "./auth/AuthGateModal";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from '@/components/auth/AuthProvider';
import { useResumes } from '@/hooks/useResumes';
import ATSCheckStep from "./ats/ATSCheckStep";

export const PREVIEW_STEP_INDEX = 8;

interface ResumeBuilderProps {
  onBack: () => void;
  initialData?: any;
  resumeId?: string | null;
  initialStep?: number;
}

const ResumeBuilder = ({ onBack, initialData, resumeId, initialStep = 0 }: ResumeBuilderProps) => {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const [resumeData, setResumeData] = useState(initialData || {
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedIn: '',
      portfolio: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: []
  });

  const [selectedTemplate, setSelectedTemplate] = useState('plainaccounting');
  const [activeResumeId, setActiveResumeId] = useState<string | null>(resumeId || null);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');
  const [lastSavedData, setLastSavedData] = useState<string>('');
  const isCreatingRef = useRef(false);

  const { toast } = useToast();
  const { user } = useAuth();
  const { saveResume, updateResume } = useResumes();
  const navigate = useNavigate();

  // Auth gate modal state
  const [authGateOpen, setAuthGateOpen] = useState(false);
  const [authGateFeature, setAuthGateFeature] = useState<'download' | 'share' | 'ats' | 'save'>('download');

  const steps = [
    {
      id: 'personal',
      title: 'Personal Info',
      icon: User,
      component: PersonalInfoForm,
      description: 'Basic contact information'
    },
    {
      id: 'experience',
      title: 'Experience',
      icon: Briefcase,
      component: ExperienceForm,
      description: 'Work history and achievements'
    },
    {
      id: 'education',
      title: 'Education',
      icon: GraduationCap,
      component: EducationForm,
      description: 'Educational background'
    },
    {
      id: 'skills',
      title: 'Skills',
      icon: Wrench,
      component: SkillsForm,
      description: 'Technical and soft skills'
    },
    {
      id: 'projects',
      title: 'Projects',
      icon: FileText,
      component: ProjectsForm,
      description: 'Portfolio and key projects'
    },
    {
      id: 'certifications',
      title: 'Certifications',
      icon: Award,
      component: CertificationsForm,
      description: 'Licenses and certificates'
    },
    {
      id: 'languages',
      title: 'Languages',
      icon: Globe,
      component: LanguagesForm,
      description: 'Languages you speak'
    },
    {
      id: 'ats-check',
      title: 'ATS Check',
      icon: TrendingUp,
      component: ATSCheckStep,
      description: 'Analyze your resume for ATS compatibility'
    },
    {
      id: 'preview',
      title: 'Preview',
      icon: Eye,
      component: ResumePreview,
      description: 'Review and download'
    }
  ];

  // Load initial data if provided
  useEffect(() => {
    if (initialData) {
      console.log('Loading initial data into ResumeBuilder:', initialData);
      setResumeData(prevData => ({
        ...prevData,
        ...initialData
      }));
      setLastSavedData(JSON.stringify(initialData));
      if (initialData.template_type) {
        setSelectedTemplate(initialData.template_type);
      }
    }
  }, [initialData]);

  // Sync current step with initialStep prop (for navigation from ATS suggestions)
  useEffect(() => {
    if (initialStep !== undefined) {
      setCurrentStep(initialStep);
    }
  }, [initialStep]);

  // Fetch default template from system settings
  useEffect(() => {
    const loadDefaultTemplate = async () => {
      if (!initialData?.template_type) {
        try {
          const { data } = await supabase
            .from('system_settings')
            .select('value')
            .eq('key', 'default_template')
            .maybeSingle();

          if (data) {
            setSelectedTemplate(data.value);
          }
        } catch (error) {
          console.error('Error loading default template:', error);
        }
      }
    };

    loadDefaultTemplate();
  }, [initialData]);

  // Calculate completed steps based on data
  useEffect(() => {
    const newCompletedSteps = new Set<number>();

    // 0: Personal Info
    if (resumeData.personalInfo.fullName && resumeData.personalInfo.email) {
      newCompletedSteps.add(0);
    }

    // 1: Experience
    if (resumeData.experience.length > 0) {
      newCompletedSteps.add(1);
    }

    // 2: Education
    if (resumeData.education.length > 0) {
      newCompletedSteps.add(2);
    }

    // 3: Skills
    if (resumeData.skills.length > 0) {
      newCompletedSteps.add(3);
    }

    // 4: Projects
    if (resumeData.projects.length > 0) {
      newCompletedSteps.add(4);
    }

    // 5: Certifications
    if (resumeData.certifications && resumeData.certifications.length > 0) {
      newCompletedSteps.add(5);
    }

    // 6: Languages
    if (resumeData.languages && resumeData.languages.length > 0) {
      newCompletedSteps.add(6);
    }

    setCompletedSteps(newCompletedSteps);
  }, [resumeData]);

  // Auto-save effect
  useEffect(() => {
    const saveData = async () => {
      if (!user) return;

      const currentDataString = JSON.stringify({ data: resumeData, template: selectedTemplate });
      if (currentDataString === lastSavedData) return;

      setSaveStatus('saving');

      try {
        const title = resumeData.personalInfo?.fullName
          ? `${resumeData.personalInfo.fullName} Resume`
          : 'My Resume';

        if (activeResumeId) {
          await updateResume(activeResumeId, {
            title,
            resume_data: resumeData,
            template_type: selectedTemplate
          }, true); // Silent mode for auto-save
          setLastSavedData(currentDataString);
          setSaveStatus('saved');
        } else {
          if (isCreatingRef.current) return;
          isCreatingRef.current = true;

          const newResume = await saveResume(resumeData, title, selectedTemplate);
          if (newResume) {
            setActiveResumeId(newResume.id);
            setLastSavedData(currentDataString);
            setSaveStatus('saved');
          }
          isCreatingRef.current = false;
        }
      } catch (error) {
        console.error('Auto-save error:', error);
        setSaveStatus('error');
      }
    };

    const timer = setTimeout(saveData, 2000);
    return () => clearTimeout(timer);
  }, [resumeData, selectedTemplate, activeResumeId, user, lastSavedData, updateResume, saveResume]);

  const updateResumeData = (sectionOrData: string | { skills: string[] }, data?: any) => {
    if (typeof sectionOrData === 'string') {
      if (sectionOrData === 'template') {
        setSelectedTemplate(data);
        return;
      }
      // Handle section and data update
      setResumeData(prev => ({
        ...prev,
        [sectionOrData]: data
      }));
    } else {
      // Handle direct data update (for SkillsForm)
      setResumeData(prev => ({
        ...prev,
        skills: sectionOrData.skills
      }));
    }

  };


  const handleNext = () => {
    // Check if user is trying to move past Personal Info (step 0) without being logged in
    if (!user && currentStep === 0) {
      toast({
        title: "Account Required",
        description: "Please create a free account to continue building your resume.",
        variant: "default"
      });
      setAuthGateFeature('save');
      setAuthGateOpen(true);
      return;
    }

    if (currentStep < steps.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      setCompletedSteps(prev => new Set([...prev, currentStep]));
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepIndex: number) => {
    // Allow clicking on Personal Info (step 0) without authentication
    // But require authentication for any other step
    if (!user && stepIndex > 0) {
      toast({
        title: "Account Required",
        description: "Please create a free account to access all resume sections.",
        variant: "default"
      });
      setAuthGateFeature('save');
      setAuthGateOpen(true);
      return;
    }

    setCurrentStep(stepIndex);
  };

  // Manual save removed in favor of auto-save

  const handleShare = async () => {
    // Check authentication first
    if (!user) {
      setAuthGateFeature('share');
      setAuthGateOpen(true);
      return;
    }

    if (!activeResumeId) {
      toast({
        title: "Cannot Share",
        description: "Please save your resume first before sharing.",
        variant: "destructive"
      });
      return;
    }

    try {
      const shareUrl = `${window.location.origin}/resume/${activeResumeId}`;
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link Copied!",
        description: "Share link has been copied to clipboard"
      });
    } catch (error) {
      console.error('Failed to copy link:', error);
      toast({
        title: "Error",
        description: "Failed to copy link to clipboard",
        variant: "destructive"
      });
    }
  };

  // handleATSAnalysis removed

  const CurrentStepComponent = steps[currentStep].component;
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;
  const isPreviewStep = currentStep === steps.length - 1;

  // Full screen layout for preview step
  if (isPreviewStep) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
        {/* Minimal Header for Preview */}
        <header className="bg-white border-b border-slate-200 flex-shrink-0 sticky top-0 z-50">
          <div className="px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:bg-slate-100">
                <ArrowLeft className="w-4 h-4" />
                <span>Exit</span>
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h1 className="text-lg font-bold text-slate-900">Resume Builder</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center px-3 py-1 text-sm text-slate-500 bg-slate-50 rounded-full border border-slate-200">
                {saveStatus === 'saving' && <span className="flex items-center"><div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse" />Saving...</span>}
                {saveStatus === 'saved' && <span className="flex items-center"><div className="w-2 h-2 bg-green-400 rounded-full mr-2" />Saved</span>}
                {saveStatus === 'error' && <span className="flex items-center text-red-500"><div className="w-2 h-2 bg-red-400 rounded-full mr-2" />Error</span>}
              </div>
              {user && activeResumeId && (
                <Button variant="outline" size="sm" onClick={handleShare} className="border-slate-200 text-slate-700 hover:bg-slate-50">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              )}
              {/* ATS Button removed as it is now a step */}
              <Button
                variant="outline"
                size="sm"
                className="bg-slate-900 text-white hover:bg-slate-800 border-0"
                onClick={async () => {
                  if (!user) {
                    setAuthGateFeature('download');
                    setAuthGateOpen(true);
                    return;
                  }
                  try {
                    await generatePDF();
                    triggerSuccessConfetti();
                    toast({
                      title: "Success",
                      description: "Resume downloaded successfully!",
                    });
                  } catch (error) {
                    console.error('PDF generation failed:', error);
                    toast({
                      title: "Error",
                      description: "Could not generate PDF. Please try again.",
                      variant: "destructive"
                    });
                  }
                }}
              >
                <FileText className="w-4 h-4 mr-2" />
                Download PDF
              </Button>

              <div className="text-xs text-slate-400 font-medium">
                Step {currentStep + 1} of {steps.length}
              </div>
            </div>
          </div>
        </header>

        {/* Progress Bar */}
        <div className="bg-white border-b border-slate-200">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === currentStep;
                const isCompleted = completedSteps.has(index);

                return (
                  <div key={step.id} className="flex items-center">
                    <div
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all cursor-pointer ${isActive
                        ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm'
                        : isCompleted
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-transparent'
                        }`}
                      onClick={() => handleStepClick(index)}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="font-medium text-sm">{step.title}</span>
                      {isCompleted && (
                        <span className="text-green-600">✓</span>
                      )}
                    </div>
                    {index < steps.length - 1 && (
                      <ArrowRight className="w-4 h-4 mx-2 text-slate-300" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ATS Score Bar */}
        <ATSScoreBar resumeData={resumeData} />

        {/* Full Screen Preview */}
        <div className="flex-1 overflow-hidden bg-slate-50">
          <CurrentStepComponent
            data={resumeData}
            onUpdate={updateResumeData}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isLastStep={isLastStep}
            isFirstStep={isFirstStep}
            completedSteps={completedSteps}
            templateName={selectedTemplate}
          />
        </div>
      </div>
    );
  }

  // Regular builder layout for other steps
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2 text-slate-600 hover:bg-slate-100">
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h1 className="text-xl font-bold text-slate-900">Resume Builder</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center px-3 py-1 text-sm text-slate-500 bg-slate-50 rounded-full border border-slate-200">
                {saveStatus === 'saving' && <span className="flex items-center"><div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse" />Saving...</span>}
                {saveStatus === 'saved' && <span className="flex items-center"><div className="w-2 h-2 bg-green-400 rounded-full mr-2" />Saved</span>}
                {saveStatus === 'error' && <span className="flex items-center text-red-500"><div className="w-2 h-2 bg-red-400 rounded-full mr-2" />Error</span>}
              </div>
              {/* ATS Button removed */}

              <div className="text-sm text-slate-500 font-medium">
                Step {currentStep + 1} of {steps.length}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStep;
              const isCompleted = completedSteps.has(index);

              return (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all cursor-pointer ${isActive
                      ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm'
                      : isCompleted
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-transparent'
                      }`}
                    onClick={() => handleStepClick(index)}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium text-sm">{step.title}</span>
                    {isCompleted && (
                      <span className="text-green-600">✓</span>
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="w-4 h-4 mx-2 text-slate-300" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ATS Score Bar */}
      <ATSScoreBar resumeData={resumeData} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-xl border-slate-200">
            <CardHeader className="border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white">
                    {/* Assuming CurrentStepIcon is defined elsewhere or should be steps[currentStep].icon */}
                    {(() => {
                      const CurrentStepIcon = steps[currentStep].icon;
                      return <CurrentStepIcon className="w-6 h-6" />;
                    })()}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">{steps[currentStep].title}</h2>
                    <p className="text-sm text-slate-500 font-normal mt-1">{steps[currentStep].description}</p>
                  </div>
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <CurrentStepComponent
                data={resumeData}
                onUpdate={updateResumeData}
                onNext={handleNext}
                onPrevious={handlePrevious}
                isLastStep={isLastStep}
                isFirstStep={isFirstStep}
                completedSteps={completedSteps}
                templateName={selectedTemplate}
                resumeId={activeResumeId}
              />
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Auth Gate Modal */}
      <AuthGateModal
        isOpen={authGateOpen}
        onClose={() => setAuthGateOpen(false)}
        feature={authGateFeature}
      />
    </div>
  );
};

export default ResumeBuilder;
