import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { 
  BarChart3, Sparkles, 
  ArrowRight, ChevronRight, MessageSquare, Shield 
} from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#fdfdfd] text-slate-900 overflow-x-hidden selection:bg-blue-100 selection:text-blue-700">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
        {/* Animated Background Decor */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-indigo-100/40 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-blue-600 text-sm font-bold animate-in fade-in slide-in-from-bottom-4">
            <Sparkles size={16} /> <span className="text-slate-600">Now with AI Analysis</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] lg:max-w-4xl mx-auto">
            Your resume, <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">reimagined.</span>
          </h1>
          
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Stop sending resumes into the void. Use our AI-driven ATS engine to optimize your 
            technical profile and land interviews with top-tier companies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              className="h-14 px-8 text-lg rounded-xl bg-slate-900 text-white hover:bg-blue-600 shadow-xl shadow-blue-100 transition-all group"
              onClick={() => navigate("/upload")}
            >
              Analyze My Resume <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="h-14 px-8 text-lg font-bold text-slate-600"
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
            >
              See How It Works
            </Button>
          </div>
        </div>
      </section>

      {/* --- STATS STRIP --- */}
      <section className="border-y border-slate-100 bg-slate-50/50 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Resumes Scanned", value: "1k+" },
            { label: "Interview Rate", value: "88%" },
            { label: "Success Stories", value: "800+" },
            { label: "Tech Partners", value: "4+" },
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <p className="text-3xl font-black text-slate-900">{stat.value}</p>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- BENTO FEATURES --- */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4">
              Built for modern <br /> recruiting workflows.
            </h2>
            <p className="text-slate-500 text-lg">Everything you need to beat the ATS and impress hiring managers.</p>
          </div>
          <Button variant="link" className="text-blue-600 font-bold text-lg p-0 h-auto group">
            Explore all features <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 bg-slate-900 text-white border-none shadow-2xl overflow-hidden group">
            <CardContent className="p-10 flex flex-col md:flex-row gap-10 items-center">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                  <BarChart3 className="text-white" />
                </div>
                <h3 className="text-3xl font-bold">Smart Score™ Analysis</h3>
                <p className="text-slate-400 leading-relaxed">
                  Our proprietary algorithm scores your resume across 50+ data points used by modern 
                  Applicant Tracking Systems like Workday and Greenhouse.
                </p>
              </div>
              <div className="w-full md:w-1/2 aspect-video bg-white/5 rounded-xl border border-white/10 p-4 relative overflow-hidden">
                <div className="h-2 w-2/3 bg-blue-500 rounded-full mb-4" />
                <div className="h-2 w-full bg-white/10 rounded-full mb-2" />
                <div className="h-2 w-5/6 bg-white/10 rounded-full mb-2" />
                <div className="absolute bottom-4 right-4 text-4xl font-black text-blue-500">88%</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200 hover:border-blue-500 transition-colors group">
            <CardContent className="p-10 space-y-6">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                <Shield size={24} />
              </div>
              <h3 className="text-2xl font-bold">Privacy First</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Your career data is sensitive. We never share your resume with 3rd parties without your consent.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* --- CONTACT CTA --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <MessageSquare size={200} />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="text-white space-y-6">
              <h2 className="text-4xl md:text-6xl font-black leading-tight">
                Ready to level up <br /> your career?
              </h2>
              <p className="text-blue-100 text-lg opacity-90 max-w-md leading-relaxed">
                Join thousands of engineers and designers who have optimized their profiles 
                using our AI engine.
              </p>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-blue-600 bg-slate-200" />
                  ))}
                </div>
                <p className="text-sm font-bold text-blue-50">Join 1,000+ users</p>
              </div>
            </div>

            <Card className="bg-white border-none shadow-2xl p-2">
              <div className="p-8 space-y-4">
                <h4 className="text-xl font-bold text-slate-900">Get in touch</h4>
                <div className="space-y-4">
                  <Input placeholder="Your Email" className="h-12 border-slate-100 bg-slate-50" />
                  <Textarea placeholder="How can we help?" className="min-h-[100px] border-slate-100 bg-slate-50" />
                  <Button className="w-full h-12 bg-blue-600 hover:bg-slate-900 transition-all font-bold">
                    Send Message
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

    </div>
  );
}