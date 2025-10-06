import { AiFillLike, AiOutlineLike } from "react-icons/ai";
import { BsThreeDots } from "react-icons/bs";
import { FaHeart, FaRegComment, FaThumbsUp } from "react-icons/fa";
import { RiShareForwardLine } from "react-icons/ri";

export default function PostCard({ post = {} }) {
  const { img, name, time, status, hashtag, imgCap, stats, liked } = post;

  return (
    <span className="card bg-base-100 my-3 shadow">
      <span className="p-4 flex justify-between">
        <span className="block">
          <span className="flex items-center gap-3">
            <span className="border-2 border-blue-500 rounded-full">
              <img
                src={img}
                className="rounded-full border-2 border-white w-12"
              />
            </span>
            <span>
              <h2 className="text-md font-semibold">{name}</h2>
              <p className="text-xs text-gray-500">{time}</p>
            </span>
          </span>
          <p className="mt-2">{status}</p>
          {hashtag && <p className="text-blue-600 font-semibold">{hashtag}</p>}
        </span>
        <BsThreeDots />
      </span>
      <figure className="mt-2">
        <img src={imgCap} className="" />
      </figure>

      <span className="flex justify-between px-4 pt-2 text-gray-500">
        <span className="flex items-center gap-1 text-sm text-gray-700">
          <span className="flex -space-x-1">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs border-2 border-white z-10">
              <FaThumbsUp className="w-3 h-3" />
            </span>
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-500 text-white text-xs border-2 border-white">
              <FaHeart className="w-3 h-3" />
            </span>
          </span>
          <span className="text-lg">{stats?.like}</span>
        </span>
        <span className="flex text-sm">
          <span className="mr-1">{stats?.comment} comments</span>
          <span>{stats?.share} shares</span>
        </span>
      </span>
      <span className="divider my-0 px-4" />
      <span className="flex justify-between items-center px-4 pb-1">
        <span className="flex-1 btn btn-ghost text-gray-600">
          {liked ? (
            <AiFillLike className="text-xl text-blue-600" />
          ) : (
            <AiOutlineLike className="text-xl" />
          )}
          Like
        </span>
        <span className="flex-1 btn btn-ghost text-gray-600">
          <FaRegComment className="text-xl" />
          Comment
        </span>
        <span className="flex-1 btn btn-ghost text-gray-600">
          <RiShareForwardLine className="text-xl" />
          Share
        </span>
      </span>
    </span>
  );
}
