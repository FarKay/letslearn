"use client";

import { CgMenuGridO } from "react-icons/cg";
import { FaPen, FaRegPlusSquare } from "react-icons/fa";
import {
  FiArrowRight,
  FiCalendar,
  FiHome,
  FiPower,
  FiSearch,
  FiUser,
} from "react-icons/fi";
import { LuMessageSquareText } from "react-icons/lu";

import { BsExclamationCircle } from "react-icons/bs";
import { PiPencilSimpleLineThin } from "react-icons/pi";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import Link from "next/link";
import { usePathname } from "next/navigation";

const courseProgress = [
  {
    title: "Physics - Chapter 5",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200",
    progress: 75,
    color: "#3B82F6",
  },
  {
    title: "Mathematics - Chapter 4",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200",
    progress: 100,
    color: "#22C55E",
  },
  {
    title: "Language - Unit 2",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200",
    progress: 20,
    color: "#E11D48",
  },
  {
    title: "Biology - Chapter 2",
    image: "https://images.unsplash.com/photo-1530210124550-912dc1381cb8?w=200",
    progress: 0,
    color: "#D1D5DB",
  },
];

const chartData = [
  { name: "Mathematics", value: 45, color: "#FFC107" },
  { name: "Physics", value: 62, color: "#4285F4" },
  { name: "Biology", value: 122, color: "#8B3DFF" },
  { name: "Language", value: 40, color: "#FF005C" },
];

const scores = [
  {
    score: "8.5",
    subject: "Physics - Chapter 5",
    color: "#D9EDFF",
    textColor: "#4285F4",
  },
  {
    score: "9.5",
    subject: "Mathematics - Unit 3",
    color: "#D9EDFF",
    textColor: "#4285F4",
  },
  {
    score: "2.0",
    subject: "Biology - Chapter 4",
    color: "#FFE0E7",
    textColor: "#E11D48",
  },
];

const reminders = [
  {
    reminder: "Physics Homework",
    color: "#FFE0E7",
    iconColor: "#E11D48",
    icon: <BsExclamationCircle />,
  },
  {
    reminder: "Teacher Amy's Message",
    color: "#D9EDFF",
    iconColor: "#4285F4",
    icon: <LuMessageSquareText />,
  },
  {
    reminder: "Teacher James Message",
    color: "#D9EDFF",
    iconColor: "#4285F4",
    icon: <LuMessageSquareText />,
  },
];

const sidebarItems = [
  {
    id: "dashboard",
    icon: <FiHome />,
    text: "My Dashboard",
    href: "/",
  },
  {
    id: "classes",
    icon: <CgMenuGridO />,
    text: "Classes",
    href: "/classes",
  },
  {
    id: "resources",
    icon: <FaRegPlusSquare />,
    text: "Resources",
    href: "/resources",
  },
  {
    id: "schedule",
    icon: <FiCalendar />,
    text: "Schedule",
    href: "/schedule",
  },
  {
    id: "messages",
    icon: <LuMessageSquareText />,
    text: "Messages",
    href: "/messages",
  },
  {
    id: "profile",
    icon: <FiUser />,
    text: "Profile",
    href: "/profile",
  },
  {
    id: "settings",
    icon: <PiPencilSimpleLineThin />,
    text: "Settings",
    href: "/settings",
  },
];

const formatTime = (minutes: number) => {
  if (minutes < 60) {
    return `${minutes} mins`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours} hour${hours > 1 ? "s" : ""}`;
  }

  return `${hours} hour${hours > 1 ? "s" : ""} ${remainingMinutes} min${
    remainingMinutes > 1 ? "s" : ""
  }`;
};

interface CircularProgressProps {
  value: number;
  color: string;
}

const CircularProgress = ({ value, color }: CircularProgressProps) => {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-[64px] h-[64px]">
      <svg width="64" height="64" className="-rotate-90">
        <circle
          cx="32"
          cy="32"
          r={radius}
          stroke="#E5E7EB"
          strokeWidth="5"
          fill="none"
        />

        <circle
          cx="32"
          cy="32"
          r={radius}
          stroke={color}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>

      <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
        {value}%
      </span>
    </div>
  );
};

export default function Dashboard() {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#dce8f7] flex items-center justify-center">
      <div className="w-full max-w-[1440px] h-full bg-white rounded-[28px] shadow-xl overflow-hidden flex text-black">
        {/* SIDEBAR */}
        <aside className="w-[250px] border-r border-gray-100 pl-8 py-8 bg-[#fafafa]">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white">
              <FaPen />
            </div>

            <h2 className="font-bold text-blue-500 text-xl">LetsLearn</h2>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item) => (
              <SidebarItem
                key={item.id}
                {...item}
                active={pathname === item.href}
              />
            ))}
          </nav>
        </aside>

        {/* CENTER */}
        <main className="flex-1 px-8 py-8">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">My Dashboard</h1>

            <div className="relative max-w-[400px] w-full bg-gray-100 rounded-xl border border-gray-100 outline-none">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                placeholder="What are you looking for?"
                className="w-full bg-gray-1 00  py-3 pl-12 pr-4 outline-none rounded-xl"
              />
            </div>
          </div>

          {/* BANNER */}
          <div className="mt-8 bg-[#D7ECFF] rounded-[28px] h-[170px] px-10 flex items-center justify-between overflow-hidden">
            <div>
              <h2 className="text-4xl font-bold text-blue-500">
                Good Morning Alice!
              </h2>

              <p className="mt-4 text-gray-700 italic max-w-md">
                "Education is the ability to listen to almost anything without
                losing your temper or your self-confidence."
              </p>
            </div>

            <img
              src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
              alt=""
              className="h-[170px] object-contain"
            />
          </div>

          <div className="grid grid-cols-2 gap-6 mt-8">
            {/* CLASSES */}
            <div>
              <h3 className="font-bold text-xl mb-4">Today Classes</h3>

              <div className="space-y-4">
                {courseProgress.map((item) => (
                  <div
                    key={item.title}
                    className="bg-[#fafafa] rounded-3xl p-4 flex items-center justify-between shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt=""
                        className="w-16 h-16 rounded-xl object-cover"
                      />

                      <h4 className="font-medium">{item.title}</h4>
                    </div>

                    <CircularProgress
                      value={item.progress}
                      color={item.color}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* CHART */}
            <div>
              <h3 className="font-bold text-xl mb-4">Time Spent</h3>

              <div className="bg-[#fafafa] rounded-3xl p-6 shadow-sm">
                <h4 className="text-center text-blue-500 font-semibold">
                  Good job, keep going!
                </h4>

                <div className="h-[250px]">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="value"
                        innerRadius={70}
                        outerRadius={100}
                        paddingAngle={2}
                      >
                        {chartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>

                      <text
                        x="50%"
                        y="46%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="20"
                        fontWeight="600"
                      >
                        4 hours
                      </text>

                      <text
                        x="50%"
                        y="58%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="18"
                      >
                        35 mins
                      </text>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-3">
                  {chartData.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 text-sm"
                    >
                      <div
                        className="w-4 h-4 rounded"
                        style={{
                          background: item.color,
                        }}
                      />

                      <span>
                        {item.name} - {formatTime(item.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* RIGHT PANEL */}
        <aside className="w-[320px] bg-[#fafafa] px-8 py-8">
          <div className="flex justify-end items-center gap-2 text-gray-500">
            Log Out
            <FiPower />
          </div>

          <div className="text-center mt-8">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt=""
              className="w-32 h-32 rounded-full mx-auto object-cover"
            />

            <h3 className="mt-4 text-2xl font-bold">Alice Potter</h3>

            <p className="text-gray-400">Student Grade 8</p>
          </div>

          {/* SCORES */}
          <div className="mt-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Latest Score</h3>

              <button className="flex items-center gap-1 text-gray-400 text-sm">
                View all <FiArrowRight />
              </button>
            </div>

            <div className="space-y-4">
              {scores.map((score) => (
                <div key={score.subject} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-bold"
                    style={{
                      backgroundColor: score.color,
                      color: score.textColor,
                    }}
                  >
                    {score.score}
                  </div>

                  <span>{score.subject}</span>
                </div>
              ))}
            </div>
          </div>

          {/* REMINDERS */}
          <div className="mt-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Reminder</h3>

              <button className="flex items-center gap-1 text-gray-400 text-sm">
                View all <FiArrowRight />
              </button>
            </div>

            <div className="space-y-4">
              {reminders.map((item) => (
                <div key={item.reminder} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: item.color,
                      color: item.iconColor,
                    }}
                  >
                    {item.icon}
                  </div>

                  <span>{item.reminder}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

interface SidebarItemProps {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  href: string;
}

function SidebarItem({ icon, text, href, active }: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={`w-full flex items-center justify-between pl-4 py-3 rounded-xl transition-all ${
        active ? "text-black" : "text-gray-500 hover:bg-gray-50"
      }`}
    >
      <div className="flex items-center gap-2.5">
        {icon}
        <span>{text}</span>
      </div>

      {active && <div className="w-0.5 h-5 bg-blue-500 rounded-full" />}
    </Link>
  );
}
