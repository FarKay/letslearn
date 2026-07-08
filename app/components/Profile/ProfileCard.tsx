import React from "react";
import { BsExclamationCircle } from "react-icons/bs";
import { FiArrowRight, FiPower } from "react-icons/fi";
import { LuMessageSquareText } from "react-icons/lu";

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

export default function ProfileCard() {
  return (
    <aside className="w-full lg:w-[320px] bg-[#fafafa] p-6 md:p-8">
      <div className="hidden lg:flex justify-end items-center gap-2 text-gray-500">
        Log Out
        <FiPower />
      </div>

      <div className="text-center mt-8">
        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt=""
          className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto object-cover"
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
            <div
              key={score.subject}
              className="flex items-center gap-4 flex-wrap"
            >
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
            <div
              key={item.reminder}
              className="flex items-center gap-4 flex-wrap"
            >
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
  );
}
