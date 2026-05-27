import {
  LayoutDashboard,
  CalendarCheck,
  History,
  Heart,
  MessageSquare,
  Bell,
  User,
  Boxes,
  PlusCircle,
  Inbox,
  Wallet,
  Settings,
} from "lucide-react";
import type { SidebarItem } from "@/components/dashboard/DashboardShell";

const icon = "h-4 w-4";

export const userSidebar: SidebarItem[] = [
  { to: "/dashboard", label: "Overview", icon: <LayoutDashboard className={icon} /> },
  { to: "/dashboard/bookings", label: "My Bookings", icon: <CalendarCheck className={icon} /> },
  { to: "/dashboard/history", label: "Rental History", icon: <History className={icon} /> },
  { to: "/dashboard/saved", label: "Saved Items", icon: <Heart className={icon} /> },
  { to: "/dashboard/messages", label: "Messages", icon: <MessageSquare className={icon} /> },
  { to: "/dashboard/notifications", label: "Notifications", icon: <Bell className={icon} /> },
  { to: "/dashboard/profile", label: "Profile Settings", icon: <User className={icon} /> },
];

export const ownerSidebar: SidebarItem[] = [
  { to: "/owner", label: "Overview", icon: <LayoutDashboard className={icon} /> },
  { to: "/owner/listings", label: "My Listings", icon: <Boxes className={icon} /> },
  { to: "/owner/new", label: "Add New Item", icon: <PlusCircle className={icon} /> },
  { to: "/owner/bookings", label: "Bookings Received", icon: <Inbox className={icon} /> },
  { to: "/owner/earnings", label: "Earnings", icon: <Wallet className={icon} /> },
  { to: "/owner/messages", label: "Messages", icon: <MessageSquare className={icon} /> },
  { to: "/owner/settings", label: "Profile Settings", icon: <Settings className={icon} /> },
];
