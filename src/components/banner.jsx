import Image from "next/image";
import banner from "../images/banner.png";
import banner3 from "../images/banner3.png";
import banner3Mobile from "../images/banner3Mobile.png";
import bannerMobile from "../images/bannerMobile.png";
import box1 from "../images/box1.jpg";
import box2 from "../images/bc7510e2554c6956af11d9434b2a0195fad28ec6.jpg";
import box3 from "../images/ce124a3f20043a6663f8dcd17803a008174c7e48.jpg";
import Box from "./Box";

const Banner = () => {
  const datas = [
    {
      id: 1,
      image: box2,
      text: "Предложение для оптовиков, СП и дистрибьюторов",
    },
    {
      id: 2,
      image: box1,
      text: "Предложение для родительских комитетов",
    },
    {
      id: 3,
      image: box3,
      text: "Большая семья",
    },
    {
      id: 4,
      image: box1,
      text: "Предложение для родительских комитетов",
    },
  ];

  return (
    <>
      <main className="hidden md:block w-full max-w-[1246px] mx-auto px-5 py-10">
        <Image src={banner} alt="banner" width={1200} height={600} />
        <div className="flex justify-center gap-4 py-10">
          {datas.map((elem) => (
            <Box key={elem.id} image={elem.image} text={elem.text} />
          ))}
        </div>
        <Image src={banner3} alt="banner" width={1200} height={600} />
      </main>

      <main className="block md:hidden w-full max-w-[1246px] mx-auto px-5 py-10">
        <Image src={bannerMobile} alt="banner" width={1200} height={600} />
        <div className="flex justify-center gap-4 py-10">
          {datas.slice(0, 2).map((elem) => (
            <Box key={elem.id} image={elem.image} text={elem.text} />
          ))}
        </div>
        <Image src={banner3Mobile} alt="banner" width={1200} height={600} />
      </main>
    </>
  );
};

export default Banner;
