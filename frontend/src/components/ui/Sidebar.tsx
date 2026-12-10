import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  LayoutDashboard,
  Briefcase,
  User,
  LogOut,
  Layers,
  FileCheck,
  MessageSquare,
  Users,
  PieChart,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

interface SidebarProps {
  className?: string;
  onMobileClose?: () => void;
}

export const Sidebar = ({ className, onMobileClose }: SidebarProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const links =
    user?.role === "recruiter"
      ? [
          { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
          { to: "/my-jobs", icon: Briefcase, label: "My Jobs" },
          { to: "/shortlisted", icon: Users, label: "Shortlisted" },
          { to: "/post-job", icon: Layers, label: "Post Job" },
          { to: "/messages", icon: MessageSquare, label: "Messages" },
          { to: "/stats", icon: PieChart, label: "Statistics" },
        ]
      : [
          { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
          { to: "/jobs", icon: Briefcase, label: "Find Jobs" },
          { to: "/applications", icon: FileCheck, label: "Applications" },
          { to: "/messages", icon: MessageSquare, label: "Messages" },
          { to: "/stats", icon: PieChart, label: "Statistics" },
          { to: "/profile", icon: User, label: "My Profile" },
        ];

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={cn(
        "fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-line bg-paper/95 backdrop-blur-xl",
        className
      )}
    >
      {/* Logo */}
      <div className="p-6 border-b border-line flex justify-between items-center">
        <Logo boxClassName="w-8 h-8" />
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onMobileClose}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                isActive
                  ? "border border-line bg-surface text-brand-600 shadow-sm"
                  : "text-ink-soft hover:bg-surface-2 hover:text-ink"
              )
            }
          >
            {({ isActive }) => (
              <>
                <link.icon
                  className={cn(
                    "w-5 h-5 transition-colors",
                    isActive
                      ? "text-brand-500"
                      : "text-muted group-hover:text-ink-soft"
                  )}
                />
                {link.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-line">
        <div className="flex items-center gap-3 px-3 py-3 mb-3 rounded-xl border border-line bg-surface shadow-sm">
          <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs">
            {user?.name?.[0] || "U"}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-ink">
              {user?.name}
            </p>
            <p className="truncate text-xs capitalize text-muted">
              {user?.role}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleLogout}
            className="flex flex-1 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-danger-500 transition-colors hover:bg-danger-50"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
          <ThemeToggle />
        </div>
      </div>
    </motion.aside>
  );
};
