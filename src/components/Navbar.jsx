import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const { logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {

    logout();

    navigate("/login");
  };

  return (

    <div
      className="
      h-20
      flex
      items-center
      justify-between
      px-4
      md:px-8
      bg-white/5
      backdrop-blur-xl
      border-b
      border-white/10
      sticky
      top-0
      z-30
      "
    >

      {/* TITLE */}

      <div>

        <h2
          className="
          text-lg
          sm:text-xl
          md:text-2xl
          font-bold
          text-white
          "
        >
          Deployment Management System
        </h2>

        <p
          className="
          hidden
          md:block
          text-xs
          text-gray-400
          mt-1
          "
        >
          Manage Projects, Testing & Deployments
        </p>

      </div>

      {/* LOGOUT BUTTON */}

      <button
        onClick={handleLogout}
        className="
        px-4
        md:px-5
        py-2
        rounded-xl
        bg-gradient-to-r
        from-red-500
        to-pink-500
        text-sm
        md:text-base
        font-semibold
        hover:scale-105
        transition
        shadow-lg
        "
      >
        Logout
      </button>

    </div>
  );
};

export default Navbar;