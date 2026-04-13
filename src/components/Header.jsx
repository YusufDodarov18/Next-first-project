import Image from "next/image";
import cosmodrom from "../images/cosmodrom.png";
import { Logs, Menu, Phone, ShoppingCart } from "lucide-react";

function Header() {
  return (
    <header className="bg-[#8436E8] text-white font-sans flex justify-center items-center px-5 py-12">
      <main className="w-full max-w-[1246px] flex justify-around gap-3 items-center">
        <div className="flex md:hidden">
          <Menu />
        </div>
        <div className="flex flex-col gap-0 justify-start">
          <Image src={cosmodrom} alt={cosmodrom} width={160} height={160} />
          <span className="indent-[5px] hidden md:block">
            Товары для детей оптом
          </span>
        </div>
        <ul className="hidden md:flex gap-7 justify-center">
          <li>Доставка по всей России</li>
          <li>Самовывоз по Москве</li>
        </ul>
        <button className="bg-[#FFCA10] hidden md:hidden sm:flex text-black  gap-3 p-2 rounded-[50px] shadow-md">
          <Logs />
          Каталог
        </button>
        <span className="flex md:hidden gap-3 items-center justify-center">
          <Phone />
          <span className="hidden sm:block">+7 (495) 320-93-80</span>
        </span>
        <button className="bg-gradient-to-tr from-[#FD17A1] to-[#A11FCE] flex gap-3 items-center justify-center p-3 rounded-[50px]">
          <ShoppingCart />
          <button className="bg-[#FFCA10] hidden md:block text-black w-fit p-3 rounded-3xl">
            1299 штук
          </button>
          <span className="hidden md:block">На сумму 100 369 ₽</span>
        </button>
      </main>
    </header>
  );
}

export default Header;
