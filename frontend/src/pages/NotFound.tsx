import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-blue-50 px-4">
      <Card className="max-w-md w-full shadow-lg border border-blue-200">
        <CardHeader className="flex flex-col items-center gap-2">
          <AlertCircle className="w-12 h-12 text-blue-600" />
          <CardTitle className="text-2xl text-blue-700 font-bold">404 - Page Not Found</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <CardDescription className="text-gray-600 mb-4">
            Oops! The page you are looking for does not exist or has been moved.
          </CardDescription>
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white w-full"
            onClick={() => navigate("/")}
          >
            Go Back Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
