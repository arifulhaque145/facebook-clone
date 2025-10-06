import AddPost from "./Feed/AddPost";
import PostCard from "./Feed/PostCard";
import Story from "./Feed/Story";

export default function Feed() {
  return (
    <span className="block w-full mt-4">
      <AddPost />
      <Story />
      {posts.map((post) => (
        <PostCard post={post} />
      ))}
      <span className="block py-4 my-8 bg-white text-center rounded-md text-xl text-gray-400 shadow-sm uppercase">
        There is no more
      </span>
    </span>
  );
}

const posts = [
  {
    id: 1,
    img: "https://randomuser.me/api/portraits/women/1.jpg",
    name: "Alice Johnson",
    time: "2h ago",
    status: "Feeling good today!",
    hashtag: "#fun",
    imgCap: "https://picsum.photos/id/1015/600/400",
    stats: { like: 12, comment: 23, share: 43 },
    liked: true,
  },
  {
    id: 2,
    img: "https://randomuser.me/api/portraits/men/2.jpg",
    name: "Brian Smith",
    time: "1 day ago",
    status: "Chilling with friends.",
    imgCap: "https://picsum.photos/id/1016/600/400",
    stats: { like: 34, comment: 12, share: 8 },
    liked: false,
  },
  {
    id: 3,
    img: "https://randomuser.me/api/portraits/women/3.jpg",
    name: "Carla Gomez",
    time: "12 September 2025",
    status: "Exploring new places.",
    hashtag: "#travel",
    imgCap: "https://picsum.photos/id/1018/600/400",
    stats: { like: 56, comment: 19, share: 21 },
    liked: true,
  },
  {
    id: 4,
    img: "https://randomuser.me/api/portraits/men/4.jpg",
    name: "David Lee",
    time: "3h ago",
    status: "Workout done ✅",
    imgCap: "https://picsum.photos/id/1020/600/400",
    stats: { like: 44, comment: 15, share: 9 },
    liked: true,
  },
  {
    id: 5,
    img: "https://randomuser.me/api/portraits/women/5.jpg",
    name: "Ella Brown",
    time: "2 days ago",
    status: "Coffee time ☕",
    hashtag: "#relax",
    imgCap: "https://picsum.photos/id/1024/600/400",
    stats: { like: 18, comment: 7, share: 3 },
    liked: false,
  },
  {
    id: 6,
    img: "https://randomuser.me/api/portraits/men/6.jpg",
    name: "Frank Wilson",
    time: "5h ago",
    status: "Coding all night!",
    imgCap: "https://picsum.photos/id/1025/600/400",
    stats: { like: 72, comment: 33, share: 14 },
    liked: true,
  },
  {
    id: 7,
    img: "https://randomuser.me/api/portraits/women/7.jpg",
    name: "Grace Miller",
    time: "1 day ago",
    status: "Movie marathon 🎬",
    hashtag: "#chill",
    imgCap: "https://picsum.photos/id/1031/600/400",
    stats: { like: 25, comment: 11, share: 5 },
    liked: false,
  },
  {
    id: 8,
    img: "https://randomuser.me/api/portraits/men/8.jpg",
    name: "Henry Davis",
    time: "4h ago",
    status: "Nature walk 🌿",
    imgCap: "https://picsum.photos/id/1035/600/400",
    stats: { like: 39, comment: 17, share: 6 },
    liked: true,
  },
  {
    id: 9,
    img: "https://randomuser.me/api/portraits/women/9.jpg",
    name: "Isabella Garcia",
    time: "3 days ago",
    status: "Reading a good book 📖",
    imgCap: "https://picsum.photos/id/1039/600/400",
    stats: { like: 14, comment: 5, share: 2 },
    liked: false,
  },
  {
    id: 10,
    img: "https://randomuser.me/api/portraits/men/10.jpg",
    name: "Jack Thompson",
    time: "6h ago",
    status: "Game night 🎮",
    hashtag: "#gaming",
    imgCap: "https://picsum.photos/id/1043/600/400",
    stats: { like: 61, comment: 28, share: 12 },
    liked: true,
  },
  {
    id: 11,
    img: "https://randomuser.me/api/portraits/women/11.jpg",
    name: "Karen Martinez",
    time: "2 days ago",
    status: "Trying new recipes 🍲",
    imgCap: "https://picsum.photos/id/1045/600/400",
    stats: { like: 47, comment: 21, share: 10 },
    liked: true,
  },
  {
    id: 12,
    img: "https://randomuser.me/api/portraits/men/12.jpg",
    name: "Liam Anderson",
    time: "12 September 2025",
    status: "Sunset vibes 🌅",
    hashtag: "#relax",
    imgCap: "https://picsum.photos/id/1050/600/400",
    stats: { like: 88, comment: 40, share: 19 },
    liked: true,
  },
];
