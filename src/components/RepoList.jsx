import RepoCard from "./RepoCard";

function RepoList({ repos }) {
  return (
    <div className="max-w-6xl mx-auto mt-12 px-4">

      <h2 className="text-3xl font-bold mb-8">
        Latest Repositories
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {repos.map((repo) => (
          <RepoCard
            key={repo.id}
            repo={repo}
          />
        ))}

      </div>

    </div>
  );
}

export default RepoList;