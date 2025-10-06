export default function Search() {
  return (
    <span className="flex items-center gap-2 p-2 rounded-full bg-gray-200 w-2/3  max-w-sm ml-3">
      <span className="text-gray-500 ml-1">
        <svg
          viewBox="0 0 16 16"
          width="16"
          height="16"
          fill="currentColor"
          className="w-4 h-4"
        >
          <path
            fillRule="evenodd"
            d="M10.743 2.257a6 6 0 1 1-8.485 8.486 6 6 0 0 1 8.485-8.486zm-1.06 1.06a4.5 4.5 0 1 0-6.365 6.364 4.5 4.5 0 0 0 6.364-6.363z"
          />
          <path d="M13.463 15.142l-3.574-4.192c-.599-.703.355-1.656 1.058-1.057l4.191 3.574c.425.249.425.986.154 1.41-.403.45-.986.45-1.411.154a1.182 1.182 0 0 1-.418-.489z" />
        </svg>
      </span>

      {/* Input */}
      <input
        type="search"
        placeholder="Search Facebook"
        className="w-full outline-none"
        autoComplete="off"
        spellCheck="false"
        aria-label="Search Facebook"
      />
    </span>
  );
}
