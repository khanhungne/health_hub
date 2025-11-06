import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, Plus, UserPlus } from "lucide-react";
import { toast } from "sonner";

const AdminDoctors = () => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    specialty: "",
  });

  // Mock data
  const doctors = [
    { id: 1, name: "BS. Nguyễn Văn A", email: "bsnvana@hospital.com", specialty: "Nội khoa", status: "active", patients: 45 },
    { id: 2, name: "BS. Trần Thị B", email: "bsttb@hospital.com", specialty: "Nhi khoa", status: "active", patients: 32 },
    { id: 3, name: "BS. Lê Văn C", email: "bslvc@hospital.com", specialty: "Tim mạch", status: "active", patients: 28 },
  ];

  const handleCreateDoctor = () => {
    if (formData.email && formData.password && formData.fullName && formData.specialty) {
      toast("Tạo tài khoản thành công",
        {description: `Đã tạo tài khoản cho ${formData.fullName}`},
      );
      setOpen(false);
      setFormData({ email: "", password: "", fullName: "", specialty: "" });
    } else {
      toast( "Lỗi",
        {description: "Vui lòng điền đầy đủ thông tin"},
      );
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="admin" />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Quản lý Bác sĩ</h1>
              <p className="text-muted-foreground mt-1">Quản lý tài khoản và thông tin bác sĩ</p>
            </div>
            
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="gap-2">
                  <UserPlus className="h-5 w-5" />
                  Tạo tài khoản BS
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[450px]">
                <DialogHeader>
                  <DialogTitle>Tạo tài khoản Bác sĩ mới</DialogTitle>
                  <DialogDescription>
                    Nhập thông tin để tạo tài khoản cho bác sĩ
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Họ và tên *</Label>
                    <Input
                      id="fullName"
                      placeholder="BS. Nguyễn Văn A"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="doctor@hospital.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Mật khẩu *</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialty">Chuyên khoa *</Label>
                    <Input
                      id="specialty"
                      placeholder="Nội khoa, Nhi khoa, Tim mạch..."
                      value={formData.specialty}
                      onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Hủy
                  </Button>
                  <Button onClick={handleCreateDoctor}>
                    Tạo tài khoản
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-primary" />
                Danh sách Bác sĩ
              </CardTitle>
              <CardDescription>Tổng số: {doctors.length} bác sĩ</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Họ tên</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Chuyên khoa</TableHead>
                    <TableHead>Bệnh nhân</TableHead>
                    <TableHead>Trạng thái</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {doctors.map((doctor) => (
                    <TableRow key={doctor.id}>
                      <TableCell className="font-medium">#{doctor.id}</TableCell>
                      <TableCell className="font-medium">{doctor.name}</TableCell>
                      <TableCell>{doctor.email}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{doctor.specialty}</Badge>
                      </TableCell>
                      <TableCell>{doctor.patients}</TableCell>
                      <TableCell>
                        <Badge variant="default">Hoạt động</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AdminDoctors;
