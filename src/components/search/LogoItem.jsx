export default function LogoItem({ path, isActive, onClick }) {
  return (
    <span
      onClick={onClick}
      className={`block h-full px-12 pt-4 cursor-pointer border-blue-600 ${
        isActive ? "border-b-4" : "border-b-0"
      }`}
    >
      <svg
        className={`${isActive ? "text-blue-600" : "text-gray-600"}`}
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="currentColor"
      >
        {path}
      </svg>
    </span>
  );
}
