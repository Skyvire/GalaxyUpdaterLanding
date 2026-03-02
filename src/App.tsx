import React, { useState, useEffect } from 'react';
import { 
  Download, 
  ShieldCheck, 
  Zap, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Globe, 
  Star,
  Menu,
  X,
  ChevronRight,
  DollarSign,
  Share2,
  TrendingUp,
  Wallet,
  Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Toast = ({ message, isVisible, onClose }: { message: string, isVisible: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        initial={{ opacity: 0, y: 50, x: '-50%' }}
        animate={{ opacity: 1, y: 0, x: '-50%' }}
        exit={{ opacity: 0, y: 20, x: '-50%' }}
        className="fixed bottom-8 left-1/2 z-[100] bg-galaxy-dark text-white px-6 py-3 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3 min-w-[300px]"
      >
        <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-5 h-5 text-white" />
        </div>
        <p className="font-medium">{message}</p>
        <button onClick={onClose} className="ml-auto text-slate-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    )}
  </AnimatePresence>
);

const Navbar = ({ onAction }: { onAction: (msg: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-lg border-b border-slate-200 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-gradient-to-br from-galaxy-primary to-galaxy-secondary rounded-xl flex items-center justify-center shadow-lg shadow-galaxy-primary/20">
            <Zap className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-galaxy-dark">
            Galaxy<span className="text-galaxy-primary">Updater</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-galaxy-primary transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-galaxy-primary transition-colors">How it Works</a>
          <a href="#partner" className="text-sm font-medium text-slate-600 hover:text-galaxy-primary transition-colors">Partner Program</a>
          <button 
            onClick={() => onAction("Starting GalaxyUpdater download...")}
            className="bg-galaxy-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 active:scale-95 transition-all shadow-lg shadow-slate-900/10 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download Free
          </button>
        </div>

        <button className="md:hidden text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-slate-600">Features</a>
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-slate-600">How it Works</a>
            <a href="#partner" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-slate-600">Partner Program</a>
            <button 
              onClick={() => {
                onAction("Starting GalaxyUpdater download...");
                setIsMobileMenuOpen(false);
              }}
              className="bg-galaxy-primary text-white px-6 py-3 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 active:scale-95"
            >
              <Download className="w-5 h-5" />
              Download Free
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-default"
  >
    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-galaxy-primary/10 transition-colors">
      <Icon className="w-7 h-7 text-galaxy-primary" />
    </div>
    <h3 className="text-xl font-display font-bold text-galaxy-dark mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{description}</p>
  </motion.div>
);

const MiniChart = () => {
  const points = [40, 25, 45, 30, 55, 40, 70, 50, 85];
  return (
    <div className="h-20 w-full flex items-end gap-1 px-1">
      {points.map((p, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${p}%` }}
          transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
          className="flex-1 bg-emerald-500/40 rounded-t-sm hover:bg-emerald-400 transition-colors cursor-pointer relative group"
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-galaxy-dark text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
            ${p * 2}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const [toast, setToast] = useState<{ isVisible: boolean, message: string }>({ isVisible: false, message: "" });

  const showToast = (message: string) => {
    setToast({ isVisible: true, message });
    setTimeout(() => setToast(prev => ({ ...prev, isVisible: false })), 3000);
  };

  return (
    <div className="min-h-screen selection:bg-galaxy-primary/30">
      <Navbar onAction={showToast} />
      <Toast message={toast.message} isVisible={toast.isVisible} onClose={() => setToast(prev => ({ ...prev, isVisible: false }))} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden hero-gradient">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-galaxy-primary/10 text-galaxy-primary text-sm font-bold mb-6 border border-galaxy-primary/20">
                <Star className="w-4 h-4 fill-current" />
                <span>Trusted by 500,000+ users worldwide</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-extrabold text-galaxy-dark leading-[1.1] mb-8">
                Your PC, <br />
                <span className="gradient-text">Always Updated.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
                GalaxyUpdater automatically installs and updates essential software, drivers, and tools. No more manual searching, no more outdated apps.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => showToast("Starting GalaxyUpdater download...")}
                  className="bg-galaxy-primary text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-sky-500 active:scale-95 transition-all shadow-2xl shadow-galaxy-primary/30 flex items-center justify-center gap-3 group"
                >
                  <Download className="w-6 h-6 group-hover:translate-y-0.5 transition-transform" />
                  Download GalaxyUpdater
                </button>
                <button 
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-slate-50 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-8 flex items-center gap-6 text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm font-medium">100% Free</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm font-medium">No Malware</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm font-medium">Windows 10/11</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 glass rounded-[2.5rem] p-4 shadow-2xl overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/software/1200/800" 
                  alt="GalaxyUpdater Interface" 
                  className="rounded-[2rem] w-full shadow-inner"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-galaxy-primary/20 blur-3xl rounded-full -z-10"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-galaxy-secondary/20 blur-3xl rounded-full -z-10"></div>
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-6 top-1/4 glass p-4 rounded-2xl shadow-xl z-20 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="text-emerald-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</p>
                    <p className="text-sm font-bold text-galaxy-dark">All Apps Updated</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -left-6 bottom-1/4 glass p-4 rounded-2xl shadow-xl z-20 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Download className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Activity</p>
                    <p className="text-sm font-bold text-galaxy-dark">Installing Drivers...</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-galaxy-primary uppercase tracking-[0.2em] mb-4">Powerful Features</h2>
            <p className="text-4xl lg:text-5xl font-display font-bold text-galaxy-dark mb-6">Everything you need to keep your PC healthy.</p>
            <p className="text-lg text-slate-500">GalaxyUpdater is designed to be the only tool you need after a fresh Windows install or for regular maintenance.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Zap}
              title="One-Click Install"
              description="Select the software you need and install it all at once. No more clicking 'Next' a hundred times."
              delay={0.1}
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Verified & Safe"
              description="Every piece of software in our library is scanned for malware and verified for authenticity."
              delay={0.2}
            />
            <FeatureCard 
              icon={Globe}
              title="Auto-Updates"
              description="GalaxyUpdater runs in the background and keeps your apps updated to the latest stable versions."
              delay={0.3}
            />
            <FeatureCard 
              icon={Cpu}
              title="Driver Management"
              description="Automatically detect missing or outdated drivers and install the correct versions for your hardware."
              delay={0.4}
            />
            <FeatureCard 
              icon={Users}
              title="Community Library"
              description="Access thousands of community-requested tools and niche software not found elsewhere."
              delay={0.5}
            />
            <FeatureCard 
              icon={CheckCircle2}
              title="Clean Uninstall"
              description="Remove software completely without leaving behind registry junk or leftover files."
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* Partner Program Section */}
      <section id="partner" className="py-24 bg-galaxy-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-galaxy-primary blur-[120px] rounded-full translate-x-[-50%] translate-y-[-50%]"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-galaxy-secondary blur-[120px] rounded-full translate-x-[50%] translate-y-[50%]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-white/5 border border-white/10 rounded-[3rem] p-8 lg:p-16 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-bold mb-6">
                  <DollarSign className="w-4 h-4" />
                  <span>GalaxyPartner Program</span>
                </div>
                <h2 className="text-4xl lg:text-6xl font-display font-bold text-white mb-8 leading-tight">
                  Earn Money by <br />
                  <span className="text-galaxy-primary">Sharing GalaxyUpdater</span>
                </h2>
                <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                  Join our partner program and get paid for every successful installation. Help your friends and clients keep their PCs updated while earning passive income.
                </p>
                
                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-galaxy-primary/20 flex items-center justify-center shrink-0">
                      <Share2 className="text-galaxy-primary w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-1">Get Your Unique Link</h4>
                      <p className="text-slate-400">Sign up and get a personalized referral link in seconds.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-galaxy-primary/20 flex items-center justify-center shrink-0">
                      <Users className="text-galaxy-primary w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-1">Invite Others</h4>
                      <p className="text-slate-400">Share your link with friends, family, or on your social media.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-galaxy-primary/20 flex items-center justify-center shrink-0">
                      <DollarSign className="text-galaxy-primary w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-1">Earn Commissions</h4>
                      <p className="text-slate-400">Receive payouts for every new active user you bring to the platform.</p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => showToast("Redirecting to Partner Registration...")}
                  className="w-full sm:w-auto bg-white text-galaxy-dark px-10 py-4 rounded-2xl text-lg font-bold hover:bg-slate-100 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  Become a Partner
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="relative">
                <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] relative z-10 shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                        <TrendingUp className="text-emerald-500 w-6 h-6" />
                      </div>
                      <h3 className="text-white font-bold text-xl">Earnings</h3>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
                        <Bell className="w-4 h-4" />
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
                        <Wallet className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 shadow-inner">
                      <div className="flex justify-between items-start mb-2">
                        <p className="text-slate-400 text-sm">Total Balance</p>
                        <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">+12% this week</span>
                      </div>
                      <p className="text-4xl font-display font-bold text-white">$1,248.50</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                        <p className="text-slate-400 text-xs mb-1">Referrals</p>
                        <p className="text-2xl font-display font-bold text-white">412</p>
                      </div>
                      <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                        <p className="text-slate-400 text-xs mb-1">Conversion</p>
                        <p className="text-2xl font-display font-bold text-white">12.4%</p>
                      </div>
                    </div>

                    <div className="pt-2">
                      <div className="flex items-center justify-between text-xs mb-4 text-slate-400 font-bold uppercase tracking-wider">
                        <span>Weekly Growth</span>
                        <span className="text-emerald-500">View Report</span>
                      </div>
                      <MiniChart />
                    </div>

                    <div className="pt-4">
                      <div className="flex items-center justify-between text-sm mb-3">
                        <span className="text-slate-400">Next Payout</span>
                        <span className="text-white font-bold">$150.00 left</span>
                      </div>
                      <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden p-0.5">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: '85%' }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                        ></motion.div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Decorative glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-emerald-500/10 blur-[120px] -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-galaxy-dark mb-8">Ready to upgrade your PC experience?</h2>
          <p className="text-xl text-slate-600 mb-12">Join thousands of users who have simplified their software management with GalaxyUpdater.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => showToast("Starting GalaxyUpdater download...")}
              className="bg-galaxy-primary text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-sky-500 active:scale-95 transition-all shadow-2xl shadow-galaxy-primary/30 flex items-center justify-center gap-3"
            >
              <Download className="w-7 h-7" />
              Download Now
            </button>
            <button 
              onClick={() => showToast("Opening software catalog...")}
              className="bg-white text-slate-700 border border-slate-200 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-slate-50 active:scale-95 transition-all"
            >
              View Software List
            </button>
          </div>
          <p className="mt-8 text-slate-400 text-sm">Compatible with Windows 10, 11 (64-bit). No credit card required.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="w-8 h-8 bg-gradient-to-br from-galaxy-primary to-galaxy-secondary rounded-lg flex items-center justify-center">
                  <Zap className="text-white w-5 h-5" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight text-galaxy-dark">
                  Galaxy<span className="text-galaxy-primary">Updater</span>
                </span>
              </div>
              <p className="text-slate-500 max-w-xs mb-8">
                The most reliable way to keep your Windows PC updated and secure. Free forever, built for everyone.
              </p>
              <div className="flex gap-4">
                {['twitter', 'github', 'discord'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-galaxy-primary hover:text-white transition-all">
                    <Globe className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-galaxy-dark mb-6">Product</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Software List</a></li>
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Changelog</a></li>
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Roadmap</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-galaxy-dark mb-6">Program</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Partner Program</a></li>
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Affiliate Login</a></li>
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Commission Rates</a></li>
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-galaxy-dark mb-6">Support</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-galaxy-primary transition-colors">Status</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 flex flex-col md:row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">© 2024 GalaxyUpdater. All rights reserved.</p>
            <div className="flex gap-8 text-sm text-slate-400">
              <a href="#" className="hover:text-galaxy-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-galaxy-primary transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-galaxy-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
