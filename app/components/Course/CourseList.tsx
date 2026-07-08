import React from "react";
import CircularProgress from "./CircularProgress";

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

export default function CourseList() {
  return (
    <div>
      <h3 className="font-bold text-xl mb-4">Today Classes</h3>

      <div className="space-y-4">
        {courseProgress.map((item) => (
          <div
            key={item.title}
            className="bg-[#fafafa] rounded-3xl p-4 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between shadow-sm"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt=""
                className="w-16 h-16 rounded-xl object-cover"
              />

              <h4 className="font-medium">{item.title}</h4>
            </div>

            <CircularProgress value={item.progress} color={item.color} />
          </div>
        ))}
      </div>
    </div>
  );
}
