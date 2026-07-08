"use client";

import { FaPen } from "react-icons/fa";
import SidebarItem from "./SidebarItem";
import { sidebarItems } from "./sideBarData";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:block lg:w-[250px] border-b lg:border-r lg:border-gray-100 pl-8 py-8 bg-[#fafafa]">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white">
          <FaPen />
        </div>

        <h2 className="font-bold text-blue-500 text-xl">LetsLearn</h2>
      </div>

      <nav className="flex flex-wrap lg:flex-col gap-2">
        {sidebarItems.map((item) => (
          <SidebarItem
            key={item.id}
            {...item}
            active={pathname === item.href}
          />
        ))}
      </nav>
    </aside>
  );
}
