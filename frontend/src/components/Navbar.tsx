import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  // Use real react-router paths
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Upload", href: "/upload" },
    { name: "Features", href: "/features" },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/40 backdrop-blur-md border-b border-blue-200 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent hover:opacity-80 transition"
          >
            Smart Resume Analyzer
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="relative text-gray-700 hover:text-blue-600 transition font-medium after:content-[''] after:absolute after:w-0 after:h-[2px] after:left-0 after:-bottom-1 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </Link>
            ))}
            <Button
              onClick={() => navigate("/upload")}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu (Sheet) */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <button className="p-2 rounded-md hover:bg-blue-50 transition">
                  {isOpen ? (
                    <X className="w-6 h-6 text-gray-900" />
                  ) : (
                    <Menu className="w-6 h-6 text-gray-900" />
                  )}
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-64 bg-white/95 backdrop-blur-xl p-6"
              >
                {/* Mobile Header */}
                <div className="mb-6">
                  <p className="text-lg font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                    Smart Resume Analyzer
                  </p>
                </div>
                <Separator className="mb-6" />
                {/* Mobile Nav Links */}
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.href}
                      className="px-3 py-2 rounded-md text-gray-800 hover:bg-blue-50 transition font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                  <Separator className="my-4" />
                  <Button
                    className="bg-blue-600 hover:bg-blue-700 text-white w-full shadow-sm"
                    onClick={() => {
                      navigate("/upload");
                      setIsOpen(false);
                    }}
                  >
                    Get Started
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
