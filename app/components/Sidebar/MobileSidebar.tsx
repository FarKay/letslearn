"use client";

import { FiPower, FiX } from "react-icons/fi";
import { usePathname } from "next/navigation";
import { sidebarItems } from "./sideBarData";
import SidebarItem from "./SidebarItem";
import { FaPen } from "react-icons/fa";

interface MobileSidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity lg:hidden ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 left-0 h-screen w-72 bg-[#fafafa] z-50 transform transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white">
              <FaPen />
            </div>

            <h2 className="font-bold text-blue-500 text-xl">LetsLearn</h2>
          </div>

          <button onClick={onClose}>
            <FiX size={24} />
          </button>
        </div>

        <nav className="space-y-2">
          {sidebarItems.map((item) => (
            <div key={item.id} onClick={onClose}>
              <SidebarItem {...item} active={pathname === item.href} />
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 text-gray-500 p-6">
          <FiPower />
          Log Out
        </div>
      </aside>
    </>
  );
}
