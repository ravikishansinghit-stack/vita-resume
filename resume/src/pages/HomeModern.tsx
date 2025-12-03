import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
    ArrowRight, CheckCircle, Star, Users, FileText, Sparkles, Zap, Shield, Globe,
    Upload, Brain, Rocket, Layout, ChevronRight, MousePointerClick, Award, Briefcase,
    Wand2, Download, Share2, User, GraduationCap, Palette, Lock, Check, Search, Mail, Target
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ResumeImportDialog } from "@/components/resume/ResumeImportDialog";
import { SEO } from '@/components/SEO';
import TemplateShowcase from "@/components/TemplateShowcase";
import PlainAccountingTemplate from "@/components/templates/PlainAccountingTemplate";

const HomeModern = () => {
    const navigate = useNavigate();
    const [showImportDialog, setShowImportDialog] = useState(false);
    const containerRef = useRef(null);
    const featuresRef = useRef(null);
    const stepsRef = useRef(null);

    // Workflow Animation State
    const [workflowStep, setWorkflowStep] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setWorkflowStep((prev) => (prev + 1) % 6);
        }, 5000); // Change step every 5 seconds for more time to see details
        return () => clearInterval(timer);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const { scrollYProgress: featuresScrollProgress } = useScroll({
        target: featuresRef,
        offset: ["start end", "end start"]
    });

    const { scrollYProgress: stepsScrollProgress } = useScroll({
        target: stepsRef,
        offset: ["start end", "end start"]
    });

    // Parallax for Steps Section
    const stepsY = useTransform(stepsScrollProgress, [0, 1], [100, -100]);
    const stepsRotate = useTransform(stepsScrollProgress, [0.2, 0.8], [-5, 5]);
    const lineProgress = useTransform(stepsScrollProgress, [0.25, 0.6], [0, 1]);

    // Staggered parallax for steps cards
    const step1Y = useTransform(stepsScrollProgress, [0, 1], [0, -50]);
    const step2Y = useTransform(stepsScrollProgress, [0, 1], [30, -20]);
    const step3Y = useTransform(stepsScrollProgress, [0, 1], [60, 10]);

    // Horizontal Scroll for Features
    const featuresX = useTransform(featuresScrollProgress, [0, 0.9], ["5%", "-70%"]);

    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const handleQuickStart = () => {
        navigate('/resume-builder');
    };

    // Parallax effects for Hero
    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    // Demo resume data for the anatomy section
    const demoResumeData = {
        personalInfo: {
            fullName: "Sarah Johnson",
            email: "sarah.johnson@email.com",
            phone: "+1 (555) 987-6543",
            location: "New York, NY",
            linkedin: "linkedin.com/in/sarahjohnson",
            portfolio: "sarahjohnson.com",
            summary: "Detail-oriented CPA with 8+ years of experience in financial reporting, tax preparation, and audit management. Proven expertise in implementing cost-saving measures and ensuring regulatory compliance. Skilled in QuickBooks, SAP, and advanced Excel analytics."
        },
        experience: [
            {
                id: "1",
                company: "Global Finance Corp",
                position: "Senior Accountant",
                location: "New York, NY",
                startDate: "2020-03",
                endDate: "Present",
                current: true,
                description: "Managed month-end close process for $50M revenue division, reducing close time by 30%\nPrepared and analyzed financial statements in compliance with GAAP standards\nLed team of 3 junior accountants in quarterly audit preparations\nImplemented automated reconciliation system saving 15 hours per month\nCoordinated with external auditors for annual SOX compliance reviews"
            },
            {
                id: "2",
                company: "ABC Accounting Services",
                position: "Staff Accountant",
                location: "New York, NY",
                startDate: "2017-06",
                endDate: "2020-02",
                current: false,
                description: "Processed accounts payable and receivable for 50+ client accounts\nPrepared monthly financial reports and variance analysis\nAssisted in preparation of corporate tax returns (Form 1120)\nReconciled bank statements and general ledger accounts\nSupported annual budget planning and forecasting processes"
            }
        ],
        education: [
            {
                id: "1",
                school: "New York University",
                degree: "Master of Science",
                field: "Accounting",
                location: "New York, NY",
                startDate: "2013-09",
                endDate: "2015-05",
                gpa: "3.9"
            },
            {
                id: "2",
                school: "Rutgers University",
                degree: "Bachelor of Science",
                field: "Business Administration - Accounting",
                location: "New Brunswick, NJ",
                startDate: "2009-09",
                endDate: "2013-05",
                gpa: "3.7"
            }
        ],
        skills: [
            "Financial Reporting (GAAP)",
            "Tax Preparation",
            "QuickBooks",
            "SAP",
            "Microsoft Excel (Advanced)",
            "Audit & Compliance",
            "Account Reconciliation",
            "Budget Analysis",
            "Cost Accounting",
            "Financial Analysis",
            "Oracle Financials",
            "Accounts Payable/Receivable"
        ],
        certifications: [
            {
                id: "1",
                name: "Certified Public Accountant (CPA)",
                issuer: "New York State Board of Accountancy",
                date: "2016-08",
                description: "Licensed CPA in New York State"
            },
            {
                id: "2",
                name: "Certified Management Accountant (CMA)",
                issuer: "Institute of Management Accountants",
                date: "2019-03",
                description: "Professional certification in management accounting"
            }
        ]
    };

    return (
        <div ref={containerRef} className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
            <SEO
                title="VitaBuilder - AI Resume Builder & ATS Checker"
                description="Build professional resumes instantly with AI. Free ATS checker, cover letter generator, and job tracker. Get hired faster with VitaBuilder."
            />

            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 origin-left z-50"
                style={{ scaleX }}
            />

            <Header />

            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-white perspective-1000">
                {/* Crazy Animated Background Elements */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            y: [0, -50, 0],
                            x: [0, 30, 0],
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, 0]
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-200/30 rounded-full mix-blend-multiply filter blur-3xl"
                    />
                    <motion.div
                        animate={{
                            y: [0, 50, 0],
                            x: [0, -30, 0],
                            scale: [1, 1.2, 1],
                            rotate: [0, -5, 0]
                        }}
                        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                        className="absolute top-[10%] right-[-10%] w-[700px] h-[700px] bg-blue-200/30 rounded-full mix-blend-multiply filter blur-3xl"
                    />

                    {/* Floating 3D Shapes */}
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute opacity-20"
                            initial={{
                                x: Math.random() * window.innerWidth,
                                y: Math.random() * window.innerHeight,
                                rotate: 0
                            }}
                            animate={{
                                y: [0, -100, 0],
                                rotate: [0, 360],
                                scale: [1, 1.2, 1]
                            }}
                            transition={{
                                duration: 10 + Math.random() * 10,
                                repeat: Infinity,
                                ease: "linear",
                                delay: i * 2
                            }}
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                        >
                            {i % 2 === 0 ? (
                                <div className="w-16 h-16 border-4 border-blue-400 rounded-xl transform rotate-45" />
                            ) : (
                                <div className="w-12 h-12 bg-purple-400 rounded-full blur-sm" />
                            )}
                        </motion.div>
                    ))}
                </div>

                <div className="container mx-auto px-4 z-10 relative">
                    <motion.div
                        style={{
                            y: heroY,
                            opacity: heroOpacity,
                            rotateX: useTransform(scrollYProgress, [0, 0.2], [0, 45]),
                            scale: useTransform(scrollYProgress, [0, 0.2], [1, 0.8]),
                        }}
                        className="max-w-5xl mx-auto text-center mb-16 transform-style-3d"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: -20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
                            className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-blue-100 px-4 py-2 rounded-full mb-8 shadow-sm hover:shadow-md transition-all cursor-default hover:scale-105 hover:rotate-1"
                        >
                            <img src="/tarp-logo.png" alt="Logo" className="w-5 h-5 object-contain" />
                            <span className="text-slate-800 font-medium text-sm">AI-Powered Resume Builder</span>
                        </motion.div>

                        <div className="overflow-hidden mb-8">
                            <motion.h1
                                className="text-6xl md:text-8xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
                            >
                                <motion.div
                                    initial={{ y: 100, rotate: 10, opacity: 0 }}
                                    animate={{ y: 0, rotate: 0, opacity: 1 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="inline-block"
                                >
                                    Build a Resume That
                                </motion.div>
                                <br />
                                <motion.span
                                    initial={{ scale: 0.5, opacity: 0, filter: "blur(10px)" }}
                                    animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                                    transition={{ delay: 0.4, duration: 0.8, type: "spring", bounce: 0.5 }}
                                    className="inline-block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient-x pb-2"
                                >
                                    Gets You Hired
                                </motion.span>
                            </motion.h1>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
                        >
                            Create professional, ATS-friendly resumes in minutes with our intelligent builder.
                            Stand out from the competition and land your dream job faster.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
                        >
                            <motion.div
                                whileHover={{ scale: 1.05, rotate: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    size="lg"
                                    className="h-16 px-10 text-xl rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 group relative overflow-hidden"
                                    onClick={handleQuickStart}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <span className="relative flex items-center">
                                        <Rocket className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                                        Start Building Now
                                    </span>
                                </Button>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05, rotate: 2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="h-16 px-10 text-xl rounded-full border-2 border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700 transition-all duration-300"
                                    onClick={() => setShowImportDialog(true)}
                                >
                                    <Upload className="mr-3 w-6 h-6" />
                                    Import Resume
                                </Button>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Enhanced Workflow Animation Preview */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="relative mx-auto max-w-5xl"
                    >
                        <div className="relative rounded-2xl bg-slate-900/5 p-2 ring-1 ring-inset ring-slate-900/10 lg:rounded-3xl lg:p-4 backdrop-blur-3xl">
                            <div className="relative rounded-xl bg-white shadow-2xl ring-1 ring-slate-900/5 overflow-hidden aspect-[16/10] md:aspect-[16/9] flex flex-col">
                                {/* Browser Header */}
                                <div className="flex items-center border-b border-slate-100 bg-slate-50/80 px-4 py-3 backdrop-blur-sm z-20">
                                    <div className="flex space-x-2">
                                        <div className="h-3 w-3 rounded-full bg-red-400" />
                                        <div className="h-3 w-3 rounded-full bg-amber-400" />
                                        <div className="h-3 w-3 rounded-full bg-green-400" />
                                    </div>
                                    <div className="mx-auto flex items-center space-x-2 rounded-md bg-white px-3 py-1.5 shadow-sm ring-1 ring-slate-200 w-2/3 transition-all duration-500">
                                        {workflowStep === 0 && <Layout className="w-3 h-3 text-blue-500" />}
                                        {workflowStep === 1 && <User className="w-3 h-3 text-indigo-500" />}
                                        {workflowStep === 2 && <Brain className="w-3 h-3 text-purple-500" />}
                                        {workflowStep === 3 && <Palette className="w-3 h-3 text-pink-500" />}
                                        {workflowStep === 4 && <Shield className="w-3 h-3 text-green-500" />}
                                        {workflowStep === 5 && <CheckCircle className="w-3 h-3 text-green-500" />}

                                        <span className="text-xs font-medium text-slate-500 flex-1 text-center truncate">
                                            {workflowStep === 0 && "vitabuilder.com/templates"}
                                            {workflowStep === 1 && "vitabuilder.com/editor/details"}
                                            {workflowStep === 2 && "vitabuilder.com/editor/ai-writer"}
                                            {workflowStep === 3 && "vitabuilder.com/editor/customize"}
                                            {workflowStep === 4 && "vitabuilder.com/ats-check"}
                                            {workflowStep === 5 && "vitabuilder.com/success"}
                                        </span>
                                    </div>
                                </div>

                                {/* Main Content Area with AnimatePresence */}
                                <div className="flex-1 bg-slate-50 relative overflow-hidden">
                                    <AnimatePresence mode="wait">
                                        {/* Step 0: Visual Template Swipe */}
                                        {workflowStep === 0 && (
                                            <motion.div
                                                key="step0"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.5 }}
                                                className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100"
                                            >
                                                <h3 className="text-2xl font-bold text-slate-800 mb-8">Choose Your Look</h3>
                                                <div className="flex items-center justify-center gap-4 w-full perspective-1000">
                                                    {/* Left Card */}
                                                    <motion.div
                                                        initial={{ scale: 0.8, x: 50, opacity: 0.5, rotateY: -15 }}
                                                        animate={{ scale: 0.8, x: 0, opacity: 0.5, rotateY: 15 }}
                                                        className="w-40 h-56 bg-white rounded-lg shadow-md border border-slate-200 p-2 hidden md:block"
                                                    >
                                                        <div className="w-full h-full bg-slate-50 rounded" />
                                                    </motion.div>

                                                    {/* Center Card (Selected) */}
                                                    <motion.div
                                                        initial={{ scale: 0.8, y: 50, opacity: 0 }}
                                                        animate={{ scale: 1.1, y: 0, opacity: 1 }}
                                                        transition={{ type: "spring", duration: 0.8 }}
                                                        className="w-48 h-64 bg-white rounded-xl shadow-2xl border-2 border-blue-500 ring-4 ring-blue-500/20 p-3 z-10 relative"
                                                    >
                                                        <div className="w-full h-full bg-slate-50 rounded overflow-hidden flex flex-col gap-2">
                                                            <div className="h-12 bg-slate-200 w-full" />
                                                            <div className="flex-1 bg-slate-100 w-full p-2 space-y-2">
                                                                <div className="h-2 bg-slate-300 w-full" />
                                                                <div className="h-2 bg-slate-300 w-3/4" />
                                                                <div className="h-2 bg-slate-300 w-full" />
                                                            </div>
                                                        </div>
                                                        <motion.div
                                                            initial={{ scale: 0 }}
                                                            animate={{ scale: 1 }}
                                                            transition={{ delay: 0.5 }}
                                                            className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
                                                        >
                                                            Selected
                                                        </motion.div>
                                                    </motion.div>

                                                    {/* Right Card */}
                                                    <motion.div
                                                        initial={{ scale: 0.8, x: -50, opacity: 0.5, rotateY: 15 }}
                                                        animate={{ scale: 0.8, x: 0, opacity: 0.5, rotateY: -15 }}
                                                        className="w-40 h-56 bg-white rounded-lg shadow-md border border-slate-200 p-2 hidden md:block"
                                                    >
                                                        <div className="w-full h-full bg-slate-50 rounded" />
                                                    </motion.div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* Step 1: Smart Data Entry */}
                                        {workflowStep === 1 && (
                                            <motion.div
                                                key="step1"
                                                initial={{ opacity: 0, x: 50 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -50 }}
                                                transition={{ duration: 0.5 }}
                                                className="absolute inset-0 flex items-center justify-center bg-white"
                                            >
                                                <div className="w-full max-w-lg p-8">
                                                    <div className="text-center mb-8">
                                                        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                                            <User className="w-8 h-8 text-indigo-600" />
                                                        </div>
                                                        <h3 className="text-xl font-bold text-slate-900">Tailored for Every Role</h3>
                                                    </div>

                                                    <div className="space-y-6">

                                                        {/* Floating Roles */}
                                                        <div className="relative h-20 overflow-hidden">
                                                            <div className="flex flex-wrap justify-center gap-2">
                                                                {["Frontend Dev", "Backend Dev", "DevOps", "Student", "Product Manager", "Designer"].map((role, i) => (
                                                                    <motion.div
                                                                        key={i}
                                                                        initial={{ opacity: 0, scale: 0, y: 20 }}
                                                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                                                        transition={{ delay: 1.5 + (i * 0.1) }}
                                                                        className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium border border-slate-200"
                                                                    >
                                                                        {role}
                                                                    </motion.div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* Step 2: AI Writer */}
                                        {workflowStep === 2 && (
                                            <motion.div
                                                key="step2"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="absolute inset-0 flex items-center justify-center bg-slate-50"
                                            >
                                                <div className="w-full max-w-xl bg-white shadow-xl rounded-xl p-6 border border-slate-100">
                                                    <div className="flex items-center justify-between mb-6">
                                                        <h4 className="font-bold text-slate-800">Experience</h4>
                                                        <motion.button
                                                            whileTap={{ scale: 0.95 }}
                                                            className="flex items-center gap-2 bg-purple-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium shadow-lg shadow-purple-500/30"
                                                        >
                                                            <Sparkles className="w-4 h-4" />
                                                            Generate Points
                                                        </motion.button>
                                                    </div>

                                                    <div className="space-y-3">
                                                        {[1, 2, 3].map((i) => (
                                                            <motion.div
                                                                key={i}
                                                                initial={{ opacity: 0, x: -20, height: 0 }}
                                                                animate={{ opacity: 1, x: 0, height: "auto" }}
                                                                transition={{ delay: i * 0.6 }}
                                                                className="flex gap-3 p-3 rounded-lg bg-purple-50 border border-purple-100"
                                                            >
                                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                                                                <div className="space-y-2 w-full">
                                                                    <div className="h-2 bg-purple-200 rounded w-full" />
                                                                    <div className="h-2 bg-purple-200 rounded w-5/6" />
                                                                </div>
                                                            </motion.div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* Step 3: Real-time Customization */}
                                        {workflowStep === 3 && (
                                            <motion.div
                                                key="step3"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="absolute inset-0 flex items-center justify-center bg-slate-100"
                                            >
                                                <div className="flex gap-8 items-center">
                                                    {/* Color Picker */}
                                                    <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-200 space-y-4">
                                                        <div className="text-sm font-bold text-slate-700">Accent Color</div>
                                                        <div className="grid grid-cols-2 gap-3">
                                                            {['bg-blue-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500'].map((color, i) => (
                                                                <motion.div
                                                                    key={i}
                                                                    animate={{
                                                                        scale: [1, 1.1, 1],
                                                                    }}
                                                                    transition={{
                                                                        delay: i * 1,
                                                                        duration: 1,
                                                                        repeat: Infinity,
                                                                        repeatDelay: 3
                                                                    }}
                                                                    className={`w-8 h-8 rounded-full ${color} cursor-pointer ring-offset-2`}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Resume Preview */}
                                                    <motion.div
                                                        className="w-64 h-80 bg-white shadow-2xl rounded-sm border border-slate-200 p-4 transform rotate-3 transition-colors duration-500"
                                                    >
                                                        <div className="flex gap-4 mb-6">
                                                            <div className="w-16 h-16 rounded-full bg-slate-100 overflow-hidden">
                                                                <User className="w-full h-full p-2 text-slate-300" />
                                                            </div>
                                                            <div className="flex-1 space-y-2 pt-2">
                                                                <motion.div
                                                                    animate={{ backgroundColor: ["#3b82f6", "#10b981", "#f43f5e", "#f59e0b", "#3b82f6"] }}
                                                                    transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
                                                                    className="h-4 w-3/4 rounded"
                                                                />
                                                                <div className="h-2 bg-slate-200 w-1/2 rounded" />
                                                            </div>
                                                        </div>
                                                        <div className="space-y-3">
                                                            <motion.div
                                                                animate={{ backgroundColor: ["#bfdbfe", "#a7f3d0", "#fecdd3", "#fde68a", "#bfdbfe"] }}
                                                                transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
                                                                className="h-2 w-full rounded"
                                                            />
                                                            <div className="h-2 bg-slate-100 w-full rounded" />
                                                            <div className="h-2 bg-slate-100 w-5/6 rounded" />
                                                            <div className="h-2 bg-slate-100 w-full rounded" />
                                                        </div>
                                                    </motion.div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* Step 4: ATS Optimization */}
                                        {workflowStep === 4 && (
                                            <motion.div
                                                key="step4"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="absolute inset-0 flex items-center justify-center bg-slate-900/5"
                                            >
                                                <div className="relative w-full max-w-2xl bg-white shadow-lg rounded-sm p-8 border border-slate-200">
                                                    <div className="space-y-6">
                                                        <div className="h-8 w-1/2 bg-slate-800 rounded" />
                                                        <div className="space-y-4">
                                                            <div className="h-2 w-full bg-slate-200 rounded" />
                                                            <div className="h-2 w-full bg-slate-200 rounded" />
                                                            <div className="h-2 w-3/4 bg-slate-200 rounded" />
                                                        </div>
                                                    </div>

                                                    {/* Scan Line */}
                                                    <motion.div
                                                        initial={{ top: "0%" }}
                                                        animate={{ top: "100%" }}
                                                        transition={{ duration: 1.5, ease: "linear", repeat: Infinity }}
                                                        className="absolute left-0 right-0 h-1 bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)] z-10"
                                                    />

                                                    {/* Score Counter */}
                                                    <motion.div
                                                        initial={{ scale: 0.5, opacity: 0 }}
                                                        animate={{ scale: 1, opacity: 1 }}
                                                        transition={{ delay: 0.5 }}
                                                        className="absolute inset-0 flex items-center justify-center z-20"
                                                    >
                                                        <div className="bg-white p-6 rounded-2xl shadow-2xl border-2 border-green-100 text-center">
                                                            <div className="text-sm text-slate-500 font-bold uppercase mb-1">ATS Score</div>
                                                            <div className="text-6xl font-black text-green-600 mb-2 tracking-tighter">
                                                                <motion.span
                                                                    initial={{ opacity: 0 }}
                                                                    animate={{ opacity: 1 }}
                                                                >
                                                                    95
                                                                </motion.span>
                                                            </div>
                                                            <div className="flex items-center justify-center gap-1 text-xs text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full">
                                                                <CheckCircle className="w-3 h-3" />
                                                                OPTIMIZED
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* Step 5: Success/Download */}
                                        {workflowStep === 5 && (
                                            <motion.div
                                                key="step5"
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 1.1 }}
                                                transition={{ duration: 0.5 }}
                                                className="absolute inset-0 flex flex-col items-center justify-center bg-blue-50/50"
                                            >
                                                <motion.div
                                                    initial={{ y: 50, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    className="relative"
                                                >
                                                    <div className="w-32 h-40 bg-white rounded-lg shadow-xl border border-slate-200 flex items-center justify-center">
                                                        <FileText className="w-16 h-16 text-red-500" />
                                                        <div className="absolute -top-2 -right-2 bg-green-500 text-white p-2 rounded-full shadow-lg">
                                                            <Check className="w-6 h-6" />
                                                        </div>
                                                    </div>
                                                </motion.div>

                                                <motion.h3
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    transition={{ delay: 0.5 }}
                                                    className="text-3xl font-bold text-slate-900 mt-8 mb-2"
                                                >
                                                    Ready to Apply!
                                                </motion.h3>

                                                <motion.div
                                                    whileHover={{ scale: 1.05 }}
                                                    className="mt-6"
                                                >
                                                    <Button className="bg-slate-900 text-white px-8 py-6 rounded-xl text-lg shadow-xl hover:bg-slate-800">
                                                        <Download className="mr-2 w-5 h-5" />
                                                        Download PDF
                                                    </Button>
                                                </motion.div>

                                                {/* Confetti */}
                                                {[...Array(12)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ opacity: 1, y: 0, x: 0 }}
                                                        animate={{
                                                            opacity: 0,
                                                            y: -150 - Math.random() * 100,
                                                            x: (Math.random() - 0.5) * 400,
                                                            rotate: Math.random() * 360
                                                        }}
                                                        transition={{ duration: 2, ease: "easeOut" }}
                                                        className={`absolute w-3 h-3 rounded-sm ${['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400'][i % 5]}`}
                                                        style={{ top: '60%', left: '50%' }}
                                                    />
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Progress Indicators */}
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-30">
                                    {[0, 1, 2, 3, 4, 5].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 rounded-full transition-all duration-300 ${workflowStep === step ? 'w-8 bg-slate-800' : 'w-2 bg-slate-300'}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-slate-900 text-white border-y border-slate-800 overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "Active Users", value: "50k+", icon: Users },
                            { label: "Resumes Built", value: "120k+", icon: FileText },
                            { label: "Hired Candidates", value: "85%", icon: Award },
                            { label: "Global Reach", value: "100+", icon: Globe },
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -5, backgroundColor: "rgba(30, 41, 59, 0.5)" }}
                                className="text-center group p-6 rounded-2xl transition-all duration-300 border border-transparent hover:border-slate-700"
                            >
                                <div className="flex justify-center mb-4">
                                    <div className="p-4 bg-blue-500/10 rounded-2xl group-hover:bg-blue-500/20 transition-colors duration-300 group-hover:scale-110 transform">
                                        <stat.icon className="w-8 h-8 text-blue-400" />
                                    </div>
                                </div>
                                <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">{stat.value}</div>
                                <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* New AI Features Section */}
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

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
                            {[
                                {
                                    icon: Mail,
                                    title: "AI Cover Letter",
                                    desc: "Instantly generate professional, tailored cover letters that match your resume to the job description.",
                                    color: "text-purple-600",
                                    bg: "bg-purple-50",
                                    border: "border-purple-100",
                                    gradient: "from-purple-500 to-pink-500"
                                },
                                {
                                    icon: Upload,
                                    title: "Smart Import",
                                    desc: "Upload any existing resume (PDF/Image) and our AI with OCR will extract your data perfectly.",
                                    color: "text-blue-600",
                                    bg: "bg-blue-50",
                                    border: "border-blue-100",
                                    gradient: "from-blue-500 to-cyan-500"
                                },
                                {
                                    icon: Target,
                                    title: "ATS Checker",
                                    desc: "Get real-time scoring and feedback to ensure your resume passes automated screening systems.",
                                    color: "text-green-600",
                                    bg: "bg-green-50",
                                    border: "border-green-100",
                                    gradient: "from-green-500 to-emerald-500"
                                },
                                {
                                    icon: Briefcase,
                                    title: "Job Tracker",
                                    desc: "Keep track of all your applications, interviews, and offers in one organized, visual dashboard.",
                                    color: "text-orange-600",
                                    bg: "bg-orange-50",
                                    border: "border-orange-100",
                                    gradient: "from-orange-500 to-red-500"
                                }
                            ].map((feature, idx) => {
                                const Icon = feature.icon;
                                return (
                                    <Card key={idx} className={`relative overflow-hidden border ${feature.border} shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group bg-white/80 backdrop-blur-sm`}>
                                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700`}></div>
                                        <CardContent className="p-6 relative z-10">
                                            <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                                                <Icon className={`w-7 h-7 ${feature.color}`} />
                                            </div>
                                            <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                                            <p className="text-slate-600 leading-relaxed text-base">
                                                {feature.desc}
                                            </p>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Horizontal Scroll Features Section */}
            <section ref={featuresRef} className="relative h-[400vh] bg-slate-50">
                <div className="sticky top-0 flex h-screen flex-col justify-center items-center overflow-hidden">
                    <div className="container mx-auto px-4 mb-12 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center max-w-3xl mx-auto"
                        >
                            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-1 text-sm">Powerful Features</Badge>
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                                Everything You Need to Succeed
                            </h2>
                            <p className="text-xl text-slate-600">
                                Scroll to explore the tools that will land you your dream job.
                            </p>
                        </motion.div>
                    </div>

                    <div className="flex justify-start w-full overflow-visible pl-4 md:pl-20">
                        <motion.div style={{ x: featuresX }} className="flex gap-8 items-center">
                            {[
                                {
                                    title: "AI Writing Assistant",
                                    desc: "Generate professional summaries and bullet points tailored to your role with a single click.",
                                    icon: Brain,
                                    color: "text-purple-600",
                                    bg: "bg-purple-50",
                                    border: "border-purple-100"
                                },
                                {
                                    title: "ATS Score Checker",
                                    desc: "Get instant feedback on how well your resume parses for Applicant Tracking Systems.",
                                    icon: Shield,
                                    color: "text-green-600",
                                    bg: "bg-green-50",
                                    border: "border-green-100"
                                },
                                {
                                    title: "Real-time Preview",
                                    desc: "See your changes instantly. Switch templates on the fly without losing any data.",
                                    icon: Zap,
                                    color: "text-yellow-600",
                                    bg: "bg-yellow-50",
                                    border: "border-yellow-100"
                                },
                                {
                                    title: "Smart Formatting",
                                    desc: "Automatic layout adjustments ensure your resume always looks polished and professional.",
                                    icon: Layout,
                                    color: "text-blue-600",
                                    bg: "bg-blue-50",
                                    border: "border-blue-100"
                                },
                                {
                                    title: "PDF Export",
                                    desc: "Download high-quality PDFs that are compatible with all major job application platforms.",
                                    icon: Download,
                                    color: "text-red-600",
                                    bg: "bg-red-50",
                                    border: "border-red-100"
                                },
                                {
                                    title: "Cover Letter Builder",
                                    desc: "Create matching cover letters that complement your resume's design and content.",
                                    icon: FileText,
                                    color: "text-indigo-600",
                                    bg: "bg-indigo-50",
                                    border: "border-indigo-100"
                                },
                                {
                                    title: "Multi-Template Support",
                                    desc: "Switch between different professional templates with a single click.",
                                    icon: Palette,
                                    color: "text-pink-600",
                                    bg: "bg-pink-50",
                                    border: "border-pink-100"
                                },
                                {
                                    title: "Secure & Private",
                                    desc: "Your data is encrypted and secure. We never share your personal information.",
                                    icon: Lock,
                                    color: "text-slate-600",
                                    bg: "bg-slate-50",
                                    border: "border-slate-200"
                                }
                            ].map((feature, index) => (
                                <motion.div
                                    key={index}
                                    className={`relative flex-shrink-0 w-[85vw] md:w-[400px] bg-white p-8 rounded-3xl shadow-lg border ${feature.border} flex flex-col justify-between group hover:shadow-2xl transition-all duration-300`}
                                    whileHover={{ y: -10, scale: 1.02 }}
                                >
                                    <div>
                                        <div className={`w-20 h-20 ${feature.bg} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                                            <feature.icon className={`w-10 h-10 ${feature.color}`} />
                                        </div>
                                        <h3 className="text-3xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                                        <p className="text-slate-600 leading-relaxed text-lg">{feature.desc}</p>
                                    </div>
                                    <div className="mt-8 pt-8 border-t border-slate-100 flex items-center text-blue-600 font-medium group-hover:translate-x-2 transition-transform cursor-pointer">
                                        Learn more <ArrowRight className="ml-2 w-4 h-4" />
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Template Showcase Integration */}
            <div className="bg-white border-y border-slate-100">
                <TemplateShowcase />
            </div>

            {/* Steps Section with Parallax Background */}
            <section ref={stepsRef} className="py-32 bg-slate-50 overflow-hidden relative">
                {/* Parallax Background Shapes */}
                <motion.div
                    style={{ y: stepsY, rotate: stepsRotate }}
                    className="absolute top-20 right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"
                />
                <motion.div
                    style={{ y: useTransform(stepsScrollProgress, [0, 1], [-50, 50]) }}
                    className="absolute bottom-20 left-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"
                />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
                        >
                            How It Works
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-slate-600"
                        >
                            Your path to a new career in 3 simple steps.
                        </motion.p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 relative max-w-6xl mx-auto">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-24 left-[15%] right-[15%] h-0.5 bg-slate-200 -z-10">
                            <motion.div
                                className="h-full bg-blue-500 origin-left"
                                style={{ scaleX: lineProgress }}
                            />
                        </div>

                        {[
                            {
                                step: "01",
                                title: "Choose a Template",
                                desc: "Select from our library of professional, ATS-friendly designs.",
                                icon: MousePointerClick
                            },
                            {
                                step: "02",
                                title: "Add Your Details",
                                desc: "Fill in your experience with help from our AI writing assistant.",
                                icon: FileText
                            },
                            {
                                step: "03",
                                title: "Download & Apply",
                                desc: "Export as PDF and start applying to your dream jobs instantly.",
                                icon: Briefcase
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                style={{
                                    y: index === 0 ? step1Y : index === 1 ? step2Y : step3Y
                                }}
                                initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
                                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: index * 0.2, type: "spring", stiffness: 50 }}
                                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                                className="relative bg-white p-8 rounded-3xl shadow-lg border border-slate-100 text-center group perspective-1000"
                            >
                                <div className="w-20 h-20 mx-auto bg-slate-900 rounded-full flex items-center justify-center mb-8 shadow-xl text-white relative z-10 group-hover:scale-110 transition-transform duration-300">
                                    <item.icon className="w-8 h-8" />
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-bold border-2 border-white">
                                        {item.step}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                                <p className="text-slate-600 text-lg">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Interactive Resume Breakdown (Scrollytelling) */}
            <section className="py-32 bg-white relative">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-24">
                        <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-200 px-4 py-1 text-sm">Anatomy of a Perfect Resume</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                            What Makes a Winning Resume?
                        </h2>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            Our templates are scientifically designed to pass ATS scans and catch recruiters' eyes.
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-16">
                        {/* Left Side: Scrollable Content */}
                        <div className="lg:w-1/2 space-y-[40vh] py-[10vh]">
                            {[
                                {
                                    title: "Professional Header",
                                    desc: "Clean, accessible contact information. We automatically format your links and ensure your name stands out.",
                                    icon: User,
                                    color: "text-blue-600",
                                    bg: "bg-blue-50"
                                },
                                {
                                    title: "Compelling Summary",
                                    desc: "A powerful elevator pitch. Our AI helps you write a summary that hooks recruiters in the first 6 seconds.",
                                    icon: Sparkles,
                                    color: "text-purple-600",
                                    bg: "bg-purple-50"
                                },
                                {
                                    title: "Experience & Achievements",
                                    desc: "Don't just list duties. We help you frame your experience as quantifiable achievements that prove your value.",
                                    icon: Briefcase,
                                    color: "text-green-600",
                                    bg: "bg-green-50"
                                },
                                {
                                    title: "Smart Skills Section",
                                    desc: "Optimized for ATS. We suggest relevant keywords based on your target job title to boost your match score.",
                                    icon: Brain,
                                    color: "text-amber-600",
                                    bg: "bg-amber-50"
                                }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ margin: "-40% 0px -40% 0px" }}
                                    className="p-8 rounded-3xl border border-slate-100 shadow-lg bg-white/80 backdrop-blur-sm"
                                >
                                    <div className={`w-16 h-16 ${item.bg} rounded-2xl flex items-center justify-center mb-6`}>
                                        <item.icon className={`w-8 h-8 ${item.color}`} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-slate-900 mb-4">{item.title}</h3>
                                    <p className="text-xl text-slate-600 leading-relaxed">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Right Side: Sticky Resume Preview */}
                        <div className="lg:w-1/2 relative hidden lg:block">
                            <div className="sticky top-32 h-[600px] w-full bg-slate-100 rounded-2xl p-4 shadow-2xl border border-slate-200 overflow-hidden">
                                <div className="bg-white w-full h-full rounded-xl shadow-sm overflow-auto scrollbar-hide">
                                    <div className="transform scale-[0.65] origin-top-left w-[154%]">
                                        <div className="max-w-4xl mx-auto bg-white p-12 shadow-lg min-h-[297mm] resume-wrapper font-serif text-gray-900">
                                            {/* Header - Highlighted on first card scroll */}
                                            <motion.header
                                                className="text-center mb-8 no-break p-4 rounded-xl transition-all duration-500"
                                                whileInView={{
                                                    backgroundColor: "rgba(59, 130, 246, 0.15)",
                                                    scale: 1.02,
                                                    boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.3)"
                                                }}
                                                viewport={{ margin: "-10% 0px -80% 0px" }}
                                            >
                                                <h1 className="text-2xl font-bold uppercase mb-2">
                                                    {demoResumeData.personalInfo?.fullName || 'SARAH JOHNSON'}
                                                </h1>
                                                <div className="text-sm flex justify-center gap-4 border-t border-b border-gray-300 py-2 mt-2">
                                                    <span>{demoResumeData.personalInfo?.location}</span>
                                                    <span>| {demoResumeData.personalInfo?.phone}</span>
                                                    <span>|  {demoResumeData.personalInfo?.email}</span>
                                                </div>
                                            </motion.header>

                                            {/* Summary - Highlighted on second card scroll */}
                                            <motion.section
                                                className="mb-6 no-break p-4 rounded-xl transition-all duration-500"
                                                whileInView={{
                                                    backgroundColor: "rgba(168, 85, 247, 0.15)",
                                                    scale: 1.02,
                                                    boxShadow: "0 0 0 3px rgba(168, 85, 247, 0.3)"
                                                }}
                                                viewport={{ margin: "-30% 0px -60% 0px" }}
                                            >
                                                <h2 className="text-sm font-bold uppercase underline mb-2">Professional Summary</h2>
                                                <div className="text-sm leading-relaxed text-justify">
                                                    {demoResumeData.personalInfo?.summary}
                                                </div>
                                            </motion.section>

                                            {/* Skills */}
                                            <motion.section
                                                className="mb-6 no-break p-4 rounded-xl transition-all duration-500"
                                                whileInView={{
                                                    backgroundColor: "rgba(245, 158, 11, 0.15)",
                                                    scale: 1.02,
                                                    boxShadow: "0 0 0 3px rgba(245, 158, 11, 0.3)"
                                                }}
                                                viewport={{ margin: "-70% 0px -20% 0px" }}
                                            >
                                                <h2 className="text-sm font-bold uppercase underline mb-2">Technical Skills</h2>
                                                <div className="text-sm">
                                                    {demoResumeData.skills?.join(', ')}
                                                </div>
                                            </motion.section>

                                            {/* Experience - Highlighted on third card scroll */}
                                            <motion.section
                                                className="mb-6 section-break p-4 rounded-xl transition-all duration-500"
                                                whileInView={{
                                                    backgroundColor: "rgba(34, 197, 94, 0.15)",
                                                    scale: 1.02,
                                                    boxShadow: "0 0 0 3px rgba(34, 197, 94, 0.3)"
                                                }}
                                                viewport={{ margin: "-50% 0px -40% 0px" }}
                                            >
                                                <h2 className="text-sm font-bold uppercase underline mb-4">Professional Experience</h2>
                                                <div className="space-y-5">
                                                    {demoResumeData.experience?.slice(0, 2).map((exp: any, index: number) => (
                                                        <div key={index} className="allow-break">
                                                            <div className="flex justify-between font-bold text-sm">
                                                                <h3>{exp.company}</h3>
                                                                <span>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                                                            </div>
                                                            <div className="italic text-sm mb-1">{exp.position}</div>
                                                            <div className="text-sm leading-relaxed pl-4 whitespace-pre-line">
                                                                {exp.description?.split('\n').slice(0, 3).join('\n')}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.section>

                                            {/* Education */}
                                            <section className="mb-6 section-break">
                                                <h2 className="text-sm font-bold uppercase underline mb-4">Education</h2>
                                                <div className="space-y-2">
                                                    {demoResumeData.education?.map((edu: any, index: number) => (
                                                        <div key={index} className="no-break">
                                                            <div className="flex justify-between text-sm">
                                                                <span className="font-bold">{edu.school}</span>
                                                                <span>{edu.endDate}</span>
                                                            </div>
                                                            <div className="text-sm italic">{edu.degree} in {edu.field}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </section>

                                            {/* Certifications */}
                                            {demoResumeData.certifications?.length > 0 && (
                                                <section className="mb-6">
                                                    <h2 className="text-sm font-bold uppercase underline mb-2">Certifications</h2>
                                                    <div className="space-y-1 text-sm">
                                                        {demoResumeData.certifications.map((cert: any, index: number) => (
                                                            <div key={index}>
                                                                <span className="font-semibold">{cert.name}</span> - {cert.issuer} ({cert.date})
                                                            </div>
                                                        ))}
                                                    </div>
                                                </section>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials with Marquee Effect */}
            <section className="py-32 bg-slate-900 overflow-hidden">
                <div className="container mx-auto px-4 mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Loved by Job Seekers
                    </motion.h2>
                    <p className="text-xl text-slate-400">Don't just take our word for it.</p>
                </div>

                <div className="relative w-full overflow-hidden">
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10" />

                    <motion.div
                        className="flex gap-8 w-max px-4"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    >
                        {[...Array(2)].map((_, setIndex) => (
                            <div key={setIndex} className="flex gap-8">
                                {[
                                    {
                                        quote: "The AI suggestions were spot on. I landed a job at a top tech company within weeks!",
                                        author: "Alex Chen",
                                        role: "Software Engineer",
                                        bg: "bg-blue-900/30"
                                    },
                                    {
                                        quote: "Finally, a resume builder that actually looks good and passes ATS checks. Worth every penny.",
                                        author: "Sarah Miller",
                                        role: "Marketing Director",
                                        bg: "bg-purple-900/30"
                                    },
                                    {
                                        quote: "I was struggling to format my resume. VitaBuilder made it so easy. Highly recommended!",
                                        author: "James Wilson",
                                        role: "Project Manager",
                                        bg: "bg-indigo-900/30"
                                    },
                                    {
                                        quote: "The templates are beautiful and professional. I got compliments from interviewers.",
                                        author: "Emily Davis",
                                        role: "Graphic Designer",
                                        bg: "bg-pink-900/30"
                                    },
                                    {
                                        quote: "Super fast and intuitive. The best resume tool I've used in my 10 year career.",
                                        author: "Michael Brown",
                                        role: "Sales Executive",
                                        bg: "bg-teal-900/30"
                                    }
                                ].map((testimonial, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ scale: 1.02, backgroundColor: "rgba(30, 41, 59, 0.8)" }}
                                        className={`w-[400px] p-8 rounded-2xl border border-slate-700 backdrop-blur-sm ${testimonial.bg} flex-shrink-0 transition-colors`}
                                    >
                                        <div className="flex gap-1 mb-6">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                            ))}
                                        </div>
                                        <p className="text-lg text-slate-200 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center text-white font-bold text-lg">
                                                {testimonial.author.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="font-bold text-white">{testimonial.author}</div>
                                                <div className="text-sm text-slate-400">{testimonial.role}</div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="text-center mb-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
                        >
                            Frequently Asked Questions
                        </motion.h2>
                    </div>

                    <div className="space-y-6">
                        {[
                            { q: "Is VitaBuilder really free?", a: "Yes, you can create and download your resume for free. We also offer premium features for advanced users." },
                            { q: "Will my resume pass ATS?", a: "Absolutely. All our templates are designed to be ATS-friendly, and our built-in checker verifies it for you." },
                            { q: "Can I import my LinkedIn profile?", a: "Yes! You can import your LinkedIn profile PDF and we'll automatically extract your details." },
                            { q: "How many resumes can I create?", a: "You can create as many resumes as you need. Tailor different versions for different job applications." }
                        ].map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.01, x: 10 }}
                                className="border border-slate-200 rounded-2xl p-8 hover:border-blue-300 hover:bg-blue-50/30 transition-all cursor-pointer group"
                            >
                                <h3 className="text-xl font-bold text-slate-900 mb-3 flex justify-between items-center">
                                    {faq.q}
                                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-colors group-hover:translate-x-1" />
                                </h3>
                                <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800" />
                <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

                {/* Animated circles in background */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 10, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl"
                />

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
                            Ready to Launch Your Career?
                        </h2>
                        <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-2xl mx-auto font-light">
                            Join over 50,000 professionals who have successfully landed their dream jobs using VitaBuilder.
                        </p>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                                size="lg"
                                className="h-20 px-12 text-2xl bg-white text-blue-600 hover:bg-blue-50 hover:text-blue-700 rounded-full shadow-2xl transition-all shadow-blue-900/20"
                                onClick={handleQuickStart}
                            >
                                Build My Resume Free
                                <ArrowRight className="ml-3 w-7 h-7" />
                            </Button>
                        </motion.div>
                        <p className="mt-6 text-blue-200 text-sm">No credit card required • Cancel anytime</p>
                    </motion.div>
                </div>
            </section>

            <Footer />

            <ResumeImportDialog
                isOpen={showImportDialog}
                onClose={() => setShowImportDialog(false)}
                onImport={(data) => {
                    setShowImportDialog(false);
                    navigate('/', { state: { resumeData: data } });
                }}
            />
        </div>
    );
};

export default HomeModern;
