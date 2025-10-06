export default function ChatItem({ active, time, name, img }) {
  return (
    <div className="flex items-center gap-2 hover:bg-gray-300 cursor-pointer p-2 rounded-md">
      <span
        className={`relative inline-block ${active && "border"} rounded-full`}
      >
        <img
          className={`w-10 h-10 rounded-full ${
            active && "border-2 border-white"
          }`}
          src={img}
          alt="Profile"
        />
        {active ? (
          <span className="absolute bottom-0 right-0 block w-3 h-3 rounded-full bg-green-500 border-2 border-white" />
        ) : (
          <span className="absolute -bottom-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 text-green-600 border border-white text-[10px] font-bold">
            {time}h
          </span>
        )}
      </span>
      <p className="text-sm font-semibold">{name}</p>
    </div>
  );
}
