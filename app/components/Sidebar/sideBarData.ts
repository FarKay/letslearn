import { IconType } from "react-icons";
import { FiHome, FiCalendar, FiUser } from "react-icons/fi";
import { CgMenuGridO } from "react-icons/cg";
import { FaRegPlusSquare } from "react-icons/fa";
import { LuMessageSquareText } from "react-icons/lu";
import { PiPencilSimpleLineThin } from "react-icons/pi";

export interface SidebarItem {
  id: string;
  text: string;
  href: string;
  icon: IconType;
}

export const sidebarItems: SidebarItem[] = [
  {
    id: "dashboard",
    text: "My Dashboard",
    href: "/",
    icon: FiHome,
  },
  {
    id: "classes",
    text: "Classes",
    href: "/classes",
    icon: CgMenuGridO,
  },
  {
    id: "resources",
    text: "Resources",
    href: "/resources",
    icon: FaRegPlusSquare,
  },
  {
    id: "schedule",
    text: "Schedule",
    href: "/schedule",
    icon: FiCalendar,
  },
  {
    id: "messages",
    text: "Messages",
    href: "/messages",
    icon: LuMessageSquareText,
  },
  {
    id: "profile",
    text: "Profile",
    href: "/profile",
    icon: FiUser,
  },
  {
    id: "settings",
    text: "Settings",
    href: "/settings",
    icon: PiPencilSimpleLineThin,
  },
];
