import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Stethoscope, User, Shield } from "lucide-react";
import { toast, Toaster } from "sonner"; 

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (role: "patient" | "doctor" | "admin") => {
    if (email && password) {
      toast.success(`Chào mừng ${role === "patient" ? "bệnh nhân" : role === "doctor" ? "bác sĩ" : "quản trị viên"}!`);

      switch (role) {
        case "patient":
          navigate("/patient/appointments");
          break;
        case "doctor":
          navigate("/doctor/queue");
          break;
        case "admin":
          navigate("/admin/patients");
          break;
      }
    } else {
      toast.error("Vui lòng nhập email và mật khẩu");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Toaster /> 
      <Card className="w-full max-w-md shadow-xl">
        {/* <Card className="w-full max-w-md shadow-2xl border border-primary/10 backdrop-blur-sm bg-white/80"> */}
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Stethoscope className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Hệ thống Quản lý Khám bệnh</CardTitle>
          <CardDescription>Đăng nhập vào hệ thống</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="patient" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="patient" className="text-xs sm:text-sm">
                <User className="h-4 w-4 mr-1" />
                Bệnh nhân
              </TabsTrigger>
              <TabsTrigger value="doctor" className="text-xs sm:text-sm">
                <Stethoscope className="h-4 w-4 mr-1" />
                Bác sĩ
              </TabsTrigger>
              <TabsTrigger value="admin" className="text-xs sm:text-sm">
                <Shield className="h-4 w-4 mr-1" />
                Admin
              </TabsTrigger>
            </TabsList>

            {["patient", "doctor", "admin"].map((role) => (
              <TabsContent key={role} value={role} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor={`${role}-email`}>Email</Label>
                  <Input
                    id={`${role}-email`}
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${role}-password`}>Mật khẩu</Label>
                  <Input
                    id={`${role}-password`}
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => handleLogin(role as "patient" | "doctor" | "admin")}
                >
                  Đăng nhập
                </Button>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
