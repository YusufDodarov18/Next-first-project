import { datas } from "@/config/data";
import Cart from "./cart";

const Section = ({ title, description, sectionId }) => {
  return (
    <div className="flex mx-auto px-8 py-4 justify-center items-center flex-col w-full gap-3 max-w-[1246px]">
      <div className="flex justify-between gap-2 flex-col md:flex-row">
        <div className="flex gap-2 flex-col">
          <h1 className="font-bold text-2xl ">{title}</h1>
          <p className="text-wrap">{description}</p>
        </div>
        <u className="text-[#E026EE]">Показать все товары</u>
      </div>

      <div className="flex py-10 gap-4 justify-around items-center flex-col md:flex-row">
        {sectionId === 1
          ? datas
              .slice(0, 4)
              .map((item) => (
                <Cart
                  image={item.image}
                  disCount={item.disCount}
                  key={item.id}
                  price={item.price}
                  title={item.title}
                />
              ))
          : sectionId === 2
            ? datas
                .slice(4, 8)
                .map((item) => (
                  <Cart
                    image={item.image}
                    disCount={item.disCount}
                    key={item.id}
                    price={item.price}
                    title={item.title}
                  />
                ))
            : sectionId === 3
              ? datas
                  .slice(8, 12)
                  .map((item) => (
                    <Cart
                      image={item.image}
                      disCount={item.disCount}
                      key={item.id}
                      price={item.price}
                      title={item.title}
                    />
                  ))
              : sectionId === 4
                ? datas
                    .slice(12, 16)
                    .map((item) => (
                      <Cart
                        image={item.image}
                        disCount={item.disCount}
                        key={item.id}
                        price={item.price}
                        title={item.title}
                      />
                    ))
                : null}
      </div>
    </div>
  );
};

export default Section;
