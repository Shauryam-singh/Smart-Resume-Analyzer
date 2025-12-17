import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { Users, FileText, BarChart3, Sparkles, CheckCircle2, Mail } from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="scroll-smooth">
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex flex-col justify-center items-center text-center px-4"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-blue-700 mb-4 drop-shadow-sm">
          Smart Resume Analyzer
        </h1>
        <p className="text-lg md:text-2xl text-gray-700 mb-8 max-w-2xl">
          Upload your resume and let AI help you optimize it for recruiters and ATS systems.
        </p>
        <div className="flex gap-4">
          <Button
            className="px-8 py-3 text-lg shadow-md hover:shadow-lg bg-blue-600 hover:bg-blue-700 text-white transition"
            onClick={() => navigate("/upload")}
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            className="px-8 py-3 text-lg"
            onClick={() =>
              document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Learn More
          </Button>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-blue-200 to-transparent my-12"></div>

      {/* Stats Section */}
      <section className="bg-white py-20 px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-700">Our Impact</h2>
          <p className="text-gray-600 mt-2">Trusted by professionals worldwide</p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <Card className="py-6 hover:shadow-md transition">
            <CardHeader>
              <Users className="mx-auto w-10 h-10 text-blue-600 mb-2" />
              <CardTitle className="text-4xl font-bold text-blue-600">10K+</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Resumes Analyzed</p>
            </CardContent>
          </Card>
          <Card className="py-6 hover:shadow-md transition">
            <CardHeader>
              <BarChart3 className="mx-auto w-10 h-10 text-blue-600 mb-2" />
              <CardTitle className="text-4xl font-bold text-blue-600">85%</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Interview Success Rate</p>
            </CardContent>
          </Card>
          <Card className="py-6 hover:shadow-md transition">
            <CardHeader>
              <FileText className="mx-auto w-10 h-10 text-blue-600 mb-2" />
              <CardTitle className="text-4xl font-bold text-blue-600">50+</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Companies Optimized For</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Upload Section */}
      <section
        id="upload"
        className="min-h-screen flex flex-col justify-center items-center bg-blue-50 px-4 py-20"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">
          Upload Your Resume
        </h2>
        <p className="text-gray-700 mb-8 max-w-xl text-center">
          Simply upload your resume, and our AI-powered system will analyze it for keyword matches,
          missing skills, and ATS optimization.
        </p>
        <Button
          className="px-6 py-3 text-lg shadow-md hover:shadow-lg bg-blue-600 hover:bg-blue-700 text-white transition"
          onClick={() => navigate("/upload")}
        >
          Upload Now
        </Button>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="min-h-screen flex flex-col justify-center items-center bg-white px-4 py-20"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-3">
          Why Choose Us?
        </h2>
        <p className="text-gray-600 text-lg mb-12 text-center max-w-2xl">
          Our tool is built to give you a competitive edge in your job search.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
          <Card className="hover:shadow-xl transition">
            <CardHeader>
              <Sparkles className="w-8 h-8 text-blue-600 mb-3" />
              <CardTitle className="text-xl font-semibold">ATS Optimization</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Ensure your resume passes Applicant Tracking Systems with targeted keyword analysis.
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-xl transition">
            <CardHeader>
              <CheckCircle2 className="w-8 h-8 text-blue-600 mb-3" />
              <CardTitle className="text-xl font-semibold">AI Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Get smart recommendations to improve formatting, grammar, and overall readability.
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-xl transition">
            <CardHeader>
              <Users className="w-8 h-8 text-blue-600 mb-3" />
              <CardTitle className="text-xl font-semibold">Skill Matching</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Match your skills with job descriptions and see where you can improve.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="min-h-screen flex flex-col justify-center items-center bg-white px-4 py-20"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-3">
          What Our Users Say
        </h2>
        <p className="text-gray-600 text-lg mb-12 text-center max-w-2xl">
          Hear from professionals who used Smart Resume Analyzer to level up their careers.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          <Card className="p-6 hover:shadow-lg transition">
            <p className="text-gray-700 mb-4 italic">
              “Smart Resume Analyzer helped me land 3 interviews in just a week! The AI suggestions were spot on.”
            </p>
            <p className="font-semibold text-gray-900">— Priya S, Software Engineer</p>
          </Card>
          <Card className="p-6 hover:shadow-lg transition">
            <p className="text-gray-700 mb-4 italic">
              “I never realized how poorly my resume matched job descriptions until I used this tool. Highly recommend!”
            </p>
            <p className="font-semibold text-gray-900">— Arjun M, Data Analyst</p>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="bg-blue-50 px-4 py-20 flex flex-col items-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-lg text-blue-700 mb-2">Is this tool free?</h3>
            <p className="text-gray-600">Yes, the basic resume analysis is completely free. Premium features are coming soon.</p>
          </Card>
          <Card className="p-6">
            <h3 className="font-semibold text-lg text-blue-700 mb-2">Will my data be safe?</h3>
            <p className="text-gray-600">Absolutely! Your resumes are not shared with third parties and are processed securely.</p>
          </Card>
          <Card className="p-6">
            <h3 className="font-semibold text-lg text-blue-700 mb-2">What formats are supported?</h3>
            <p className="text-gray-600">We support PDF and DOCX uploads for the best analysis results.</p>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col justify-center items-center bg-white px-4 py-20"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-3">Contact Us</h2>
        <p className="text-gray-700 mb-8 max-w-xl text-center">
          Have questions or need support? Send us a message below.
        </p>
        <form className="w-full max-w-lg space-y-4 bg-blue-50 p-6 rounded-lg shadow-md">
          <Input type="text" placeholder="Your Name" />
          <Input type="email" placeholder="Your Email" />
          <Textarea placeholder="Your Message" className="min-h-[120px]" />
          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white flex gap-2">
            <Mail className="w-5 h-5" /> Send Message
          </Button>
        </form>
      </section>
    </div>
  );
}
