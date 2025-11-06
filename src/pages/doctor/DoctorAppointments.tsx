import Sidebar from "@/components/layout/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar, Clock, User } from "lucide-react";

const DoctorAppointments = () => {
  // Mock data
  const appointments = [
    { id: 1, patientName: "Nguyễn Văn A", date: "2025-11-10", time: "09:00", type: "Khám tổng quát", status: "confirmed" },
    { id: 2, patientName: "Trần Thị B", date: "2025-11-10", time: "10:00", type: "Tái khám", status: "confirmed" },
    { id: 3, patientName: "Lê Văn C", date: "2025-11-11", time: "14:00", type: "Khám từ xa", status: "pending" },
    { id: 4, patientName: "Phạm Thị D", date: "2025-11-12", time: "09:30", type: "Khám chuyên khoa", status: "confirmed" },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role="doctor" />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">Lịch hẹn</h1>
            <p className="text-muted-foreground mt-1">Danh sách các lịch hẹn đã được đặt trước</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Lịch hẹn sắp tới
              </CardTitle>
              <CardDescription>Tổng số: {appointments.length} lịch hẹn</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bệnh nhân</TableHead>
                    <TableHead>Ngày khám</TableHead>
                    <TableHead>Giờ khám</TableHead>
                    <TableHead>Loại khám</TableHead>
                    <TableHead>Trạng thái</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((appointment) => (
                    <TableRow key={appointment.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        {appointment.patientName}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          {appointment.date}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {appointment.time}
                        </div>
                      </TableCell>
                      <TableCell>{appointment.type}</TableCell>
                      <TableCell>
                        <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
                          {appointment.status === "confirmed" ? "Đã xác nhận" : "Chờ xác nhận"}
                        </Badge>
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

export default DoctorAppointments;