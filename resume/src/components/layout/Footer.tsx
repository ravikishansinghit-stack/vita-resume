import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white mb-4">VitaBuilder</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Empowering professionals to build career-defining resumes with the power of AI and beautiful design.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Product</h4>
                        <ul className="space-y-3">
                            <li><Link to="/resume-builder" className="hover:text-blue-400 transition-colors">Resume Builder</Link></li>
                            <li><Link to="/templates" className="hover:text-blue-400 transition-colors">Templates</Link></li>
                            <li><Link to="/examples" className="hover:text-blue-400 transition-colors">Examples</Link></li>
                            <li><Link to="/pricing" className="hover:text-blue-400 transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Resources</h4>
                        <ul className="space-y-3">
                            <li><Link to="/blog" className="hover:text-blue-400 transition-colors">Career Blog</Link></li>
                            <li><Link to="/help" className="hover:text-blue-400 transition-colors">Help Center</Link></li>
                            <li><Link to="/ats-checker" className="hover:text-blue-400 transition-colors">ATS Checker</Link></li>
                            <li><Link to="/interview-prep" className="hover:text-blue-400 transition-colors">Interview Prep</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Contact</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center"><Mail className="w-4 h-4 mr-2" /> support@vitabuilder.com</li>
                            <li>123 Career Ave, Suite 100<br />San Francisco, CA 94105</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} VitaBuilder. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-6 mt-4 md:mt-0 text-sm">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        <span className="flex items-center text-slate-500">
                            Made with <Heart className="w-3 h-3 mx-1 text-red-500 fill-current" /> for job seekers
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
