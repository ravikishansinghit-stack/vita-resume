import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Search, FileText, Download, Palette, Shield, Mail, Zap, Send, Clock, HelpCircle } from 'lucide-react';
import Header from '@/components/layout/Header';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { SEO } from '@/components/SEO';

export default function Help() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);
  const [lastSubmissionTime, setLastSubmissionTime] = useState<number | null>(null);

  // Animation refs
  const animateRefs = useRef<HTMLDivElement[]>([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    animateRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const setRef = (el: HTMLDivElement | null) => {
    if (el && !animateRefs.current.includes(el)) animateRefs.current.push(el);
  };

  // Cooldown duration in seconds (2 minutes)
  const COOLDOWN_DURATION = 120;

  // Check for existing cooldown on mount
  useEffect(() => {
    const storedTime = localStorage.getItem('lastContactFormSubmission');
    if (storedTime) {
      const timePassed = Math.floor((Date.now() - parseInt(storedTime)) / 1000);
      if (timePassed < COOLDOWN_DURATION) {
        setHasSubmitted(true);
        setCooldownRemaining(COOLDOWN_DURATION - timePassed);
        setLastSubmissionTime(parseInt(storedTime));
      }
    }
  }, []);

  // Countdown timer
  useEffect(() => {
    if (cooldownRemaining > 0) {
      const timer = setInterval(() => {
        setCooldownRemaining(prev => {
          if (prev <= 1) {
            setHasSubmitted(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [cooldownRemaining]);

  // Format cooldown time
  const formatCooldown = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // FAQs data
  const faqs = [
    {
      category: 'Getting Started',
      icon: Zap,
      questions: [
        {
          question: 'How do I create my first resume?',
          answer: 'Click the "Create Resume" button on the dashboard. You can fill in your information step-by-step using our guided builder. Choose from 35+ professional templates and let our AI help optimize your content.'
        },
        {
          question: 'What information do I need to provide?',
          answer: 'You\'ll need your personal information, work experience, education, skills, and any projects or certifications. You can save as draft and come back anytime to complete it.'
        },
        {
          question: 'Can I save multiple versions of my resume?',
          answer: 'Yes! Create and save unlimited resumes, each tailored for different job applications or industries. All your resumes are accessible from your dashboard.'
        }
      ]
    },
    {
      category: 'Templates & Design',
      icon: Palette,
      questions: [
        {
          question: 'How many templates are available?',
          answer: 'We offer 35+ professionally designed templates across various categories including Modern, Classic, Creative, Executive, and industry-specific templates.'
        },
        {
          question: 'Can I customize the template colors and fonts?',
          answer: 'While our templates are professionally designed with optimal ATS compatibility, you can switch between different templates to find the one that best matches your style.'
        },
        {
          question: 'Are the templates ATS-friendly?',
          answer: 'Absolutely! All our templates are designed to be compatible with Applicant Tracking Systems (ATS) while maintaining a professional appearance.'
        }
      ]
    },
    {
      category: 'ATS & Optimization',
      icon: Search,
      questions: [
        {
          question: 'What is an ATS score?',
          answer: 'ATS (Applicant Tracking System) score measures how well your resume will perform when scanned by automated systems used by employers. A higher score means better compatibility.'
        },
        {
          question: 'How can I improve my ATS score?',
          answer: 'Use standard section headings, include relevant keywords from the job description, avoid images and complex formatting, and use our AI writing assistant to optimize your content.'
        },
        {
          question: 'What is a good ATS score?',
          answer: 'Generally, a score above 80 is considered excellent, 60-80 is good, and below 60 may need improvement. Our system provides detailed feedback.'
        }
      ]
    },
    {
      category: 'Exporting & Downloading',
      icon: Download,
      questions: [
        {
          question: 'How do I download my resume?',
          answer: 'Click the "Download PDF" button in the preview section. Your resume will be generated as a high-quality PDF file that you can save and share.'
        },
        {
          question: 'Can I download my resume in different formats?',
          answer: 'Currently, we support PDF format, which is the industry standard for resume submissions and is compatible with all ATS systems.'
        },
        {
          question: 'Is there a limit to how many times I can download?',
          answer: 'No limits! Download your resume as many times as you need. Make updates and download new versions anytime.'
        }
      ]
    },
    {
      category: 'Account & Privacy',
      icon: Shield,
      questions: [
        {
          question: 'Is my data secure?',
          answer: 'Yes! We use industry-standard encryption to protect your data. Your information is stored securely and is never shared with third parties without your consent.'
        },
        {
          question: 'How long is my data stored?',
          answer: 'Your profile data is stored as long as your account is active. Resume drafts are stored for 7 days unless you save them permanently to your account.'
        },
        {
          question: 'Can I delete my account?',
          answer: 'Yes, you can delete your account at any time from the settings page. This will permanently remove all your data from our servers.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <SEO title="Help Center" description="Find answers to frequently asked questions and get support for VitaBuilder." />
      <Header />

      {/* Hero Section - Clean & Professional */}
      <div className="bg-white border-b border-slate-200">
        <div
          ref={setRef}
          className="container mx-auto px-4 py-20 md:py-24 text-center opacity-0 translate-y-10 transition-all duration-700 ease-out"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 mb-6">
            <HelpCircle className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 tracking-tight">
            How can we help you?
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Browse our knowledge base or contact support for assistance. We're here to help you succeed.
          </p>
        </div>
      </div>

      {/* Quick Links - Subtle Cards */}
      <div className="container mx-auto px-4 -mt-10 relative z-10">
        <div
          ref={setRef}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto opacity-0 translate-y-10 transition-all duration-700 delay-100 ease-out"
        >
          {[
            { icon: FileText, title: 'Getting Started', desc: 'Basics & Setup' },
            { icon: Palette, title: 'Templates', desc: 'Design Options' },
            { icon: Search, title: 'ATS Optimization', desc: 'Improve Scores' },
            { icon: Shield, title: 'Privacy', desc: 'Data Security' }
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all cursor-pointer group">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                  <item.icon className="h-6 w-6 text-slate-700 group-hover:text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{item.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section - Clean Accordion */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div
            ref={setRef}
            className="mb-12 text-center opacity-0 translate-y-10 transition-all duration-700 ease-out"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600">Browse by category to find the help you need.</p>
          </div>

          <div className="space-y-8">
            {faqs.map((category, idx) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={idx}
                  ref={setRef}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm opacity-0 translate-y-10 transition-all duration-700 ease-out"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="bg-slate-50/50 px-8 py-6 border-b border-slate-100 flex items-center gap-4">
                    <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                      <IconComponent className="h-5 w-5 text-slate-700" />
                    </div>
                    <h3 className="font-bold text-lg text-slate-900">{category.category}</h3>
                  </div>
                  <div className="px-8 py-2">
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((item, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-100 last:border-0">
                          <AccordionTrigger className="text-left text-slate-800 hover:text-blue-600 hover:no-underline py-5 font-medium">
                            {item.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-slate-600 pb-6 leading-relaxed">
                            {item.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section - Professional Card */}
      <section className="container mx-auto px-4 py-16 bg-slate-100">
        <div className="max-w-2xl mx-auto">
          <Card
            ref={setRef}
            className="border-0 shadow-2xl overflow-hidden opacity-0 translate-y-10 transition-all duration-700 ease-out"
          >
            <CardHeader className="bg-slate-900 text-white pb-8 pt-10 px-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold">Contact Support</CardTitle>
                  <p className="text-slate-300 mt-1 text-sm">
                    Can't find what you're looking for? Send us a message.
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-10">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();

                  if (isSubmitting) return;

                  if (hasSubmitted && cooldownRemaining > 0) {
                    toast.error(`Please wait ${formatCooldown(cooldownRemaining)} before sending another message.`);
                    return;
                  }

                  const formData = new FormData(e.currentTarget);
                  const name = formData.get('name') as string;
                  const email = formData.get('email') as string;
                  const message = formData.get('message') as string;

                  if (!name.trim() || !email.trim() || !message.trim()) {
                    toast.error('Please fill in all fields');
                    return;
                  }

                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  if (!emailRegex.test(email)) {
                    toast.error('Please enter a valid email address');
                    return;
                  }

                  if (message.trim().length < 10) {
                    toast.error('Message must be at least 10 characters');
                    return;
                  }

                  setIsSubmitting(true);

                  try {
                    const { error } = await supabase
                      .from('feedback')
                      .insert([
                        {
                          user_email: email.trim(),
                          user_name: name.trim(),
                          type: 'contact_form',
                          message: message.trim(),
                          status: 'new'
                        }
                      ]);

                    if (error) throw error;

                    const currentTime = Date.now();
                    localStorage.setItem('lastContactFormSubmission', currentTime.toString());
                    setLastSubmissionTime(currentTime);
                    setHasSubmitted(true);
                    setCooldownRemaining(COOLDOWN_DURATION);

                    toast.success('Message sent successfully. We will respond shortly.');

                    e.currentTarget.reset();
                  } catch (error) {
                    console.error('Error submitting contact form:', error);
                    toast.error('Failed to send message. Please try again.');
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Name</label>
                    <Input
                      type="text"
                      name="name"
                      required
                      className="border-slate-200 focus:border-blue-500 focus:ring-blue-500 bg-slate-50"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email</label>
                    <Input
                      type="email"
                      name="email"
                      required
                      className="border-slate-200 focus:border-blue-500 focus:ring-blue-500 bg-slate-50"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none text-sm bg-slate-50"
                    placeholder="How can we help you?"
                  />
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting || (hasSubmitted && cooldownRemaining > 0)}
                    className={`w-full h-12 text-base font-medium rounded-lg transition-all ${isSubmitting || (hasSubmitted && cooldownRemaining > 0)
                      ? 'bg-slate-100 text-slate-400 hover:bg-slate-100'
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-blue-500/25'
                      }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <div className="h-5 w-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : hasSubmitted && cooldownRemaining > 0 ? (
                      <span className="flex items-center gap-2">
                        <Clock className="h-5 w-5" />
                        Wait {formatCooldown(cooldownRemaining)}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Message
                        <Send className="h-5 w-5" />
                      </span>
                    )}
                  </Button>

                  {hasSubmitted && cooldownRemaining > 0 && (
                    <p className="text-xs text-center text-amber-600 mt-4 bg-amber-50 py-2 rounded-lg border border-amber-100">
                      Message sent. You can send another in {formatCooldown(cooldownRemaining)}.
                    </p>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="mt-10 text-center">
            <p className="text-slate-500">
              Need more help? Visit our <button onClick={() => navigate('/blogs')} className="text-blue-600 font-medium hover:underline">Blog</button> or <button onClick={() => navigate('/about')} className="text-blue-600 font-medium hover:underline">About Us</button> page.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
