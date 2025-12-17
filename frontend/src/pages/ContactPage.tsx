import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-blue-50 px-4 py-20 flex flex-col items-center">
      {/* Header */}
      <div className="text-center max-w-3xl mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">Contact Us</h1>
        <p className="text-gray-700 text-lg md:text-xl">
          Have questions, need support, or just want to say hi? Reach out to us and we’ll get back to you as soon as possible.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl w-full mb-16">
        <Card className="flex flex-col items-center text-center p-6 border border-blue-200 hover:shadow-lg transition">
          <Mail className="w-6 h-6 text-blue-600 mb-2" />
          <CardTitle className="text-lg font-semibold text-blue-700">Email</CardTitle>
          <CardDescription className="text-gray-600">support@smartresume.com</CardDescription>
        </Card>
        <Card className="flex flex-col items-center text-center p-6 border border-blue-200 hover:shadow-lg transition">
          <Phone className="w-6 h-6 text-blue-600 mb-2" />
          <CardTitle className="text-lg font-semibold text-blue-700">Phone</CardTitle>
          <CardDescription className="text-gray-600">+91 123-456-7890</CardDescription>
        </Card>
        <Card className="flex flex-col items-center text-center p-6 border border-blue-200 hover:shadow-lg transition">
          <MapPin className="w-6 h-6 text-blue-600 mb-2" />
          <CardTitle className="text-lg font-semibold text-blue-700">Address</CardTitle>
          <CardDescription className="text-gray-600">123 Resume Street, Tech City, India</CardDescription>
        </Card>
      </div>

      {/* Contact Form */}
      <Card className="w-full max-w-3xl shadow-lg border border-blue-200">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-blue-700 font-bold">Send Us a Message</CardTitle>
          <CardDescription className="text-gray-600 mt-1">
            Fill out the form below and our team will get back to you shortly.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 flex flex-col gap-4">
          <Input type="text" placeholder="Your Name" />
          <Input type="email" placeholder="Your Email" />
          <Textarea placeholder="Your Message" className="min-h-[120px]" />
          <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full mt-2">
            Send Message
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
