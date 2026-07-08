"use client";

import { useState } from "react";
import WelcomeBanner from "../Banner/WelcomeBanner";
import CourseList from "../Course/CourseList";
import Header from "../Header/Header";
import ProfileCard from "../Profile/ProfileCard";
import Sidebar from "../Sidebar/Sidebar";
import TimeSpent from "../TimeSpent/TimeSpent";
import MobileSidebar from "../Sidebar/MobileSidebar";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#dce8f7] lg:flex lg:items-center lg:justify-center p-4">
      <div className="w-full max-w-[1440px] h-full bg-white rounded-none md:rounded-[28px] shadow-xl overflow-hidden flex flex-col lg:flex-row text-black">
        <Sidebar />

        <main className="flex-1 p-5 md:p-8">
          <MobileSidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <WelcomeBanner />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
            <CourseList />

            <TimeSpent />
          </div>
        </main>

        <ProfileCard />
      </div>
    </div>
  );
}
