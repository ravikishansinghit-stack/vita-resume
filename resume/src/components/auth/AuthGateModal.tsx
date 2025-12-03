import { useNavigate } from 'react-router-dom';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Lock, Sparkles, Check } from 'lucide-react';

interface AuthGateModalProps {
    isOpen: boolean;
    onClose: () => void;
    feature: 'download' | 'share' | 'ats' | 'save';
}

const featureDetails = {
    download: {
        title: 'Download Your Resume',
        description: 'Create a free account to download your resume as a PDF',
        icon: '📥',
    },
    share: {
        title: 'Share Your Resume',
        description: 'Create a free account to share your resume with others',
        icon: '🔗',
    },
    ats: {
        title: 'Check ATS Score',
        description: 'Create a free account to analyze your resume with our ATS checker',
        icon: '📊',
    },
    save: {
        title: 'Save Your Resume',
        description: 'Create a free account to save and manage your resumes',
        icon: '💾',
    },
};

const AuthGateModal = ({ isOpen, onClose, feature }: AuthGateModalProps) => {
    const navigate = useNavigate();
    const details = featureDetails[feature];

    const handleSignUp = () => {
        navigate('/auth');
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl mb-4">
                        {details.icon}
                    </div>
                    <DialogTitle className="text-2xl text-center">{details.title}</DialogTitle>
                    <DialogDescription className="text-center text-base pt-2">
                        {details.description}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                        <h4 className="font-semibold text-slate-900 text-sm">Free Account Benefits:</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>Download unlimited resumes as PDF</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>Save and manage multiple resumes</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>Get ATS score and optimization tips</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>Share resumes with unique links</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>Access to 50+ professional templates</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>AI-powered writing assistance</span>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-3">
                        <Button
                            onClick={handleSignUp}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all h-11"
                        >
                            <Sparkles className="w-4 h-4 mr-2" />
                            Create Free Account
                        </Button>
                        <Button
                            onClick={onClose}
                            variant="outline"
                            className="w-full border-slate-200 text-slate-700 hover:bg-slate-50"
                        >
                            Continue Editing
                        </Button>
                    </div>

                    <p className="text-xs text-center text-slate-500">
                        Already have an account?{' '}
                        <button
                            onClick={handleSignUp}
                            className="text-blue-600 hover:underline font-medium"
                        >
                            Sign in
                        </button>
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AuthGateModal;
