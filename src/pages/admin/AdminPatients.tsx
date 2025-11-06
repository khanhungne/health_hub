import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Users, Search, Eye } from "lucide-react";

const AdminPatients = () => {
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const patients = [
    { 
      id: 1, 
      name: "Nguyễn Văn A", 
      age: 35, 
      phone: "0912345678", 
      email: "nguyenvana@email.com",
      address: "123 Đường ABC, Q1, TP.HCM",
      history: [
        { date: "2025-11-01", diagnosis: "Cảm cúm", doctor: "BS. Trần B" },
        { date: "2025-10-15", diagnosis: "Kiểm tra sức khỏe", doctor: "BS. Lê C" }
      ]
    },
    { 
      id: 2, 
      name: "Trần Thị B", 
      age: 42, 
      phone: "0987654321", 
      email: "tranthib@email.com",
      address: "456 Đường XYZ, Q2, TP.HCM",
      history: [
        { date: "2025-10-20", diagnosis: "Đau đầu mãn tính", doctor: "BS. Phạm D" }
      ]
    },
    { 
      id: 3, 
      name: "Lê Văn C", 
      age: 28, 
      phone: "0901234567", 
      email: "levanc@email.com",
      address: "789 Đường DEF, Q3, TP.HCM",
      history: []
    },
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.phone.includes(searchQuery) ||
    patient.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="admin" />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">Quản lý Bệnh nhân</h1>
            <p className="text-muted-foreground mt-1">Quản lý thông tin và lịch sử khám bệnh</p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Danh sách Bệnh nhân
                  </CardTitle>
                  <CardDescription>Tổng số: {patients.length} bệnh nhân</CardDescription>
                </div>
                <div className="relative w-72">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm theo tên, SĐT, email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Họ tên</TableHead>
                    <TableHead>Tuổi</TableHead>
                    <TableHead>Số điện thoại</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead className="w-32">Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPatients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell className="font-medium">#{patient.id}</TableCell>
                      <TableCell className="font-medium">{patient.name}</TableCell>
                      <TableCell>{patient.age}</TableCell>
                      <TableCell>{patient.phone}</TableCell>
                      <TableCell>{patient.email}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline" onClick={() => setSelectedPatient(patient)} className="gap-2">
                          <Eye className="h-4 w-4" />
                          Xem
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Patient Detail Dialog */}
      <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Thông tin chi tiết Bệnh nhân</DialogTitle>
            <DialogDescription>
              Thông tin cá nhân và lịch sử khám bệnh
            </DialogDescription>
          </DialogHeader>
          
          {selectedPatient && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Họ tên</p>
                  <p className="font-medium">{selectedPatient.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tuổi</p>
                  <p className="font-medium">{selectedPatient.age}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Số điện thoại</p>
                  <p className="font-medium">{selectedPatient.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedPatient.email}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Địa chỉ</p>
                  <p className="font-medium">{selectedPatient.address}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold mb-4">Lịch sử khám bệnh</h4>
                {selectedPatient.history.length > 0 ? (
                  <div className="space-y-3">
                    {selectedPatient.history.map((record: any, index: number) => (
                      <div key={index} className="p-3 bg-muted/50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{record.diagnosis}</p>
                            <p className="text-sm text-muted-foreground">Bác sĩ: {record.doctor}</p>
                          </div>
                          <p className="text-sm text-muted-foreground">{record.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground italic">Chưa có lịch sử khám bệnh</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminPatients;
