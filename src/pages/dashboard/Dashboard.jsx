import { useEffect, useState } from "react";
import { getDashboardData } from "../../api/dashboardApi";
import { decodeToken } from "../../utils/decodeToken";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

const Dashboard = () => {

  const [data, setData] = useState({
    totalProjects: 0,
    totalDeployments: 0,
    successRate: "0%"
  });

  const [loading, setLoading] = useState(true);

  const user = decodeToken();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {

    try {

      const res = await getDashboardData();

      setData({
        totalProjects: res.data.totalProjects || 0,
        totalDeployments: res.data.totalDeployments || 0,
        successRate: res.data.successRate || "0%"
      });

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);
    }
  };

  return (
<div className="relative min-h-screen w-full bg-black text-white overflow-x-hidden">

     {/* PURPLE GLOW */}

<div
  className="
  absolute
  top-0
  left-0
  w-[300px]
  md:w-[450px]
  h-[300px]
  md:h-[450px]
  bg-purple-600/20
  blur-[120px]
  rounded-full
  pointer-events-none
  "
/>

{/* CYAN GLOW */}

<div
  className="
  absolute
  bottom-0
  right-0
  w-[300px]
  md:w-[450px]
  h-[300px]
  md:h-[450px]
  bg-cyan-500/20
  blur-[120px]
  rounded-full
  pointer-events-none
  "
/>

      <div className="relative z-10 flex">

        <Sidebar />

        <div className="flex-1 w-full md:ml-0">

          <Navbar />

          <div className="p-4 md:p-8">

            {/* HERO SECTION */}

            <div
              className="
              rounded-3xl
              p-6
              md:p-10
              mb-8
              bg-gradient-to-r
              from-purple-900/30
              to-cyan-900/30
              backdrop-blur-xl
              border
              border-white/10
              "
            >

              <h1 className="text-3xl md:text-5xl font-bold">
                Welcome Back 👋
              </h1>

              <p className="mt-3 text-base md:text-lg text-gray-300 break-all">
                {user?.sub?.split("@")[0]}
              </p>

              <p className="text-purple-400 mt-2 font-semibold">
                {user?.role}
              </p>

            </div>

            {/* STATS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              <div
                className="
                p-6 md:p-8
                rounded-3xl
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                hover:scale-105
                transition
                "
              >

                <p className="text-gray-400">
                  Total Projects
                </p>

                <h1 className="text-4xl md:text-5xl font-bold mt-4 text-purple-400">
                  {loading ? "..." : data.totalProjects}
                </h1>

              </div>

              <div
                className="
                p-6 md:p-8
                rounded-3xl
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                hover:scale-105
                transition
                "
              >

                <p className="text-gray-400">
                  Deployments
                </p>

                <h1 className="text-4xl md:text-5xl font-bold mt-4 text-cyan-400">
                  {loading ? "..." : data.totalDeployments}
                </h1>

              </div>

              <div
                className="
                p-6 md:p-8
                rounded-3xl
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                hover:scale-105
                transition
                "
              >

                <p className="text-gray-400">
                  Success Rate
                </p>

                <h1 className="text-4xl md:text-5xl font-bold mt-4 text-green-400">
                  {loading ? "..." : data.successRate}
                </h1>

              </div>

            </div>

            {/* WORKFLOW */}

            <div
              className="
              mt-10
              rounded-3xl
              p-6
              md:p-8
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              "
            >

              <h2 className="text-xl md:text-2xl font-bold mb-8">
                Deployment Workflow
              </h2>

              <div className="flex flex-wrap gap-3 md:gap-4">

                <div className="px-4 py-3 rounded-xl bg-blue-500/20">
                  Create Project
                </div>

                <div className="px-4 py-3 rounded-xl bg-purple-500/20">
                  Add Tester
                </div>

                <div className="px-4 py-3 rounded-xl bg-pink-500/20">
                  Add DevOps
                </div>

                <div className="px-4 py-3 rounded-xl bg-green-500/20">
                  CODE_PUSHED
                </div>

                <div className="px-4 py-3 rounded-xl bg-yellow-500/20">
                  TESTING_DONE
                </div>

                <div className="px-4 py-3 rounded-xl bg-cyan-500/20">
                  DEPLOYED
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;