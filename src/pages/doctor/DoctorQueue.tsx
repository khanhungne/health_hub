import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Clock, User, FileText, Monitor, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";


const DoctorQueue = () => {
//   const { toast } = useToast();
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [diagnosis, setDiagnosis] = useState("");
  const [prescription, setPrescription] = useState("");
  const [showPublicDisplay, setShowPublicDisplay] = useState(false);

  // Mock data
  const queuePatients = [
    { id: 1, name: "Nguyễn Văn A", age: 35, phone: "0912345678", symptoms: "Đau đầu, sốt nhẹ", queueNumber: 1, status: "waiting" },
    { id: 2, name: "Trần Thị B", age: 42, phone: "0987654321", symptoms: "Ho, khó thở", queueNumber: 2, status: "waiting" },
    { id: 3, name: "Lê Văn C", age: 28, phone: "0901234567", symptoms: "Đau bụng", queueNumber: 3, status: "waiting" },
  ];

  const handleComplete = () => {
    // if (diagnosis && prescription) {
    //   toast({
    //     title: "Hoàn thành khám",
    //     description: "Đã lưu kết quả khám bệnh thành công",
    //   });
    //   setSelectedPatient(null);
    //   setDiagnosis("");
    //   setPrescription("");
    // } else {
    //   toast({
    //     title: "Lỗi",
    //     description: "Vui lòng nhập chẩn đoán và đơn thuốc",
    //     variant: "destructive",
    //   });
    // }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="doctor" />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Danh sách chờ</h1>
              <p className="text-muted-foreground mt-1">Quản lý bệnh nhân đang chờ khám</p>
            </div>
            
            <Button variant="outline" onClick={() => setShowPublicDisplay(true)} className="gap-2">
              <Monitor className="h-4 w-4" />
              Màn hình chờ
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Hàng đợi hiện tại
              </CardTitle>
              <CardDescription>Tổng số: {queuePatients.length} bệnh nhân</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-20">STT</TableHead>
                    <TableHead>Họ tên</TableHead>
                    <TableHead>Tuổi</TableHead>
                    <TableHead>SĐT</TableHead>
                    <TableHead>Triệu chứng</TableHead>
                    <TableHead className="w-32">Trạng thái</TableHead>
                    <TableHead className="w-32">Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {queuePatients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell className="font-bold text-primary">{patient.queueNumber}</TableCell>
                      <TableCell className="font-medium">{patient.name}</TableCell>
                      <TableCell>{patient.age}</TableCell>
                      <TableCell>{patient.phone}</TableCell>
                      <TableCell className="max-w-xs truncate">{patient.symptoms}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">Đang chờ</Badge>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" onClick={() => setSelectedPatient(patient)}>
                          Khám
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
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Thông tin bệnh nhân
            </DialogTitle>
            <DialogDescription>
              Nhập chẩn đoán và đơn thuốc cho bệnh nhân
            </DialogDescription>
          </DialogHeader>
          
          {selectedPatient && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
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
                  <p className="text-sm text-muted-foreground">STT</p>
                  <p className="font-medium">#{selectedPatient.queueNumber}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Triệu chứng</p>
                  <p className="font-medium">{selectedPatient.symptoms}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="diagnosis">Chẩn đoán *</Label>
                <Textarea
                  id="diagnosis"
                  placeholder="Nhập kết quả chẩn đoán..."
                  rows={3}
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prescription">Đơn thuốc *</Label>
                <Textarea
                  id="prescription"
                  placeholder="Nhập đơn thuốc và hướng dẫn sử dụng..."
                  rows={4}
                  value={prescription}
                  onChange={(e) => setPrescription(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button variant="outline" onClick={() => setSelectedPatient(null)}>
                  Bỏ qua
                </Button>
                <Button onClick={handleComplete} className="gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Hoàn thành
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Public Display Dialog */}
      <Dialog open={showPublicDisplay} onOpenChange={setShowPublicDisplay}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Màn hình hiển thị hàng đợi</DialogTitle>
            <DialogDescription>Hiển thị công khai cho bệnh nhân</DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <h3 className="text-2xl font-bold text-center mb-6 text-primary">
              Danh sách bệnh nhân đang chờ
            </h3>
            <div className="space-y-2">
              {queuePatients.map((patient) => (
                <div key={patient.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xl font-bold text-primary">{patient.queueNumber}</span>
                    </div>
                    <span className="font-medium text-lg">{patient.name}</span>
                  </div>
                  <Badge variant="secondary">Đang chờ</Badge>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DoctorQueue;