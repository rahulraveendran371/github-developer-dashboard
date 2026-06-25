function LanguageStats({ languages }) {
  const sortedLanguages = Object.entries(languages).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold mb-6">
        Most Used Languages
      </h2>

      <div className="bg-white rounded-2xl shadow-lg p-6">

        {sortedLanguages.length === 0 ? (
          <p>No language data available.</p>
        ) : (
          sortedLanguages.map(([language, count]) => (
            <div
              key={language}
              className="flex justify-between items-center py-3 border-b last:border-none"
            >
              <span className="font-semibold">
                {language}
              </span>

              <span className="bg-blue-600 text-white px-3 py-1 rounded-full">
                {count}
              </span>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default LanguageStats;