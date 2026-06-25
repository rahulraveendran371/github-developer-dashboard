import {
  FiUsers,
  FiBook,
  FiMapPin,
  FiBriefcase,
  FiExternalLink,
} from "react-icons/fi";

function UserCard({ user }) {
  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white rounded-2xl shadow-xl p-8">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        {/* Avatar */}
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-40 h-40 rounded-full border-4 border-blue-500"
        />

        {/* User Info */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-slate-800">
            {user.name || "No Name"}
          </h2>

          <p className="text-blue-600 text-lg">@{user.login}</p>

          <p className="mt-4 text-slate-600">
            {user.bio || "No bio available"}
          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-2">
              <FiMapPin />
              <span>{user.location || "Not Available"}</span>
            </div>

            <div className="flex items-center gap-2">
              <FiBriefcase />
              <span>{user.company || "Not Available"}</span>
            </div>

            <div className="flex items-center gap-2">
              <FiUsers />
              <span>{user.followers} Followers</span>
            </div>

            <div className="flex items-center gap-2">
              <FiUsers />
              <span>{user.following} Following</span>
            </div>

            <div className="flex items-center gap-2">
              <FiBook />
              <span>{user.public_repos} Repositories</span>
            </div>
          </div>

          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-8 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition"
          >
            <FiExternalLink />
            View GitHub Profile
          </a>
        </div>
      </div>
    </div>
  );
}


export default UserCard;