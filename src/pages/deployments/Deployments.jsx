import { useState } from "react";
import { createDeployment } from "../../api/deploymentApi";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

const Deployments = () => {

  const [data, setData] = useState({
    buildNumber: "",
    environment: "DEV",
    projectId: ""
  });

  const handleSubmit = async () => {

    try {

      await createDeployment(data);

      alert("Deployment Created Successfully");

      setData({
        buildNumber: "",
        environment: "DEV",
        projectId: ""
      });

    } catch (err) {

      alert("Deployment Failed");
    }
  };

  return (

    <div className="flex min-h-screen bg-black text-white">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          {/* Header */}

          <div
            className="
            rounded-3xl
            p-8
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            mb-8
            "
          >
            <h1 className="text-4xl font-bold">
              Deployment Center
            </h1>

            <p className="text-gray-400 mt-3">
              Manage builds and deployments across environments.
            </p>
          </div>

          {/* Stats */}

          <div className="grid md:grid-cols-3 gap-6 mb-8">

            <div
              className="
              rounded-3xl
              bg-cyan-500/10
              border
              border-cyan-500/20
              p-6
              "
            >
              <h3 className="text-cyan-400 text-lg">
                DEV
              </h3>

              <p className="text-4xl font-bold mt-3">
                ⚙️
              </p>
            </div>

            <div
              className="
              rounded-3xl
              bg-yellow-500/10
              border
              border-yellow-500/20
              p-6
              "
            >
              <h3 className="text-yellow-400 text-lg">
                QA
              </h3>

              <p className="text-4xl font-bold mt-3">
                🧪
              </p>
            </div>

            <div
              className="
              rounded-3xl
              bg-green-500/10
              border
              border-green-500/20
              p-6
              "
            >
              <h3 className="text-green-400 text-lg">
                PROD
              </h3>

              <p className="text-4xl font-bold mt-3">
                🚀
              </p>
            </div>

          </div>

          {/* Deployment Form */}

          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-8
            backdrop-blur-xl
            "
          >

            <h2 className="text-2xl font-bold mb-6">
              Create Deployment
            </h2>

            <div className="grid md:grid-cols-3 gap-5">

              <input
                value={data.buildNumber}
                placeholder="Build Number (v1.0.0)"
                onChange={(e)=>
                  setData({
                    ...data,
                    buildNumber:e.target.value
                  })
                }
                className="
                p-4
                rounded-xl
                bg-black/40
                border
                border-cyan-500/20
                "
              />

              <input
                value={data.projectId}
                placeholder="Project ID"
                onChange={(e)=>
                  setData({
                    ...data,
                    projectId:e.target.value
                  })
                }
                className="
                p-4
                rounded-xl
                bg-black/40
                border
                border-cyan-500/20
                "
              />

              <select
                value={data.environment}
                onChange={(e)=>
                  setData({
                    ...data,
                    environment:e.target.value
                  })
                }
                className="
                p-4
                rounded-xl
                bg-black
                border
                border-cyan-500/20
                "
              >
                <option value="DEV">
                  DEV
                </option>

                <option value="QA">
                  QA
                </option>

                <option value="PROD">
                  PROD
                </option>
              </select>

            </div>

            <button
              onClick={handleSubmit}
              className="
              mt-6
              px-8
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              font-semibold
              hover:scale-105
              transition
              "
            >
              🚀 Deploy Application
            </button>

          </div>

          {/* Workflow */}

          <div
            className="
            mt-8
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-8
            "
          >

            <h2 className="text-2xl font-bold mb-5">
              Deployment Flow
            </h2>

            <div className="grid md:grid-cols-4 gap-4">

              <div className="p-5 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                CODE_PUSHED
              </div>

              <div className="p-5 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                TESTING_DONE
              </div>

              <div className="p-5 rounded-2xl bg-green-500/10 border border-green-500/20">
                DEPLOYED
              </div>

              <div className="p-5 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                LIVE
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Deployments;