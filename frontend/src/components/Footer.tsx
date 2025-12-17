import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Send, Sparkles } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="relative w-full bg-slate-50/50 pt-20 pb-10 overflow-hidden">
      {/* Decorative Blur Background */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-100/40 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          
          {/* Brand & Mission (Spans 5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
               <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                  <Sparkles size={20} />
               </div>
               <h2 className="text-2xl font-black tracking-tight text-slate-900">
                 Smart Resume <span className="text-blue-600">AI</span>
               </h2>
            </div>
            <p className="text-slate-500 text-lg leading-relaxed max-w-sm">
              Empowering the next generation of professionals with AI-driven insights to bypass the ATS and land dream roles.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Github, href: "https://github.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
                { icon: Twitter, href: "https://twitter.com" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links (Spans 3 columns) */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Platform</h3>
              <ul className="space-y-3 text-slate-500 font-medium text-sm">
                <li><Link to="/" className="hover:text-blue-600 transition-colors">Overview</Link></li>
                <li><Link to="/features" className="hover:text-blue-600 transition-colors">Features</Link></li>
                <li><Link to="/upload" className="hover:text-blue-600 transition-colors">Resume Scan</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Company</h3>
              <ul className="space-y-3 text-slate-500 font-medium text-sm">
                <li><Link to="/contact" className="hover:text-blue-600 transition-colors">Support</Link></li>
                <li><Link to="/contact" className="hover:text-blue-600 transition-colors">Privacy</Link></li>
                <li><Link to="/contact" className="hover:text-blue-600 transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Section (Spans 4 columns) */}
          <div className="lg:col-span-4 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Stay Optimized</h3>
            <p className="text-slate-500 text-sm">Get the latest ATS updates and career tips monthly.</p>
            <div className="relative group">
              <input
                type="email"
                placeholder="career@domain.com"
                className="w-full h-12 pl-4 pr-12 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 text-sm transition-all"
              />
              <button className="absolute right-2 top-2 w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-slate-900 transition-colors shadow-lg shadow-blue-100">
                <Send size={14} />
              </button>
            </div>
            <p className="text-[10px] text-slate-400">By subscribing, you agree to our Terms of Service.</p>
          </div>
        </div>

        <Separator className="mt-20 mb-8 bg-slate-200" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-widest">
          <div className="flex items-center gap-4">
             <span>Terms</span>
             <span className="w-1 h-1 rounded-full bg-slate-200" />
             <span>Privacy</span>
          </div>
          <p>© {new Date().getFullYear()} Smart Resume Analyzer. Built for the Future.</p>
        </div>
      </div>
    </footer>
  );
}