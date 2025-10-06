import { LuSearch } from "react-icons/lu";
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import ChatItem from "./ChatItem";

export default function Chat() {
  return (
    <div className="mt-6 pl-12">
      <div className="flex justify-between items-center text-md text-gray-500 mb-3">
        <p className="font-bold">Contacts</p>
        <div className="flex gap-4">
          <LuSearch />
          <PiDotsThreeOutlineFill />
        </div>
      </div>
      <div>
        {users.map((user) => (
          <ChatItem
            key={user.id}
            active={user.active}
            time={user.time}
            name={user.name}
            img={user.img}
          />
        ))}
      </div>
    </div>
  );
}

const users = [
  {
    id: 1,
    active: true,
    time: 5,
    name: "Alice Johnson",
    img: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    id: 2,
    active: false,
    time: 12,
    name: "Brian Smith",
    img: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    id: 3,
    active: true,
    time: 8,
    name: "Carla Gomez",
    img: "https://randomuser.me/api/portraits/women/3.jpg",
  },
  {
    id: 4,
    active: true,
    time: 20,
    name: "David Lee",
    img: "https://randomuser.me/api/portraits/men/4.jpg",
  },
  {
    id: 5,
    active: false,
    time: 3,
    name: "Ella Brown",
    img: "https://randomuser.me/api/portraits/women/5.jpg",
  },
  {
    id: 6,
    active: true,
    time: 15,
    name: "Frank Wilson",
    img: "https://randomuser.me/api/portraits/men/6.jpg",
  },
  {
    id: 7,
    active: false,
    time: 7,
    name: "Grace Miller",
    img: "https://randomuser.me/api/portraits/women/7.jpg",
  },
  {
    id: 8,
    active: true,
    time: 2,
    name: "Henry Davis",
    img: "https://randomuser.me/api/portraits/men/8.jpg",
  },
  {
    id: 9,
    active: true,
    time: 18,
    name: "Isabella Garcia",
    img: "https://randomuser.me/api/portraits/women/9.jpg",
  },
  {
    id: 10,
    active: false,
    time: 9,
    name: "Jack Thompson",
    img: "https://randomuser.me/api/portraits/men/10.jpg",
  },
  {
    id: 11,
    active: true,
    time: 11,
    name: "Karen Martinez",
    img: "https://randomuser.me/api/portraits/women/11.jpg",
  },
  {
    id: 12,
    active: false,
    time: 6,
    name: "Liam Anderson",
    img: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    id: 13,
    active: true,
    time: 14,
    name: "Mia Robinson",
    img: "https://randomuser.me/api/portraits/women/13.jpg",
  },
  {
    id: 14,
    active: true,
    time: 4,
    name: "Noah Clark",
    img: "https://randomuser.me/api/portraits/men/14.jpg",
  },
  {
    id: 15,
    active: false,
    time: 10,
    name: "Olivia Lewis",
    img: "https://randomuser.me/api/portraits/women/15.jpg",
  },
];
