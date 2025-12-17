import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { 
  Mail, Phone, MapPin, Send, MessageCircle, 
  Sparkles, Linkedin, Twitter, Github 
} from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#fdfdfd] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Branding & Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-wider">
                <Sparkles size={14} /> We're here to help
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight">
                Get in <span className="text-blue-600">touch.</span>
              </h1>
              <p className="text-slate-500 text-lg md:text-xl leading-relaxed max-w-md">
                Have questions about your ATS score or need custom enterprise solutions? Drop us a line.
              </p>
            </div>

            {/* Quick Contact Links */}
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Us</p>
                  <p className="text-lg font-bold text-slate-700">support@smartresume.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Call Us</p>
                  <p className="text-lg font-bold text-slate-700">+91 123-456-7890</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Office</p>
                  <p className="text-lg font-bold text-slate-700">Lucknow, India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-8 flex gap-4">
               {[Linkedin, Twitter, Github].map((Icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all">
                   <Icon size={18} />
                 </a>
               ))}
            </div>
          </div>

          {/* Right Column: The Form */}
          <Card className="border-slate-200 shadow-2xl shadow-blue-100/50 p-2 overflow-hidden bg-white/80 backdrop-blur-sm">
            <div className="bg-slate-50/50 rounded-xl p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <MessageCircle className="text-blue-600" /> Send a message
                </h3>
                <p className="text-slate-500 text-sm">Typical response time: Under 24 hours.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase">Full Name</label>
                  <Input placeholder="John Doe" className="h-12 bg-white border-slate-200 focus:ring-blue-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase">Email Address</label>
                  <Input type="email" placeholder="john@company.com" className="h-12 bg-white border-slate-200 focus:ring-blue-500" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase">Subject</label>
                <Input placeholder="How can we help?" className="h-12 bg-white border-slate-200 focus:ring-blue-500" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase">Message</label>
                <Textarea 
                  placeholder="Tell us more about your inquiry..." 
                  className="min-h-[150px] bg-white border-slate-200 focus:ring-blue-500 resize-none p-4" 
                />
              </div>

              <Button className="w-full h-14 bg-blue-600 hover:bg-slate-900 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center gap-2 group">
                Submit Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}