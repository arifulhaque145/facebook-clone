export default function LogoItem({ path, size }) {
  return (
    <span className="flex items-center justify-center bg-gray-200 rounded-full w-10 h-10 cursor-pointer hover:bg-gray-300 transition duration-300">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width="20"
        height="20"
        fill="currentColor"
      >
        {path}
      </svg>
    </span>
  );
}
