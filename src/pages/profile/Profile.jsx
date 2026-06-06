import { useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { getUsers } from "../../api/userApi";

const Profile = () => {
  const { logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);

  const token = localStorage.getItem("token");

  const decoded = token ? jwtDecode(token) : null;

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await getUsers();

      const currentUser = res.data.find(
        (u) => u.email === decoded?.sub
      );

      setUserData(currentUser);
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-10">
          <div
            className="
            max-w-5xl
            mx-auto
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            rounded-3xl
            overflow-hidden
            shadow-2xl
          "
          >
            {/* HEADER */}

            <div
              className="
              h-52
              bg-gradient-to-r
              from-purple-700
              via-pink-600
              to-indigo-700
              flex
              items-center
              justify-center
              relative
            "
            >
              <div
                className="
                absolute
                -bottom-16
                w-32
                h-32
                rounded-full
                bg-white
                text-black
                text-5xl
                font-bold
                flex
                items-center
                justify-center
                border-4
                border-black
              "
              >
                {decoded?.sub?.charAt(0)?.toUpperCase()}
              </div>
            </div>

            {/* PROFILE CONTENT */}

            <div className="pt-24 px-10 pb-10">
              <div className="text-center">
                <h1 className="text-4xl font-bold">
                  {userData?.name || "DeployTrack User"}
                </h1>

                <p className="text-gray-400 mt-2">
                  {decoded?.sub}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mt-10">
                {/* NAME */}

                <div
                  className="
                  bg-purple-500/10
                  border
                  border-purple-500/20
                  rounded-2xl
                  p-6
                "
                >
                  <h3 className="text-gray-400 text-sm">
                    Full Name
                  </h3>

                  <p className="text-xl font-semibold mt-2">
                    {userData?.name || "Not Available"}
                  </p>
                </div>

                {/* EMAIL */}

                <div
                  className="
                  bg-pink-500/10
                  border
                  border-pink-500/20
                  rounded-2xl
                  p-6
                "
                >
                  <h3 className="text-gray-400 text-sm">
                    Email Address
                  </h3>

                  <p className="text-lg mt-2 break-all">
                    {decoded?.sub}
                  </p>
                </div>

                {/* ROLE */}

                <div
                  className="
                  bg-blue-500/10
                  border
                  border-blue-500/20
                  rounded-2xl
                  p-6
                "
                >
                  <h3 className="text-gray-400 text-sm">
                    Role
                  </h3>

                  <p className="text-xl font-semibold mt-2">
                    {decoded?.role}
                  </p>
                </div>
              </div>

              {/* ACCOUNT DETAILS */}

              <div
                className="
                mt-8
                bg-white/5
                rounded-2xl
                p-6
                border
                border-white/10
              "
              >
                <h2 className="text-2xl font-semibold mb-5">
                  Account Details
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">
                      Account Status
                    </span>

                    <span className="text-green-400">
                      Active
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">
                      System
                    </span>

                    <span>DeployTrack</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">
                      Access Level
                    </span>

                    <span>{decoded?.role}</span>
                  </div>
                </div>
              </div>

              {/* LOGOUT */}

              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleLogout}
                  className="
                  px-6
                  py-3
                  rounded-xl
                  bg-gradient-to-r
                  from-red-500
                  to-pink-500
                  font-semibold
                  hover:scale-105
                  transition
                  "
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;