import {
  FiStar,
  FiGitBranch,
  FiExternalLink,
} from "react-icons/fi";

function RepoCard({ repo }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-slate-200">

      <div className="flex justify-between items-start">

        <h3 className="text-lg md:text-xl font-bold text-slate-800">
          {repo.name}
        </h3>

        <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
          {repo.language || "N/A"}
        </span>

      </div>

      <p className="text-slate-600 mt-4 min-h-[60px]">
        {repo.description || "No description available"}
      </p>

      <div className="flex gap-6 mt-6">

        <div className="flex items-center gap-1 text-yellow-500">
          <FiStar />
          {repo.stargazers_count}
        </div>

        <div className="flex items-center gap-1 text-slate-600">
          <FiGitBranch />
          {repo.forks_count}
        </div>

      </div>

      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 mt-6 text-blue-600 font-semibold hover:underline"
      >
        <FiExternalLink />
        Open Repository
      </a>

    </div>
  );
}

export default RepoCard;