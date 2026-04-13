import React from "react";

const LiFooter = ({ icon, phone, text }) => {
  return (
    <li className="flex justify-center flex-col gap-2">
      <div className="flex gap-2">
        {icon}
        <span className="font-bold">{phone}</span>
      </div>
      <span className="text-[#A890FF] font-bold">{text}</span>
    </li>
  );
};

export default LiFooter;
