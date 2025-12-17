import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fdfdfd] flex items-center justify-center px-6 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[120px] -z-10 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />

      <div className="max-w-xl w-full text-center space-y-10">
        {/* Large Styled 404 */}
        <div className="relative">
          <h1 className="text-[12rem] md:text-[16rem] font-black leading-none tracking-tighter text-slate-900/5 select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="p-4 bg-white rounded-3xl shadow-2xl shadow-blue-100 border border-slate-100">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white rotate-12 shadow-lg shadow-blue-200">
                   <Home size={32} />
                </div>
             </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Lost in <span className="text-blue-600">cyberspace?</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed max-w-sm mx-auto">
            The page you're looking for has been moved or doesn't exist in our current index.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="h-14 px-8 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 transition-all group flex items-center gap-2"
            onClick={() => navigate("/")}
          >
            <Home size={18} />
            Back to Home
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            className="h-14 px-8 text-slate-600 font-bold rounded-2xl flex items-center gap-2 group"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            Previous Page
          </Button>
        </div>

        {/* Helper Links */}
        <div className="pt-12 border-t border-slate-100 flex flex-wrap justify-center gap-x-8 gap-y-4">
          {["Features", "Upload", "Contact", "Support"].map((item) => (
            <button
              key={item}
              onClick={() => navigate(`/${item.toLowerCase()}`)}
              className="text-xs font-bold text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}