import { FaGithub } from "react-icons/fa";

function Header() {
  return (
    <header className="text-center py-12 px-4">
      <div className="flex justify-center items-center gap-3">
        <FaGithub className="text-5xl text-slate-900" />

        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-slate-900 via-blue-700 to-cyan-500 bg-clip-text text-transparent">
          GitHub Developer Dashboard
        </h1>
      </div>

      <p className="mt-5 text-lg text-slate-600">
        Analyze GitHub profiles, repositories and developer statistics in real time.
      </p>
    </header>
  );
}

export default Header;