import { ChevronUp } from "lucide-react";

function Li(props) {
  return (
    <li className="flex gap-2 w-fit bg-[#F9F9F9] p-3 rounded-[50px] items-center cursor-pointer justify-center">
      {props.text}
      <ChevronUp />
    </li>
  );
}

export default Li;
