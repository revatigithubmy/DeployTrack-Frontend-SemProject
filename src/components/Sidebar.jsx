import { useState } from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* MOBILE MENU BUTTON */}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          md:hidden
          fixed
          top-4
          left-4
          z-50
          bg-purple-600
          text-white
          p-3
          rounded-xl
          shadow-lg
        "
      >
        ☰
      </button>

      {/* OVERLAY */}

      {isOpen && (
        <div
          className="
            fixed
            inset-0
            bg-black/60
            z-40
            md:hidden
          "
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR */}

      <div
        className={`
          fixed
          md:static
          top-0
          left-0
          z-50
          h-screen
          w-72
          bg-white/5
          backdrop-blur-xl
          border-r
          border-white/10
          transform
          transition-transform
          duration-300

          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >

        {/* LOGO */}

        <div className="p-6 border-b border-white/10">

          <h1
            className="
              text-3xl
              font-bold
              bg-gradient-to-r
              from-purple-500
              to-pink-500
              bg-clip-text
              text-transparent
            "
          >
            DeployTrack
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Deployment Management
          </p>

        </div>

        {/* NAVIGATION */}

        <nav className="p-4 space-y-3">

          <Link
            to="/dashboard"
            onClick={() => setIsOpen(false)}
            className="
              block
              p-4
              rounded-xl
              hover:bg-purple-500/20
              transition
            "
          >
            📊 Dashboard
          </Link>

          <Link
            to="/projects"
            onClick={() => setIsOpen(false)}
            className="
              block
              p-4
              rounded-xl
              hover:bg-purple-500/20
              transition
            "
          >
            📁 Projects
          </Link>

          <Link
            to="/deployments"
            onClick={() => setIsOpen(false)}
            className="
              block
              p-4
              rounded-xl
              hover:bg-purple-500/20
              transition
            "
          >
            🚀 Deployments
          </Link>

          <Link
            to="/profile"
            onClick={() => setIsOpen(false)}
            className="
              block
              p-4
              rounded-xl
              hover:bg-purple-500/20
              transition
            "
          >
            👤 Profile
          </Link>

        </nav>

      </div>
    </>
  );
};

export default Sidebar;