import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";

import UserCard from "./components/UserCard";
import RepoList from "./components/RepoList";
import Loading from "./components/Loading";
import Error from "./components/Error";
import toast from "react-hot-toast";

import {
  fetchGitHubUser,
  fetchUserRepos,
} from "./services/githubService";
import DeveloperStats from "./components/DeveloperStats";
import LanguageStats from "./components/LanguageStats";
import SearchHistory from "./components/SearchHistory";
import Hero from "./components/Hero";




function App() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [repos, setRepos] = useState([]);
  const [stats, setStats] = useState({
  totalStars: 0,
  totalForks: 0,
  totalRepos: 0,
});
const [languages, setLanguages] = useState({});
const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("theme") === "dark";
});
const [searchHistory, setSearchHistory] = useState(() => {
  return JSON.parse(localStorage.getItem("searchHistory")) || [];
});




 const handleSearch = async (username) => {
  if (!username.trim()) return;

  try {
    setLoading(true);
    setError("");
    

    const user = await fetchGitHubUser(username);
    const repositories = await fetchUserRepos(username);

    setUserData(user);
    setRepos(repositories);

    const totalStars = repositories.reduce(
  (sum, repo) => sum + repo.stargazers_count,
  0
);

const totalForks = repositories.reduce(
  (sum, repo) => sum + repo.forks_count,
  0
);

setStats({
  totalStars,
  totalForks,
  totalRepos: repositories.length,
});
const languageStats = {};

repositories.forEach((repo) => {
  if (repo.language) {
    languageStats[repo.language] =
      (languageStats[repo.language] || 0) + 1;
  }
});

setLanguages(languageStats);
const updatedHistory = [
  username,
  ...searchHistory.filter(
    (item) => item.toLowerCase() !== username.toLowerCase()
  ),
].slice(0, 5);

setSearchHistory(updatedHistory);



localStorage.setItem(
  "searchHistory",
  JSON.stringify(updatedHistory)
);
toast.success("Profile loaded successfully");

  } catch {
    setUserData(null);
    setRepos([]);
    setError("User not found!");
    toast.error("User not found");
    setStats({
  totalStars: 0,
  totalForks: 0,
  totalRepos: 0,
});
setLanguages({});
  } finally {
    setLoading(false);
  }
};


const clearSearchHistory = () => {
  setSearchHistory([]);
  localStorage.removeItem("searchHistory");
};


const removeSearchItem = (username) => {
  const updatedHistory = searchHistory.filter(
    (item) => item !== username
  );

  setSearchHistory(updatedHistory);

  localStorage.setItem(
    "searchHistory",
    JSON.stringify(updatedHistory)
  );
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-100 pb-20">
      <Header/>

      <SearchBar onSearch={handleSearch} />
      <SearchHistory
  history={searchHistory}
  onSearch={handleSearch}
  onRemove={removeSearchItem}
/>
{!userData && !loading && (
  <Hero onSearch={handleSearch} />
)}

    {loading && <Loading />}
     {error && <Error message={error} />}


      


      {userData && <UserCard user={userData} />}
      {userData && <DeveloperStats stats={stats} />}
      {userData && ( <LanguageStats languages={languages} />
        
)}

      {repos.length > 0 && <RepoList repos={repos} />}
    </div>
  );
}

export default App;