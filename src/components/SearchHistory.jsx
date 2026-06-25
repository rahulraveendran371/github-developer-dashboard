import { FiX } from "react-icons/fi";

function SearchHistory({
  history,
  onSearch,
  onRemove,
}) {
  if (history.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto mt-6 px-4">
      <h3 className="text-lg font-semibold mb-3">
        Recent Searches
      </h3>

      <div className="flex flex-wrap gap-3">
        {history.map((item) => (
          <div
            key={item}
            className="flex items-center bg-white rounded-full shadow-md overflow-hidden"
          >
            <button
              onClick={() => onSearch(item)}
              className="px-4 py-2 hover:bg-blue-600 hover:text-white transition"
            >
              {item}
            </button>

            <button
              onClick={() => onRemove(item)}
              className="px-3 py-2 text-red-500 hover:bg-red-100 transition"
            >
              <FiX />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchHistory;