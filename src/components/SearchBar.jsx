import { useState } from "react";
import { FiSearch } from "react-icons/fi";

function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("");

  const handleSearch = () => {
    if (!username.trim()) return;
    onSearch(username);
  };

  return (
    <div className="flex justify-center px-4">
      <div className="w-full max-w-4xl bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white p-3 flex gap-3">

        <input
          type="text"
          placeholder="Search GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          className="flex-1 bg-transparent outline-none text-base md:text-lg px-4"
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 transition px-5 md:px-7 py-3 rounded-xl text-white font-semibold"
        >
          <FiSearch size={20} />
        </button>

      </div>
    </div>
  );
}

export default SearchBar;