import { Info } from "lucide-react";
import Image from "next/image";

export default function Cart({image,title,price,disCount}) {
    return (
        <div className="flex flex-col gap-3 max-w-[240px] rounded-[30px] pb-5">
            <Image src={image} alt="img" width={240} height={100} className="rounded-[10px]" />
            <p className="px-3">
                {title}
            </p>
            <div className="flex gap-3 px-3">
                <span className="font-bold">{ disCount }</span>
                {
                    price&&(
                        <p>{price}</p>
                    )
                }
                <Info className="text-[#BCBCBC]" />
            </div>
        </div>
    )
}
