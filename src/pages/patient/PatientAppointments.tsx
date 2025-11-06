import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, Plus, User } from "lucide-react";
import { toast } from "sonner";

const PatientAppointments = () => {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        symptoms: "",
        appointmentType: "online",
    });

    // Mock data
    const appointments = [
        { id: 1, date: "2025-11-10", time: "09:00", doctor: "BS. Nguyễn Văn A", status: "upcoming", type: "Khám tổng quát" },
        { id: 2, date: "2025-11-05", time: "14:00", doctor: "BS. Trần Thị B", status: "completed", type: "Tái khám" },
    ];

    const handleSubmit = () => {
        if (formData.fullName && formData.phone && formData.symptoms) {
            toast.success("Đăng ký thành công", {
                description: "Lịch khám của bạn đã được tạo. Chúng tôi sẽ liên hệ sớm nhất.",
            });
            setOpen(false);
            setFormData({ fullName: "", phone: "", symptoms: "", appointmentType: "online" });
        } else {
            toast.error("Lỗi", {
                description: "Vui lòng điền đầy đủ thông tin",
            });
        }
    };

    return (
        <div className="flex h-screen bg-background">
            <Sidebar role="patient" />

            <main className="flex-1 overflow-y-auto">
                <div className="p-8">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-foreground">Lịch khám của tôi</h1>
                            <p className="text-muted-foreground mt-1">Quản lý và theo dõi lịch khám bệnh</p>
                        </div>

                        <Dialog open={open} onOpenChange={setOpen}>
                            <DialogTrigger asChild>
                                <Button size="lg" className="gap-2">
                                    <Plus className="h-5 w-5" />
                                    Đăng ký khám
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[500px]">
                                <DialogHeader>
                                    <DialogTitle>Đăng ký khám bệnh</DialogTitle>
                                    <DialogDescription>
                                        Vui lòng điền đầy đủ thông tin để đăng ký lịch khám
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fullName">Họ và tên *</Label>
                                        <Input
                                            id="fullName"
                                            placeholder="Nguyễn Văn A"
                                            value={formData.fullName}
                                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Số điện thoại *</Label>
                                        <Input
                                            id="phone"
                                            placeholder="0912345678"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="symptoms">Triệu chứng/Lý do khám *</Label>
                                        <Textarea
                                            id="symptoms"
                                            placeholder="Mô tả triệu chứng hoặc lý do khám bệnh..."
                                            rows={4}
                                            value={formData.symptoms}
                                            onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Hình thức khám</Label>
                                        <div className="flex gap-4">
                                            <Button
                                                type="button"
                                                variant={formData.appointmentType === "online" ? "default" : "outline"}
                                                onClick={() => setFormData({ ...formData, appointmentType: "online" })}
                                            >
                                                Từ xa
                                            </Button>
                                            <Button
                                                type="button"
                                                variant={formData.appointmentType === "in-person" ? "default" : "outline"}
                                                onClick={() => setFormData({ ...formData, appointmentType: "in-person" })}
                                            >
                                                Trực tiếp
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-end gap-3">
                                    <Button variant="outline" onClick={() => setOpen(false)}>
                                        Hủy
                                    </Button>
                                    <Button onClick={handleSubmit}>
                                        Xác nhận đăng ký
                                    </Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="grid gap-4">
                        {appointments.map((appointment) => (
                            <Card key={appointment.id}>
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="text-lg flex items-center gap-2">
                                                <User className="h-5 w-5 text-primary" />
                                                {appointment.doctor}
                                            </CardTitle>
                                            <CardDescription className="mt-1">{appointment.type}</CardDescription>
                                        </div>
                                        <Badge variant={appointment.status === "upcoming" ? "default" : "secondary"}>
                                            {appointment.status === "upcoming" ? "Sắp tới" : "Đã hoàn thành"}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex gap-6 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4" />
                                            <span>{appointment.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4" />
                                            <span>{appointment.time}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PatientAppointments;