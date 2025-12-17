import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, Zap, Star, Users } from "lucide-react";

export default function FeaturesPage() {
  const features = [
    {
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      title: "AI-Powered Analysis",
      description:
        "Our AI scans your resume to identify missing skills, keywords, and formatting issues to maximize recruiter engagement.",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-blue-600" />,
      title: "ATS Optimization",
      description:
        "Ensure your resume passes Applicant Tracking Systems and reaches real recruiters effectively.",
    },
    {
      icon: <Star className="w-6 h-6 text-blue-600" />,
      title: "Personalized Suggestions",
      description:
        "Receive actionable tips to improve your resume layout, readability, and skill highlighting.",
    },
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Industry Benchmarking",
      description:
        "Compare your resume against industry standards and see how you rank among peers.",
    },
  ];

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-20 flex flex-col items-center">
      <div className="text-center max-w-3xl mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">Features</h1>
        <p className="text-gray-700 text-lg md:text-xl">
          Discover how Smart Resume Analyzer helps you optimize your resume and improve your chances of landing your dream job.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl w-full">
        {features.map((feature, idx) => (
          <Card key={idx} className="hover:shadow-lg transition border border-blue-200">
            <CardHeader className="flex items-center gap-3">
              {feature.icon}
              <CardTitle className="text-lg font-semibold text-blue-700">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600">{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Optional CTA */}
      <div className="mt-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-4">
          Ready to optimize your resume?
        </h2>
        <p className="text-gray-700 mb-6">
          Upload your resume now and see how Smart Resume Analyzer can help you get noticed by top recruiters.
        </p>
        <a
          href="/upload"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg shadow-md transition"
        >
          Upload Now
        </a>
      </div>
    </div>
  );
}
