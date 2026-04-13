import Image from "next/image";
import React from "react";

const Box = ({ image, text }) => {
  return (
    <div className="w-[250px] flex justify-center flex-col gap-2 items-center">
      <Image src={image} alt={text} width={250} height={60} />
      <span>{text}</span>
    </div>
  );
};

export default Box;
