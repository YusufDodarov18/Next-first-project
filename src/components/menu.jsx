import React from "react";
import Li from "./li";

function Menu() {
  return (
    <ul className="hidden md:flex max-w-[1246px] w-full mx-auto px-5 py-10 gap-3">
      <Li text={"Слаймы оптом"} />
      <Li text={"Наполнители для слаймов"} />
      <Li text={"Аквамозаика"} />
      <Li text={"Наборы для опытов"} />
      <Li text={"Наборы с эпоксидной смолой"} />
      <button className="p-3 rounded-[50px] text-white bg-gradient-to-tr from-[#FD17A1] to-[#A11FCE]">
        В розницу
      </button>
    </ul>
  );
}

export default Menu;
