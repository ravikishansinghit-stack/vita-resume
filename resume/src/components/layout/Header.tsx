import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth/AuthProvider';
import { Sparkles, LogOut, User, Menu, X, Home, FileText, HelpCircle, Info, Shield, TrendingUp, Briefcase } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Header() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkAdminStatus = async () => {
      if (!user) {
        setIsAdmin(false);
        return;
      }

      try {
        interface ProfileResponse {
          is_admin: boolean;
        }

        const { data, error } = await supabase
          .from('profiles')
          .select('is_admin')
          .eq('user_id', user.id)
          .single<ProfileResponse>();

        if (error) throw error;
        setIsAdmin(data?.is_admin ?? false);
      } catch (error) {
        console.error('Error checking admin status:', error);
        setIsAdmin(false);
      }
    };

    checkAdminStatus();
  }, [user]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [navigate]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleSignOut = async () => {
    await signOut();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuItems = user ? [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Briefcase, label: 'Job Tracker', path: '/job-tracker' },
    { icon: TrendingUp, label: 'ATS Checker', path: '/ats-checker' },
    { icon: Info, label: 'About', path: '/about' },
    { icon: FileText, label: 'Blog', path: '/blogs' },
    { icon: HelpCircle, label: 'Help', path: '/help' },
    ...(isAdmin ? [{ icon: Shield, label: 'Admin', path: '/admin' }] : []),
  ] : [
    { icon: Info, label: 'About', path: '/about' },
    { icon: FileText, label: 'Blog', path: '/blogs' },
    { icon: TrendingUp, label: 'ATS Checker', path: '/ats-checker' },
    { icon: HelpCircle, label: 'Help', path: '/help' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group"
              onClick={() => handleNavigation('/')}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 border border-slate-100">
                <img src="/tarp-logo.png" alt="VitaBuilder Logo" className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">VitaBuilder</span>
                <span className="hidden sm:block text-[10px] font-medium text-slate-500 uppercase tracking-wider">AI Resume Platform</span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-4">
              {user ? (
                <>
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" onClick={() => navigate('/dashboard')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                      Dashboard
                    </Button>
                    <Button variant="ghost" onClick={() => navigate('/job-tracker')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                      Job Tracker
                    </Button>
                    <Button variant="ghost" onClick={() => navigate('/ats-checker')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                      ATS Checker
                    </Button>
                    <Button variant="ghost" onClick={() => navigate('/about')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                      About
                    </Button>
                    <Button variant="ghost" onClick={() => navigate('/blogs')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                      Blog
                    </Button>
                    {isAdmin && (
                      <Button variant="ghost" onClick={() => navigate('/admin')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                        Admin
                      </Button>
                    )}
                  </div>

                  <div className="h-6 w-px bg-slate-200 mx-2"></div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-10 w-10 rounded-full hover:ring-2 hover:ring-blue-100 transition-all">
                        <Avatar className="h-10 w-10 border-2 border-slate-200">
                          <AvatarImage src={user.user_metadata?.avatar_url} alt={user.email || ''} />
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold">
                            {user.email?.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                          <p className="text-sm font-medium leading-none text-slate-900">My Account</p>
                          <p className="text-xs leading-none text-slate-500 truncate">
                            {user.email}
                          </p>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                        <User className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/help')}>
                        <Sparkles className="mr-2 h-4 w-4" />
                        <span>Help & Support</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleSignOut} className="text-red-600 focus:text-red-600 focus:bg-red-50">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" onClick={() => navigate('/about')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                      About
                    </Button>
                    <Button variant="ghost" onClick={() => navigate('/blogs')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                      Blog
                    </Button>
                    <Button variant="ghost" onClick={() => navigate('/ats-checker')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                      ATS Checker
                    </Button>
                    <Button variant="ghost" onClick={() => navigate('/help')} className="text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium transition-all">
                      Help
                    </Button>
                  </div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button onClick={() => navigate('/auth')} className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl transition-all rounded-full px-6">
                      Get Started
                    </Button>
                  </motion.div>
                </>
              )}
            </div>

            {/* Mobile Menu Button & User Avatar */}
            <div className="flex lg:hidden items-center space-x-2">
              {user && (
                <Avatar className="h-8 w-8 border-2 border-slate-200">
                  <AvatarImage src={user.user_metadata?.avatar_url} alt={user.email || ''} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs font-bold">
                    {user.email?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              )}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-6 h-6 text-slate-700" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-6 h-6 text-slate-700" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-[73px] right-0 bottom-0 w-full sm:w-80 bg-white shadow-2xl z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                {/* User Info (if logged in) */}
                {user && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="pb-6 border-b border-slate-200"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-12 w-12 border-2 border-slate-200">
                        <AvatarImage src={user.user_metadata?.avatar_url} alt={user.email || ''} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold">
                          {user.email?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">My Account</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Links */}
                <nav className="space-y-2">
                  {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.path}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        onClick={() => handleNavigation(item.path)}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors text-left group"
                      >
                        <Icon className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                        <span className="text-slate-700 group-hover:text-slate-900 font-medium">{item.label}</span>
                      </motion.button>
                    );
                  })}
                </nav>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-6 border-t border-slate-200 space-y-3"
                >
                  {user ? (
                    <Button
                      onClick={handleSignOut}
                      variant="outline"
                      className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Log out
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleNavigation('/auth')}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Get Started
                    </Button>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
