import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { FileQuestion } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <SEO title="Page Not Found" description="The page you are looking for does not exist." />
      <Header />
      <div className="flex items-center justify-center" style={{ minHeight: 'calc(100vh - 80px)' }}>
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileQuestion className="w-12 h-12 text-slate-400" />
          </div>
          <h1 className="text-6xl font-bold mb-4 text-slate-900">404</h1>
          <p className="text-xl text-slate-600 mb-8">Oops! The page you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/')} className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all">
            Return to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
