import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Stethoscope, Calendar, Users, Clock, LogOut, UserCircle, Activity } from "lucide-react";

interface SidebarProps {
  role: "patient" | "doctor" | "admin";
}

const Sidebar = ({ role }: SidebarProps) => {
  const location = useLocation();

  const patientLinks = [
    { href: "/patient/appointments", label: "Lịch khám", icon: Calendar },
    { href: "/patient/profile", label: "Thông tin cá nhân", icon: UserCircle },
  ];

  const doctorLinks = [
    { href: "/doctor/queue", label: "Danh sách chờ", icon: Clock },
    { href: "/doctor/appointments", label: "Lịch hẹn", icon: Calendar },
  ];

  const adminLinks = [
    { href: "/admin/patients", label: "Quản lý Bệnh nhân", icon: Users },
    { href: "/admin/doctors", label: "Quản lý Bác sĩ", icon: Stethoscope },
  ];

  const links = role === "patient" ? patientLinks : role === "doctor" ? doctorLinks : adminLinks;

  return (
    <aside className="w-64 bg-card border-r border-sidebar-border flex flex-col h-screen">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Activity className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="font-bold text-lg">MediCare</h1>
            <p className="text-xs text-muted-foreground capitalize">{role}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.href;
          return (
            <Link key={link.href} to={link.href}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  isActive && "bg-primary text-primary-foreground"
                )}
              >
                <Icon className="mr-2 h-4 w-4" />
                {link.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <Link to="/">
          <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
            <LogOut className="mr-2 h-4 w-4" />
            Đăng xuất
          </Button>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;