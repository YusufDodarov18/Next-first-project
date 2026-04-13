import { Info, Phone } from "lucide-react";
import React from "react";
import LiFooter from "./liFooter";
import Button from "./button";
import Hr from "./hr";
import cosmodrom from "../images/cosmodrom.png";
import Image from "next/image";

function Footer() {
  return (
    <footer className="relative bottom-0 left-0 right-0 py-10 px-9 bg-[radial-gradient(circle_at_center,#8436E8,#5D26A9,#3D186D,#290C4F)] text-white">
      <ul className="max-w-[1246px] mx-auto w-full flex gap-4 justify-start md:justify-around items-center flex-col md:flex-row">
        <LiFooter
          icon={<Phone />}
          phone={"+7 (495) 320-93-80"}
          text={"Бесплатный звонок в РФ"}
        />
        <LiFooter
          icon={<Info />}
          phone={"Info@rocket.ru"}
          text={"Обратная связь"}
        />
        <LiFooter
          icon={<Phone />}
          phone={"+7 (495) 320-93-80"}
          text={"WhatsApp для обращений"}
        />
        <Button text={"Оставить заявку"} />
      </ul>
      <br />
      <Hr />
      <div className="flex justify-around gap-9 md:gap-3 max-w-[1246px] mx-auto my-14 items-start md:items-center flex-col md:flex-row">
        <ul className="flex flex-col gap-3">
          <li className="font-bold">Слайм оптом</li>
          <li className="font-bold">Наполнители для слаймов</li>
          <li className="font-bold">Аквамозайка</li>
          <li className="font-bold">Наборы для опытов</li>
          <li className="font-bold">Наборы с эпоксидной смолой </li>
        </ul>
        <ul className="flex flex-col gap-3">
          <li className="font-bold">Предложение для оптовиков</li>
          <li className="font-bold">Предложение для родительских комитетов</li>
          <li className="font-bold">Предложение для большой семьи</li>
        </ul>
        <ul className="flex flex-col gap-3">
          <li className="font-bold">Новости и события компании</li>
          <li className="font-bold">Доставка</li>
          <li className="font-bold">Оплата</li>
          <li className="font-bold">О компании</li>
        </ul>
        <ul className="flex flex-col gap-3">
          <li className="font-bold">Оптовые покупки</li>
          <li className="font-bold">Покупка в розницу</li>
          <li className="font-bold">Контакты</li>
        </ul>
      </div>
      <Hr />
      <div className="flex justify-around gap-9 md:gap-3 max-w-[1246px] mx-auto my-14 items-start md:items-center flex-col md:flex-row">
        <div className="flex flex-col gap-3 items-start justify-start">
          <Image src={cosmodrom} alt="image" className="w-[150px]" />
          <span>Товар для детей оптом</span>
        </div>
        <ul className="flex gap-4 md:gap-12 justify-center items-start sm:items-center flex-col sm:flex-row">
          <li>Доставка по всей России</li>
          <li>Самовывоз по Москве</li>
          <li><i class="fa-brands fa-telegram"></i></li>
          <li><i class="fa-brands fa-whatsapp"></i></li>
          <li><i class="fa-brands fa-youtube"></i></li>
        </ul>
      </div>
      <footer className="max-w-[1246px] w-full mx-auto flex gap-5 justify-start md:justify-center items-start md:items-center flex-wrap">
        <p className="text-[#A890FF]">© 2021 ООО «Ракета»</p>
        <p className="text-[#A890FF]">Для СМИ</p>
        <p className="text-[#A890FF]">Политика конфиденциальности</p>
        <p className="text-[#A890FF]">Карта сайта</p>
      </footer>
    </footer>
  );
}

export default Footer;
