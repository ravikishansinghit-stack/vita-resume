import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Target,
  Users,
  Zap,
  Shield,
  Award,
  Heart,
  Linkedin,
  Sparkles
} from "lucide-react";
import Header from "@/components/layout/Header";
import { SEO } from "@/components/SEO";

export default function About() {
  const navigate = useNavigate();

  // Intersection Observer for scroll animations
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
      { threshold: 0.2 }
    );

    animateRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
  }, []);

  const setRef = (el: HTMLDivElement | null) => {
    if (el && !animateRefs.current.includes(el)) animateRefs.current.push(el);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <SEO title="About Us" description="Learn about our mission to empower professionals with AI-powered resume building tools." />
      <Header />

      <main className="overflow-hidden">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-white overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/50 via-slate-50 to-white pointer-events-none" />
          <div className="container mx-auto px-4 relative z-10">
            <div
              ref={setRef}
              className="text-center max-w-4xl mx-auto opacity-0 translate-y-10 transition-all duration-700 ease-out"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Our Mission</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight leading-tight">
                Empowering Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Career Journey</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 leading-relaxed">
                ResumeBuilder AI empowers professionals to create resumes that stand out.
                Using AI-powered insights and modern templates, we make your application
                shine effortlessly.
              </p>
            </div>
          </div>
        </section>

        {/* Vision, Innovation, Community */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div
              ref={setRef}
              className="grid sm:grid-cols-1 md:grid-cols-3 gap-8 opacity-0 translate-y-10 transition-all duration-700 ease-out delay-200"
            >
              <Card className="text-center p-8 border-slate-200 hover:shadow-xl transition-shadow duration-300 bg-white/50 backdrop-blur-sm">
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center transform rotate-3 hover:rotate-6 transition-transform duration-300">
                    <Target className="h-10 w-10 text-blue-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">Our Vision</h3>
                <p className="text-slate-600 leading-relaxed">
                  To help every professional showcase their skills and land dream jobs with confidence.
                </p>
              </Card>

              <Card className="text-center p-8 border-slate-200 hover:shadow-xl transition-shadow duration-300 bg-white/50 backdrop-blur-sm">
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center transform -rotate-3 hover:-rotate-6 transition-transform duration-300">
                    <Zap className="h-10 w-10 text-green-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">Innovation</h3>
                <p className="text-slate-600 leading-relaxed">
                  Continuously improving our AI tools and templates to provide the best resume-building experience.
                </p>
              </Card>

              <Card className="text-center p-8 border-slate-200 hover:shadow-xl transition-shadow duration-300 bg-white/50 backdrop-blur-sm">
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center transform rotate-3 hover:rotate-6 transition-transform duration-300">
                    <Users className="h-10 w-10 text-orange-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">Community</h3>
                <p className="text-slate-600 leading-relaxed">
                  Join thousands of professionals who trust our platform to grow their careers.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div
              ref={setRef}
              className="opacity-0 translate-y-10 transition-all duration-700 ease-out"
            >
              <h2 className="text-4xl font-bold mb-16 text-center text-slate-900">Why Choose Us</h2>
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                <Feature
                  icon={<Shield className="h-6 w-6 text-blue-600" />}
                  bgColor="bg-blue-100"
                  title="Privacy & Security"
                  description="We protect your data with encryption and never share it without consent."
                />
                <Feature
                  icon={<Award className="h-6 w-6 text-green-600" />}
                  bgColor="bg-green-100"
                  title="Professional Templates"
                  description="Access 35+ ATS-friendly, industry-specific templates to stand out."
                />
                <Feature
                  icon={<Zap className="h-6 w-6 text-orange-600" />}
                  bgColor="bg-orange-100"
                  title="AI-Powered Tools"
                  description="Enhance your content and optimize for job applications automatically."
                />
                <Feature
                  icon={<Heart className="h-6 w-6 text-red-600" />}
                  bgColor="bg-red-100"
                  title="User-Friendly"
                  description="Intuitive interface suitable for beginners and experienced professionals alike."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div
              ref={setRef}
              className="max-w-4xl mx-auto opacity-0 translate-y-10 transition-all duration-700 ease-out"
            >
              <h2 className="text-4xl font-bold mb-12 text-center text-slate-900">Our Story</h2>
              <div className="bg-white rounded-3xl p-10 md:p-12 shadow-xl border border-slate-100 space-y-6">
                <p className="text-lg text-slate-700 leading-relaxed">
                  We are two college students who shared a common vision: to make creating professional resumes
                  simple, accessible, and effective for everyone. What started as a small idea in our college
                  dorm has grown into a full-fledged platform that empowers job seekers to stand out.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Over the last 8–9 months, we’ve been passionately working on this project — learning, building,
                  and iterating every day. From designing templates to integrating AI-powered tools, every
                  feature is a reflection of our commitment to making resume-building easier and more efficient.
                </p>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Our journey is still ongoing. We continue to improve the platform, add new features, and
                  support professionals from all walks of life in achieving their career goals. This project
                  is not just about resumes; it’s about enabling people to tell their stories confidently and
                  land the opportunities they deserve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white overflow-hidden">
          <div className="container mx-auto px-4">
            <div
              ref={setRef}
              className="opacity-0 translate-y-10 transition-all duration-700 ease-out"
            >
              <h2 className="text-4xl font-bold mb-16 text-center text-slate-900">Testimonials</h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
                <Testimonial
                  name="Jane Doe"
                  role="UX Designer"
                  content="ResumeBuilder AI made my job search effortless! I landed my dream role in just weeks."
                  initial="J"
                  color="bg-blue-500"
                />
                <Testimonial
                  name="John Smith"
                  role="Software Engineer"
                  content="The AI suggestions helped me optimize my resume for recruiters. Highly recommended!"
                  initial="J"
                  color="bg-green-500"
                />
                <Testimonial
                  name="Priya Patel"
                  role="Marketing Specialist"
                  content="Beautiful templates and intuitive interface. I finally feel confident sharing my resume."
                  initial="P"
                  color="bg-purple-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Developed By Section */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div
              ref={setRef}
              className="opacity-0 translate-y-10 transition-all duration-700 ease-out"
            >
              <h2 className="text-4xl font-bold mb-16 text-center text-slate-900">Developed By</h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Ravikishan Singh */}
                <DeveloperCard
                  img="/images/ravikishan.jpg" // replace with actual photo path
                  name="Ravikishan Singh"
                  role="Lead Developer"
                  content="Responsible for all development, building the platform from the ground up using React, Tailwind, and AI integrations."
                  linkedin="https://www.linkedin.com/in/ravikishan-singh"
                />

                {/* Kashish Singh */}
                <DeveloperCard
                  img="/images/kashish.jpg" // replace with actual photo path
                  name="Kashish Singh"
                  role="Idea Creator & Planner"
                  content="Conceptualized the project and designed its roadmap. Focused on planning, strategy, and user experience."
                  linkedin="https://www.linkedin.com/in/kashish-singh"
                />
              </div>
            </div>
          </div>
        </section>


        {/* CTA */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div
              ref={setRef}
              className="text-center max-w-3xl mx-auto bg-slate-900 rounded-3xl p-12 shadow-2xl opacity-0 translate-y-10 transition-all duration-700 ease-out"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Get Started?</h2>
              <p className="text-slate-300 mb-8 text-lg">
                Join our community and create your professional resume today.
              </p>
              <Button onClick={() => navigate("/")} size="lg" className="bg-white text-slate-900 hover:bg-blue-50 rounded-full px-8 h-12 text-lg font-semibold">
                Get Started Now
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

// Reusable Feature card
function Feature({ icon, bgColor, title, description }: any) {
  return (
    <div className="flex gap-6 p-6 rounded-2xl hover:bg-slate-50 transition-colors duration-300">
      <div className="flex-shrink-0">
        <div className={`w-14 h-14 ${bgColor} rounded-2xl flex items-center justify-center shadow-sm`}>
          {icon}
        </div>
      </div>
      <div>
        <h3 className="font-bold text-xl mb-2 text-slate-900">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function DeveloperCard({ img, name, role, content, linkedin }: any) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 text-center p-8 hover:scale-105 hover:shadow-xl transition-all duration-300">
      <div className="w-24 h-24 mx-auto rounded-full bg-slate-200 mb-6 overflow-hidden ring-4 ring-slate-50">
        {/* Placeholder for image if not found */}
        <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
          <Users className="w-10 h-10" />
        </div>
        {/* <img
          src={img}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center', 'bg-slate-100');
          }}
        /> */}
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-1">{name}</h3>
      <p className="text-blue-600 font-medium mb-4">{role}</p>
      <p className="text-slate-600 mb-6 leading-relaxed">{content}</p>
      <Button asChild size="sm" className="rounded-full bg-slate-900 hover:bg-slate-800">
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
          <Linkedin className="h-4 w-4" />
          Connect on LinkedIn
        </a>
      </Button>
    </div>
  );
}

// Testimonial card
function Testimonial({ name, role, content, initial, color }: any) {
  return (
    <div className="bg-slate-50 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 border border-slate-100">
      <div className={`w-16 h-16 mx-auto rounded-full ${color} flex items-center justify-center text-white text-2xl font-bold mb-6 shadow-lg`}>
        {initial}
      </div>
      <p className="text-slate-700 italic mb-6 text-lg leading-relaxed">"{content}"</p>
      <h4 className="font-bold text-slate-900">{name}</h4>
      <p className="text-slate-500 text-sm">{role}</p>
    </div>
  );
}
