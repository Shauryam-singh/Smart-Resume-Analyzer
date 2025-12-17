import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { 
  UploadCloud, Activity, BrainCircuit, 
  Sparkles, Briefcase, ChevronRight, CheckCircle2 
} from "lucide-react";
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from "@/components/ui/select";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDesc, setJobDesc] = useState("");
  const [experience, setExperience] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [experienceLevels, setExperienceLevels] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const API_BASE_URL = "http://localhost:5000";

  useEffect(() => {
    axios.get(`${API_BASE_URL}/experience-levels`)
      .then(res => setExperienceLevels(res.data))
      .catch(() => {
        setExperienceLevels(["Internship", "Fresher", "1-2 Years", "3-5 Years", "5+ Years"]);
      });
  }, []);

  const handleUpload = async () => {
    if (!file || !experience) {
      alert("Please upload resume and select experience level");
      return;
    }

    setIsAnalyzing(true);
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("experienceLevel", experience);
    formData.append("jobDescription", jobDesc);

    try {
      const res = await axios.post(`${API_BASE_URL}/analyze`, formData);
      navigate("/dashboard", {
        state: { analysis: res.data, filename: file.name }
      });
    } catch (err) {
      console.error(err);
      alert("Error analyzing resume.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfdfd] flex flex-col items-center">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />
      
      <main className="max-w-4xl w-full px-6 py-16 md:py-24">
        {/* Header Section */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={14} /> AI-Powered ATS Optimization
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Land your dream job <span className="text-blue-600">faster.</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Upload your resume and let our AI analyze it against industry standards and specific job requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 space-y-6">
            <Card className="border-slate-200 shadow-2xl shadow-blue-100/50 overflow-hidden">
              <div className="h-2 bg-blue-600 w-full" />
              <CardContent className="p-8 space-y-6">
                
                {/* Experience Level */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Briefcase size={16} className="text-blue-500" /> Professional Level
                  </label>
                  <Select value={experience} onValueChange={setExperience}>
                    <SelectTrigger className="h-12 border-slate-200 focus:ring-blue-500 transition-all">
                      <SelectValue placeholder="Where are you in your career?" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      {experienceLevels.map(exp => (
                        <SelectItem key={exp} value={exp}>{exp}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Job Description */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <BrainCircuit size={16} className="text-blue-500" /> Target Job Description
                  </label>
                  <Textarea
                    placeholder="Paste the JD here for a detailed keyword match analysis..."
                    className="min-h-[160px] border-slate-200 focus:ring-blue-500 resize-none transition-all p-4"
                    value={jobDesc}
                    onChange={e => setJobDesc(e.target.value)}
                  />
                </div>

                {/* Resume Upload Zone */}
                <div 
                  className={`group relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 ${
                    file ? 'border-green-400 bg-green-50/30' : 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/30'
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input 
                    ref={fileInputRef} 
                    type="file" 
                    accept=".pdf,.doc,.docx" 
                    className="hidden" 
                    onChange={e => e.target.files && setFile(e.target.files[0])} 
                  />
                  <div className="flex flex-col items-center cursor-pointer">
                    {file ? (
                      <CheckCircle2 size={40} className="text-green-500 mb-2 animate-in zoom-in" />
                    ) : (
                      <UploadCloud size={40} className="text-slate-300 group-hover:text-blue-500 transition-colors mb-2" />
                    )}
                    <p className="font-bold text-slate-700">
                      {file ? file.name : "Click to upload your resume"}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">Supports PDF, DOCX (Max 5MB)</p>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  onClick={handleUpload}
                  disabled={isAnalyzing || !file || !experience}
                  className="w-full h-14 bg-slate-900 hover:bg-blue-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-200 transition-all group"
                >
                  {isAnalyzing ? (
                    <Activity className="mr-2 animate-spin" />
                  ) : (
                    <div className="flex items-center gap-2">
                      <BrainCircuit size={20} />
                      Analyze My Resume
                      <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Features/Social Proof */}
          <div className="lg:col-span-5 space-y-6 pt-4">
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                   <Activity size={18} className="text-blue-500" /> What we analyze:
                </h4>
                <ul className="space-y-4">
                  {[
                    "Keyword Matching with Job Descriptions",
                    "ATS Formatting & Readability",
                    "Action Verb Impact & Power Words",
                    "Section-wise Scoring (Skills, Experience, etc.)"
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
                      {text}
                    </li>
                  ))}
                </ul>
             </div>

             <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 border-none text-white p-6 rounded-2xl overflow-hidden relative">
                <div className="relative z-10">
                  <p className="text-blue-100 text-sm font-medium mb-2">Pro Tip:</p>
                  <p className="text-sm leading-relaxed">
                    Resumes with <strong>80%+ match</strong> scores are 4x more likely to be requested for an interview.
                  </p>
                </div>
                <Sparkles className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10" />
             </Card>
          </div>
        </div>
      </main>
    </div>
  );
}