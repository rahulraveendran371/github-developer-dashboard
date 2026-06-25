import axios from "axios";

const BASE_URL = "https://api.github.com/users";

export const fetchGitHubUser = async (username) => {
  const response = await axios.get(`${BASE_URL}/${username}`);
  return response.data;
};

export const fetchUserRepos = async (username) => {
  const response = await axios.get(
    `${BASE_URL}/${username}/repos?sort=updated&per_page=10`
  );

  return response.data;
};