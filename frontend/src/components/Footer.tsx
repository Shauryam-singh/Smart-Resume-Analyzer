import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="w-full bg-white/30 backdrop-blur-md border-t border-blue-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Branding */}
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
            Smart Resume Analyzer
          </h2>
          <p className="mt-3 text-gray-600">
            AI-powered resume insights to help you stand out and land your dream job.
          </p>
          <div className="flex mt-4 space-x-3">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 transition"
            >
              <Github className="w-5 h-5 text-blue-600" />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 transition"
            >
              <Linkedin className="w-5 h-5 text-blue-600" />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-blue-50 hover:bg-blue-100 transition"
            >
              <Twitter className="w-5 h-5 text-blue-600" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link to="/" className="hover:text-blue-600 transition">Home</Link>
            </li>
            <li>
              <Link to="/upload" className="hover:text-blue-600 transition">Upload</Link>
            </li>
            <li>
              <Link to="/features" className="hover:text-blue-600 transition">Features</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-blue-600 transition">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-600" /> support@smartresume.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-600" /> +91 123 456 7890
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Subscribe</h3>
          <p className="text-gray-600 mb-3">Get updates and tips straight to your inbox.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Subscribe</Button>
          </div>
        </div>
      </div>

      <Separator className="my-6" />

      {/* Bottom bar */}
      <div className="py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Smart Resume Analyzer. All rights reserved.
      </div>
    </footer>
  );
}
