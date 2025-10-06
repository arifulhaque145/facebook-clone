import friends from "../assets/icons/friends.png";
import time from "../assets/icons/time.png";

function LogoItem({ name, img, rounded = false }) {
  return (
    <div
      className={`flex items-center gap-3 hover:bg-gray-300 cursor-pointer p-1`}
    >
      <span className={`relative inline-block ${rounded && "rounded-full"}`}>
        <img
          className={`w-12 h-12} ${rounded && "rounded-full"} border-white"
          }`}
          src={img}
          alt="Profile"
        />
      </span>
      <p className="text-sm font-semibold">{name}</p>
    </div>
  );
}

export default function LeftBar() {
  return (
    <div className="mt-6">
      <LogoItem
        name={"Alice Johnson"}
        img={"https://randomuser.me/api/portraits/women/1.jpg"}
        rounded={true}
      />
      <LogoItem name={"Friends"} img={friends} />
      <LogoItem name={"Memories"} img={time} />
    </div>
  );
}
