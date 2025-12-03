import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useProfile } from '@/hooks/useProfile';
import { useResumes } from '@/hooks/useResumes';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { ResumeSettingsDialog } from "@/components/resume/ResumeSettingsDialog";
import { CoverLetterGenerator } from "@/components/resume/CoverLetterGenerator";
import {
  FileText,
  Plus,
  Eye,
  Edit,
  Trash2,
  User,
  Calendar,
  Clock,
  TrendingUp,
  Sparkles,
  Briefcase,
  Mail
} from 'lucide-react';
import { format } from 'date-fns';
import { calculateATSScore } from '@/utils/atsChecker';
import Header from '@/components/layout/Header';
import { SEO } from '@/components/SEO';

export default function Dashboard() {
  const { user } = useAuth();
  const { profile, loading: profileLoading, updateProfile } = useProfile();
  const { resumes, loading: resumesLoading, deleteResume, updateResume } = useResumes();
  const navigate = useNavigate();
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ full_name: '', email: '' });
  const [selectedResumeForSettings, setSelectedResumeForSettings] = useState<any>(null);
  const [showCoverLetterDialog, setShowCoverLetterDialog] = useState(false);
  const [selectedResumeForCoverLetter, setSelectedResumeForCoverLetter] = useState<any>(null);

  useEffect(() => {
    if (profile) {
      setProfileForm({
        full_name: profile.full_name || '',
        email: profile.email || ''
      });
    }
  }, [profile]);

  const handleProfileUpdate = async () => {
    await updateProfile(profileForm);
    setEditingProfile(false);
  };

  const handleCreateResume = () => {
    navigate('/');
  };

  const handleViewResume = (resume: any) => {
    // Navigate to resume builder with loaded data
    navigate('/resume-builder', { state: { resumeData: resume.resume_data, template: resume.template_type, resumeId: resume.id } });
  };

  const handleGenerateCoverLetter = (resume: any) => {
    setSelectedResumeForCoverLetter(resume.resume_data);
    setShowCoverLetterDialog(true);
  };

  const getATSColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getATSBadge = (score: number) => {
    if (score >= 80) return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Excellent</Badge>;
    if (score >= 60) return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Good</Badge>;
    return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Needs Work</Badge>;
  };

  if (profileLoading || resumesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <SEO title="Dashboard" description="Manage your resumes and profile" />
      <Header />
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-slate-600 mt-1">Welcome back, <span className="font-semibold text-slate-800">{profile?.full_name || user?.email}</span></p>
          </div>
          <Button onClick={handleCreateResume} className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all rounded-full px-6">
            <Plus className="w-4 h-4 mr-2" />
            Create New Resume
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Quick Access Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group" onClick={() => navigate('/job-tracker')}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Briefcase className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Job Application Tracker</h3>
                <p className="text-sm text-slate-600">Organize your job search, track applications, and compare offers.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group" onClick={() => navigate('/ats-checker')}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors">ATS Resume Checker</h3>
                <p className="text-sm text-slate-600">Analyze your resume against job descriptions to improve your score.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="resumes" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 max-w-md bg-slate-100 p-1 rounded-xl">
            <TabsTrigger value="resumes" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium">My Resumes</TabsTrigger>
            <TabsTrigger value="profile" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm font-medium">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="resumes" className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Total Resumes</CardTitle>
                  <FileText className="h-4 w-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">{resumes.length}</div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Average ATS Score</CardTitle>
                  <TrendingUp className="h-4 w-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    {resumes.length > 0
                      ? Math.round(resumes.reduce((acc, resume) => acc + (resume.ats_score || calculateATSScore(resume.resume_data).score), 0) / resumes.length)
                      : 0
                    }%
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Days Until Cleanup</CardTitle>
                  <Clock className="h-4 w-4 text-slate-400" />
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

            {/* Resumes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => {
                // Use stored ATS score or calculate if not available
                const atsScore = resume.ats_score || calculateATSScore(resume.resume_data).score;
                const daysLeft = Math.ceil((new Date(resume.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

                return (
                  <Card key={resume.id} className="group hover:shadow-xl transition-all duration-300 border-slate-200 overflow-hidden">
                    <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0 mr-2">
                          <CardTitle className="text-lg font-bold text-slate-900 truncate" title={resume.title}>{resume.title}</CardTitle>
                          <CardDescription className="capitalize text-slate-500 text-xs mt-1">
                            {resume.template_type.replace('_', ' ')} Template
                          </CardDescription>
                        </div>
                        {getATSBadge(atsScore)}
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-6 pt-6">
                      {/* ATS Score */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-600">ATS Score</span>
                          <span className={`text-sm font-bold ${getATSColor(atsScore)}`}>
                            {atsScore}%
                          </span>
                        </div>
                        <Progress value={atsScore} className="h-2 bg-slate-100" />
                      </div>

                      {/* Dates */}
                      <div className="text-xs text-slate-500 space-y-2">
                        <div className="flex items-center">
                          <Calendar className="w-3.5 h-3.5 mr-2 text-slate-400" />
                          Created: {format(new Date(resume.created_at), 'MMM dd, yyyy')}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-3.5 h-3.5 mr-2 text-slate-400" />
                          Expires in: <span className={daysLeft < 3 ? "text-red-500 font-bold ml-1" : "ml-1"}>{daysLeft} days</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-2">
                        <Button
                          size="sm"
                          className="flex-1 bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-100 hover:border-blue-200 shadow-none"
                          variant="outline"
                          onClick={() => handleViewResume(resume)}
                        >
                          <Eye className="w-3.5 h-3.5 mr-1.5" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 border-purple-200 text-purple-700 hover:bg-purple-50 hover:text-purple-800"
                          onClick={() => handleGenerateCoverLetter(resume)}
                          title="Generate AI Cover Letter"
                        >
                          <Mail className="w-3.5 h-3.5 mr-1.5" />
                          Cover Letter
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-slate-200 text-slate-600 hover:bg-slate-50"
                          onClick={() => setSelectedResumeForSettings(resume)}
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-slate-200 text-red-600 hover:bg-red-50 hover:border-red-100 hover:text-red-700"
                          onClick={() => deleteResume(resume.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}

              {resumes.length === 0 && (
                <Card className="col-span-full border-dashed border-2 border-slate-200 bg-slate-50/50">
                  <CardContent className="flex flex-col items-center justify-center py-16">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                      <FileText className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No resumes yet</h3>
                    <p className="text-slate-500 mb-6 text-center max-w-md">
                      Create your first resume to get started with professional templates and ATS optimization.
                    </p>
                    <Button onClick={handleCreateResume} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Resume
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="profile">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-slate-900">
                  <User className="w-5 h-5 mr-2 text-slate-500" />
                  Profile Information
                </CardTitle>
                <CardDescription className="text-slate-500">
                  Manage your account details and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 max-w-xl">
                {editingProfile ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="full_name" className="text-slate-700">Full Name</Label>
                      <Input
                        id="full_name"
                        value={profileForm.full_name}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, full_name: e.target.value }))}
                        className="bg-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-700">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                        className="bg-white"
                      />
                    </div>
                    <div className="flex gap-3 pt-2">
                      <Button onClick={handleProfileUpdate} className="bg-slate-900 text-white hover:bg-slate-800">Save Changes</Button>
                      <Button variant="outline" onClick={() => setEditingProfile(false)} className="border-slate-200">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Full Name</Label>
                        <p className="text-base font-medium text-slate-900">{profile?.full_name || 'Not set'}</p>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Email</Label>
                        <p className="text-base font-medium text-slate-900">{profile?.email || user?.email}</p>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Member Since</Label>
                        <p className="text-base font-medium text-slate-900">
                          {profile?.created_at ? format(new Date(profile.created_at), 'MMMM dd, yyyy') : 'Unknown'}
                        </p>
                      </div>
                    </div>
                    <div className="pt-2">
                      <Button onClick={() => setEditingProfile(true)} variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-50">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <ResumeSettingsDialog
        isOpen={!!selectedResumeForSettings}
        onClose={() => setSelectedResumeForSettings(null)}
        resume={selectedResumeForSettings}
        onUpdate={(id, updates) => updateResume(id, updates as any)}
        onDelete={deleteResume}
        onPreview={handleViewResume}
      />

      <CoverLetterGenerator
        isOpen={showCoverLetterDialog}
        onClose={() => setShowCoverLetterDialog(false)}
        resumeData={selectedResumeForCoverLetter}
      />
    </div>
  );
}