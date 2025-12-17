import { Card, CardContent } from "@/components/ui/card";
import { 
  Zap, CheckCircle2, Sparkles, 
  ArrowRight, ShieldCheck, BarChart3, Search, 
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FeaturesPage() {
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-blue-500" />,
      title: "AI Analysis",
      description: "Proprietary LLM technology scans your resume to find semantic gaps that basic keyword tools miss.",
      color: "bg-blue-50",
    },
    {
      icon: <Search className="w-8 h-8 text-purple-500" />,
      title: "ATS Ghost-Testing",
      description: "Simulate how major platforms like Workday and Taleo parse your specific document structure.",
      color: "bg-purple-50",
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-green-500" />,
      title: "Impact Scoring",
      description: "Quantify your achievements. Our AI suggests ways to turn 'did tasks' into 'delivered results'.",
      color: "bg-green-50",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-amber-500" />,
      title: "Privacy First",
      description: "Your data is yours. We offer encrypted processing and instant data deletion options.",
      color: "bg-amber-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdfdfd] relative">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] -z-10" />

      <main className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-widest">
            <Sparkles size={12} className="text-blue-400" /> Professional Suite
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Powerful tools for <span className="text-blue-600">career growth.</span>
          </h1>
          <p className="text-slate-500 text-lg md:text-xl leading-relaxed">
            Stop guessing why you aren't getting interviews. Our AI-driven suite provides 
            the technical edge needed in today's competitive job market.
          </p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {features.map((feature, idx) => (
            <Card key={idx} className="group border-slate-200 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-300 overflow-hidden bg-white">
              <CardContent className="p-8 space-y-6">
                <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Feature Section with Image Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-slate-900 rounded-[2.5rem] p-8 lg:p-16 text-white overflow-hidden relative">
          <div className="space-y-8 relative z-10">
            <h2 className="text-4xl font-bold tracking-tight">
              Real-time Feedback <br />
              <span className="text-blue-400">while you optimize.</span>
            </h2>
            <div className="space-y-6">
              {[
                "Instant parsing of PDF and DOCX formats",
                "Context-aware keyword density checking",
                "Action verb strength scoring",
                "Section-by-section breakdown"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-slate-300">
                  <CheckCircle2 size={20} className="text-blue-400" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <Button 
              className="bg-blue-600 hover:bg-blue-500 text-white h-14 px-8 rounded-xl font-bold text-lg group"
              onClick={() => window.location.href = "/upload"}
            >
              Get Started Free 
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full" />
            <div className="relative border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl p-4 shadow-2xl">
                {/* Mockup of a resume being analyzed */}
                
                <div className="h-64 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-white/5">
                   <Activity size={48} className="text-blue-500 animate-pulse" />
                </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}