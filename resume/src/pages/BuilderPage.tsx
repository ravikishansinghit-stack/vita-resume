import ResumeBuilder from "@/components/ResumeBuilder";
import { useNavigate, useLocation } from "react-router-dom";

const BuilderPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { resumeData, initialStep, resumeId } = location.state || {};

    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
            <ResumeBuilder
                onBack={() => navigate('/')}
                initialData={resumeData}
                initialStep={initialStep}
                resumeId={resumeId}
            />
        </div>
    );
};

export default BuilderPage;
