import { LuPlus } from "react-icons/lu";
import "swiper/css";
import "swiper/css/navigation";
import day1 from "../../assets/day/1.png";
import day2 from "../../assets/day/2.png";
import day3 from "../../assets/day/3.png";

function CreateStory({ image }) {
  return (
    <span className="w-28 h-44 bg-base-100 shadow-sm rounded-lg overflow-hidden flex flex-col cursor-pointer pb-3">
      <span
        className="h-4/5 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      ></span>

      <span className="relative -top-2 z-10 h-1/5 flex flex-col items-center justify-center">
        <span className="bg-blue-600 rounded-full p-1.5 border-4 border-white">
          <LuPlus className="text-white text-xl" />
        </span>
        <span className="text-xs font-extrabold text-gray-500">
          Create story
        </span>
      </span>
    </span>
  );
}

function StoryCard({ image, active = false }) {
  return (
    <span className="relative p-1.5 w-28 h-44 bg-base-100 rounded-lg shadow-md overflow-hidden cursor-pointer">
      <img
        src={image}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <span className="relative z-10 flex flex-col justify-between h-full p-1">
        <span
          className={`bg-white w-10 h-10 rounded-full border-4 ${
            active ? "border-blue-600" : "border-white"
          } overflow-hidden shadow-md`}
        >
          <img src={day1} alt="image" className="bg-cover w-full h-full" />
        </span>
        <span className="text-white text-sm font-medium">User 2</span>
      </span>
    </span>
  );
}

export default function Story() {
  return (
    <span className="relative w-full">
      <span className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar px-4 py-2">
        <CreateStory image={day1} />
        <StoryCard image={day1} active={true} />
        <StoryCard image={day2} />
        <StoryCard image={day3} />
      </span>
    </span>
  );
}
