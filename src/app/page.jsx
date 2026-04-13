import Banner from "@/components/banner";
import FirstNavbar from "@/components/firstNavbar";
import Header from "@/components/Header";
import Menu from "@/components/menu";
import Section from "@/components/section";
import Image from "next/image";
import React from "react";
import bannerMobile from "../images/bannerMobile.png";
import banner4 from "../images/banner4.png";
import Footer from "@/components/footer";
import Contact from "@/components/contact";

function page() {
  return (
    <div className="p-0 m-0 box-border overflow-x-hidden overflow-y-hidden">
      <FirstNavbar />
      <Header />
      <Menu />
      <Banner />
      <Section
        title={"Слаймы"}
        description={"Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику."}
        key={1}
        sectionId={1}
      />
      <Section
        title={"Наполнители для слаймов"}
        description={"Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику."}
        key={2}
        sectionId={2}
      />
      <div className="mx-auto max-w-[1246px] px-5 py-10">
        <Image src={bannerMobile} alt="banner" width={1246} height={200} />
      </div>
      <Section
        title={"Наборы для опытов"}
        description={"Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику."}
        key={3}
        sectionId={3}
      />
      <Section
        title={"Наборы с эпоксидной смолой"}
        description={"Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику."}
        key={4}
        sectionId={4}
      />
      <Contact />
      <div className="mx-auto max-w-[1246px] px-5 py-10">
        <Image src={banner4} alt="banner" width={1246} height={200} />
      </div>
      <Footer/>
    </div>
  );
}

export default page;
