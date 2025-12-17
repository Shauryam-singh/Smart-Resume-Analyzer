import { useState, useEffect } from "react";
import { Menu, Sparkles, ArrowRight } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Analyze", href: "/upload" },
    { name: "Features", href: "/features" },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "py-3 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm" 
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white group-hover:bg-blue-600 transition-colors shadow-lg shadow-blue-100">
              <Sparkles size={18} />
            </div>
            <span className="text-xl font-black tracking-tighter text-slate-900">
              Smart Resume <span className="text-blue-600">AI</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            <div className="flex items-center bg-slate-100/50 rounded-full p-1 border border-slate-200/50 mr-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                    location.pathname === link.href
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <Button
              onClick={() => navigate("/upload")}
              className="bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-full px-6 shadow-xl shadow-blue-100 transition-all flex items-center gap-2 group"
            >
              Get Started
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Mobile Menu (Sheet) */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 text-slate-900 hover:bg-blue-50 transition-colors">
                  <Menu size={24} />
                </button>
              </SheetTrigger>
              <SheetContent side="top" className="h-fit pb-10 rounded-b-[2rem] border-none shadow-2xl">
                <div className="flex flex-col gap-6 pt-10 px-4">
                  <div className="flex flex-col gap-2">
                    {navLinks.map((link) => (
                      <Link
                        key={link.name}
                        to={link.href}
                        className={`text-2xl font-black tracking-tight py-2 transition-colors ${
                          location.pathname === link.href ? "text-blue-600" : "text-slate-900"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                  <Button
                    className="h-14 bg-blue-600 hover:bg-slate-900 text-white font-bold text-lg rounded-2xl w-full"
                    onClick={() => {
                      navigate("/upload");
                      setIsOpen(false);
                    }}
                  >
                    Analyze My Resume
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}