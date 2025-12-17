import { useLocation, useNavigate } from "react-router-dom";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import 'react-circular-progressbar/dist/styles.css';
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, Download, RefreshCcw, CheckCircle2, XCircle, 
  Lightbulb, Code2, Zap, Search, ArrowRight, Briefcase, GraduationCap, Trophy
} from "lucide-react";
import axios from "axios";

// Standardizing the types
interface Project {
  name: string;
  description: string;
  technologies?: string[];
}

interface ResumeData {
  ats_score: number;
  raw_text: string;
  processing_time: string;
  experience: string[];
  education: string[];
  email: string;
  phone: string;
  projects: Project[];
  certifications: string[];
  achievements: string[];
  keyword_matches: string[];
  missing_skills: string[];
  rewrite_suggestions: string[];
  suggestions: string[];
  section_scores: Record<string, number>;
  action_verbs_count: number;
  job_title_input: string;
  job_desc_given: boolean;
  fail_reasons: string[];
  warnings: string[];
  suggestions_combined: string;
}

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const analysis: ResumeData = location.state?.analysis;

  if (!analysis) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md border border-slate-200">
          <AlertTriangle className="mx-auto text-amber-500 mb-4" size={48} />
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Analysis Missing</h2>
          <p className="text-slate-600 mb-6">Return to the upload page to start your resume analysis.</p>
          <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => navigate("/upload")}>
            Go to Upload
          </Button>
        </div>
      </div>
    );
  }

  const { 
    ats_score, section_scores, 
    keyword_matches, missing_skills, rewrite_suggestions, 
    job_title_input, 
    fail_reasons, action_verbs_count,
    experience, projects, education, achievements, certifications
  } = analysis;

  const API_BASE_URL = "http://localhost:5000";

  const handleDownload = async () => {
    try {
      const formData = new URLSearchParams();
      formData.append("resumeText", analysis.raw_text || "");
      formData.append("improvements", analysis.suggestions_combined || "");

      const response = await axios.post(`${API_BASE_URL}/download`, formData.toString(), {
        responseType: 'blob',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });

      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'AI_Resume_Optimization_Report.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download the report.");
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return { color: "#10B981", bg: "bg-green-50", text: "text-green-700", label: "Strong" };
    if (score >= 60) return { color: "#3B82F6", bg: "bg-blue-50", text: "text-blue-700", label: "Good" };
    if (score >= 40) return { color: "#F59E0B", bg: "bg-amber-50", text: "text-amber-700", label: "Fair" };
    return { color: "#EF4444", bg: "bg-red-50", text: "text-red-700", label: "Critical" };
  };

  const overallStyle = getScoreColor(ats_score);

  return (
    <div className="min-h-screen bg-[#f8fafc] py-16">
      {/* Sticky Top Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-none">Analysis Report</h2>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mt-1">
                Role: <span className="text-blue-600 font-bold">{job_title_input || "General Professional"}</span>
              </p>
            </div>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <Button variant="outline" size="sm" onClick={() => navigate("/upload")}>
              <RefreshCcw size={16} className="mr-2" /> Rescan
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleDownload}>
              <Download size={16} className="mr-2" /> Export PDF
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <Card className="lg:col-span-1 flex flex-col items-center justify-center p-6 bg-white border-none shadow-sm ring-1 ring-slate-200">
            <h3 className="text-slate-400 font-bold text-xs uppercase mb-4">ATS Score</h3>
            <div className="w-36 h-36">
              <CircularProgressbar
                value={ats_score}
                text={`${ats_score}%`}
                strokeWidth={10}
                styles={buildStyles({
                  pathColor: overallStyle.color,
                  textColor: '#1e293b',
                  trailColor: "#f1f5f9",
                  textSize: "24px",
                })}
              />
            </div>
            <Badge className={`mt-4 ${overallStyle.bg} ${overallStyle.text} border-none`}>
              {overallStyle.label} Match
            </Badge>
          </Card>

          <Card className="lg:col-span-3 p-6 border-none shadow-sm ring-1 ring-slate-200">
            <h3 className="text-slate-800 font-bold flex items-center gap-2 mb-6">
              <Search size={18} className="text-blue-500" /> Section Performance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {Object.entries(section_scores || {}).map(([section, score]) => (
                <div key={section} className="space-y-2">
                  <div className="flex justify-between text-sm font-semibold text-slate-600">
                    <span className="capitalize">{section.replace('_', ' ')}</span>
                    <span style={{ color: getScoreColor(score).color }}>{score}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${score}%`, backgroundColor: getScoreColor(score).color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* AI Recommendations Road Map */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-none shadow-lg ring-1 ring-blue-100 overflow-hidden">
            <CardHeader className="py-2">
              <CardTitle className="text-md flex items-center gap-2">
                <Lightbulb className="text-amber-400" size={20} /> Optimization Roadmap
              </CardTitle>
            </CardHeader>
            <div className="divide-y divide-slate-100">
              {fail_reasons?.map((reason, i) => (
                <div key={i} className="p-4 flex items-start gap-4 bg-red-50/30">
                  <Badge className="bg-red-500 text-white shrink-0 mt-0.5">Critical</Badge>
                  <p className="text-sm font-medium text-slate-800">{reason}</p>
                </div>
              ))}
              {rewrite_suggestions?.map((s, i) => (
                <div key={i} className="p-4 flex items-start gap-4 hover:bg-slate-50">
                  <Badge className="bg-blue-500 text-white shrink-0 mt-0.5">Rewrite</Badge>
                  <p className="text-sm text-slate-600">{s}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border-none shadow-sm ring-1 ring-slate-200">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-md flex items-center gap-2"><Zap className="text-amber-500" size={18} /> Quick Improvements</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {action_verbs_count < 15 && (
                <div className="flex gap-3">
                  <div className="bg-amber-100 p-2 rounded h-fit"><ArrowRight size={14} className="text-amber-700"/></div>
                  <p className="text-sm text-slate-600">Your action verb count is low ({action_verbs_count}). Replace passive words with <strong>"Achieved"</strong> or <strong>"Implemented"</strong>.</p>
                </div>
              )}
              {missing_skills?.length > 0 && (
                <div className="flex gap-3">
                  <div className="bg-blue-100 p-2 rounded h-fit"><ArrowRight size={14} className="text-blue-700"/></div>
                  <p className="text-sm text-slate-600">Integrate <strong>{missing_skills[0]}</strong> and <strong>{missing_skills[1]}</strong> naturally into your experience bullets.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Main Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Experience Section */}
          <section className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
              <Briefcase size={20} className="text-blue-600" /> Experience Breakdown
            </h3>
            <Card className="border-none shadow-sm ring-1 ring-slate-200">
              <CardContent className="p-6">
                {experience?.length > 0 ? (
                  <ul className="space-y-4">
                    {experience.map((exp, i) => (
                      <li key={i} className="text-sm text-slate-600 flex gap-3 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                        {exp}
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-slate-400 italic text-sm">No experience data found.</p>}
              </CardContent>
            </Card>
          </section>

          {/* Keywords & Skills */}
          <section className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
              <Code2 size={20} className="text-blue-600" /> Skill Match Analysis
            </h3>
            <Card className="border-none shadow-sm ring-1 ring-slate-200 h-fit">
              <CardContent className="p-6 space-y-6">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase mb-3 flex items-center gap-1">
                    <CheckCircle2 size={14} className="text-green-500"/> Matched Keywords
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {keyword_matches?.map((k, i) => (
                      <Badge key={i} className="bg-green-100 text-green-700 hover:bg-green-200 border-none">{k}</Badge>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-3 flex items-center gap-1">
                    <XCircle size={14} className="text-red-500"/> Missing High-Value Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {missing_skills?.map((k, i) => (
                      <Badge key={i} variant="outline" className="text-red-600 border-red-200 bg-red-50">{k}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Projects Section */}
          <section className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
              <Trophy size={20} className="text-amber-500" /> Featured Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects?.map((proj, i) => (
                <Card key={i} className="border-none shadow-sm ring-1 ring-slate-200 flex flex-col">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold text-blue-700">{proj.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-xs text-slate-500 leading-relaxed mb-4">{proj.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies?.map((tech, j) => (
                        <Badge key={j} variant="secondary" className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Education & Achievements */}
          <section className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
              <GraduationCap size={20} className="text-blue-600" /> Education
            </h3>
            <Card className="border-none shadow-sm ring-1 ring-slate-200">
              <CardContent className="p-4">
                {education?.map((edu, i) => (
                  <p key={i} className="text-sm text-slate-600 font-medium">{edu}</p>
                ))}
              </CardContent>
            </Card>
          </section>

          <section className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
              <Trophy size={20} className="text-amber-500" /> Honors & Certs
            </h3>
            <div className="flex flex-wrap gap-2">
              {certifications?.concat(achievements || []).map((item, i) => (
                <Badge key={i} variant="outline" className="bg-white border-slate-200 text-slate-600 px-3 py-1">
                  {item}
                </Badge>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}