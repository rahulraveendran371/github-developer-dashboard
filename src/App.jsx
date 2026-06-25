import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";

import UserCard from "./components/UserCard";
import RepoList from "./components/RepoList";
import Loading from "./components/Loading";
import Error from "./components/Error";

import {
  fetchGitHubUser,
  fetchUserRepos,
} from "./services/githubService";

function App() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [repos, setRepos] = useState([]);

 const handleSearch = async (username) => {
  if (!username.trim()) return;

  try {
    setLoading(true);
    setError("");

    const user = await fetchGitHubUser(username);
    const repositories = await fetchUserRepos(username);

    setUserData(user);
    setRepos(repositories);

  } catch {
    setUserData(null);
    setRepos([]);
    setError("User not found!");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <SearchBar onSearch={handleSearch} />

    {loading && <Loading />}
     {error && <Error message={error} />}

     
      {repos.length > 0 && <RepoList repos={repos} />}


      {userData && <UserCard user={userData} />}
    </div>
  );
}

export default App;