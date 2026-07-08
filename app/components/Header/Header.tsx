import { FiMenu, FiSearch } from "react-icons/fi";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="lg:hidden">
          <FiMenu size={28} />
        </button>

        <h1 className="text-xl md:text-3xl font-bold">My Dashboard</h1>
      </div>

      <div className="relative w-full md:max-w-[400px] bg-gray-100 rounded-xl border border-gray-100 outline-none">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          placeholder="What are you looking for?"
          className="w-full bg-gray-100 text-sm md:text-base py-3 pl-12 pr-4 outline-none rounded-xl"
        />
      </div>
    </div>
  );
}
