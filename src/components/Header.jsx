import { FaGithub } from "react-icons/fa";
import {  FaMoon, FaSun } from "react-icons/fa";
function Header({ darkMode, setDarkMode }) {
  return (
    <header className="text-center py-12 px-4">
      <div className="flex justify-center items-center gap-4">

  <FaGithub className="text-3xl sm:text-4xl md:text-5xl text-slate-900" />

  <h1 className="text-5xl font-extrabold bg-gradient-to-r from-slate-900 via-blue-700 to-cyan-500 bg-clip-text text-transparent">
    GitHub Developer Dashboard
  </h1>

  <button
    onClick={() => setDarkMode(!darkMode)}
    className="p-3 rounded-full bg-slate-800 text-white hover:scale-110 transition"
  >
    {darkMode ? <FaSun /> : <FaMoon />}
  </button>

</div>
       

      <p className="mt-5 text-base sm:text-lg px-4 text-slate-600">
        Analyze GitHub profiles, repositories and developer statistics in real time.
      </p>
    </header>
  );
}

export default Header;