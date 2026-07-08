import Link from "next/link";
import { IconType } from "react-icons";

interface SidebarItemProps {
  icon: IconType;
  text: string;
  active?: boolean;
  href: string;
}

export default function SidebarItem({
  icon: Icon,
  text,
  href,
  active,
}: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={`w-auto min-w-fit lg:w-full flex items-center justify-between pl-4 py-3 rounded-xl transition-all ${
        active ? "text-black" : "text-gray-500 hover:bg-gray-50"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <Icon size={20} />
        <span>{text}</span>
      </div>

      {active && <div className="w-0.5 h-5 bg-blue-500 rounded-full" />}
    </Link>
  );
}
