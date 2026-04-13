import React from "react";
import Button from "./button";

function Contact() {
  return (
    <div className="flex flex-col gap-3 justify-start text-start text-white items-start max-w-[1246px] mx-auto w-full py-5 px-5 bg-[linear-gradient(135deg,#6D28D9,#9333EA,#A855F7,#3B82F6)]">
      <h1 className="font-bold text-2xl">Получить предложение</h1>
      <p className="font-sans mt-2">
        Мы отправим Вам на почту подробное письмо о наших возможностях <br /> и
        уникальных условиях СПЕЦИАЛЬНО для вашего бизнеса!
      </p>
      <div className="flex gap-3 flex-col py-3 md:flex-row w-full">
        <form className="flex flex-col gap-3">
          <input
            type="text"
            className="p-3 border-0 rounded-xl text-black placeholder:font-bold outline-1 outline-gray-600"
            placeholder="Имя"
          />
          <input
            type="text"
            className="p-3 border-0 rounded-xl text-black placeholder:font-bold outline-1 outline-gray-600"
            placeholder="Телефон"
          />
          <input
            type="text"
            className="p-3 border-0 rounded-xl text-black placeholder:font-bold  outline-1 outline-gray-600"
            placeholder="Email"
          />
          <input
            type="text"
            className="p-3 border-0 rounded-xl text-black placeholder:font-bold outline-1 outline-gray-600"
            placeholder="Город"
          />
          <div className="flex gap-3 w-full justify-normal px-2">
            <input
              type="checkbox"
              className="scale-150 accent-white cursor-pointer"
            />
            <label htmlFor="" className="font-bold mt-2">
              Я принимаю условия передачи информации
            </label>
          </div>
        </form>
        <div className="flex-1 flex gap-3 flex-col">
          <textarea
            placeholder="Напишите, что вас заинтересовало или свой вопрос. Мы сможем подготовиться к нашей беседе"
            className="resize-none w-full min-h-[230px] rounded-lg px-3 py-3 outline-1 text-black placeholder:font-bold outline-gray-600"
          ></textarea>
          <div className="w-full flex justify-end items-end">
            <Button text={"Отправить заявку"} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
