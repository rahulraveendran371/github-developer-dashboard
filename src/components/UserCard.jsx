import {
  FiMapPin,
  FiBriefcase,
  FiExternalLink,
  FiCalendar,
} from "react-icons/fi";
import StatCard from "./StatCard";

function UserCard({ user }) {
  return (
    <div className="max-w-6xl mx-auto mt-10 bg-white rounded-2xl shadow-xl overflow-hidden">

      {/* Top Section */}
      <div className="p-8 flex flex-col md:flex-row gap-8">

        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-44 h-44 rounded-full border-4 border-blue-500"
        />

        <div className="flex-1">

          <h2 className="text-4xl font-bold">
            {user.name || "No Name"}
          </h2>

          <p className="text-blue-600 text-lg">
            @{user.login}
          </p>

          <p className="mt-5 text-slate-600">
            {user.bio || "No bio available"}
          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-6">

            <div className="flex items-center gap-2">
              <FiMapPin />
              {user.location || "Unknown"}
            </div>

            <div className="flex items-center gap-2">
              <FiBriefcase />
              {user.company || "Not Available"}
            </div>

            <div className="flex items-center gap-2">
              <FiCalendar />
              Joined {new Date(user.created_at).toDateString()}
            </div>

          </div>

          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex mt-8 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg gap-2 items-center"
          >
            <FiExternalLink />
            View GitHub Profile
          </a>

        </div>

      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 p-8 bg-slate-100">

        <StatCard
          title="Followers"
          value={user.followers}
        />

        <StatCard
          title="Following"
          value={user.following}
        />

        <StatCard
          title="Repositories"
          value={user.public_repos}
        />

        <StatCard
          title="Gists"
          value={user.public_gists}
        />

      </div>

    </div>
  );
}

export default UserCard;