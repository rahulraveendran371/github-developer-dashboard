function LanguageStats({ languages }) {
  const sortedLanguages = Object.entries(languages).sort(
    (a, b) => b[1] - a[1]
  );

  const max = sortedLanguages[0]?.[1] || 1;

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">
        Most Used Languages
      </h2>

      <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6">
        {sortedLanguages.length === 0 ? (
          <p>No language data available.</p>
        ) : (
          sortedLanguages.map(([language, count]) => (
            <div key={language} className="mb-5">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">{language}</span>
                <span className="text-sm font-medium">{count}</span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-2.5 md:h-3">
                <div
                  className="bg-blue-600 h-2.5 md:h-3 rounded-full transition-all duration-500"
                  style={{
                    width: `${(count / max) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default LanguageStats;