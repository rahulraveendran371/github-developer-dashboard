import { useState } from "react";
import { FiSearch } from "react-icons/fi";

function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("");

  const handleClick = () => {
    onSearch(username);
  };

  return (
    <div className="flex justify-center mt-12">
      <div className="flex bg-white rounded-xl shadow-lg p-2 w-[700px]">
      <input
  type="text"
  placeholder="Enter GitHub username..."
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      onSearch(username);
    }
  }}
  className="flex-1 px-4 py-3 outline-none text-lg"
/>

        <button
          onClick={handleClick}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg flex items-center gap-2"
        >
          <FiSearch />
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;