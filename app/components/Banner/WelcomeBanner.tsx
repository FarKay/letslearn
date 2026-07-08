import React from "react";

export default function WelcomeBanner() {
  return (
    <div className="mt-8 bg-[#D7ECFF] rounded-3xl px-6 py-8 flex flex-col-reverse md:flex-row gap-6 items-center justify-between overflow-hidden">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-blue-500">
          Good Morning Alice!
        </h2>

        <p className="mt-4 text-gray-700 italic max-w-md">
          "Education is the ability to listen to almost anything without losing
          your temper or your self-confidence."
        </p>
      </div>

      <img
        src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
        alt=""
        className="h-40 md:h-[170px] object-contain"
      />
    </div>
  );
}
