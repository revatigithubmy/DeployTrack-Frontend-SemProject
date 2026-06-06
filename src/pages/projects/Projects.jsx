import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";

import {
  getProjects,
  createProject,
  updateStatus,
  addUserToProject,
  addDeploymentLink,
} from "../../api/projectApi";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  const [project, setProject] = useState({
    name: "",
    description: "",
    status: "CREATED",
  });

  const [statusMap, setStatusMap] = useState({});
  const [testerEmail, setTesterEmail] = useState({});
  const [devopsEmail, setDevopsEmail] = useState({});
  const [deployLinks, setDeployLinks] = useState({});

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // CREATE PROJECT
  const handleCreateProject = async () => {
    try {
      await createProject(project);

      alert("Project Created Successfully");

      setProject({
        name: "",
        description: "",
        status: "CREATED",
      });

      loadProjects();
    } catch (error) {
      alert("Project Creation Failed");
    }
  };

  // ADD TESTER
  const handleAddTester = async (projectId) => {
    try {
      await addUserToProject(projectId, {
        email: testerEmail[projectId],
        role: "TESTER",
      });

      alert("Tester Added");
    } catch (error) {
      alert("Failed To Add Tester");
    }
  };

  // ADD DEVOPS
  const handleAddDevops = async (projectId) => {
    try {
      await addUserToProject(projectId, {
        email: devopsEmail[projectId],
        role: "DEVOPS",
      });

      alert("DevOps Added");
    } catch (error) {
      alert("Failed To Add DevOps");
    }
  };

  // UPDATE STATUS
  const handleStatusUpdate = async (projectId) => {
    try {
      const status = statusMap[projectId];

      if (!status) {
        alert("Select Status");
        return;
      }

      await updateStatus(projectId, status);

      alert("Status Updated");

      loadProjects();
    } catch (error) {
      alert(
        error?.response?.data?.message ||
          "Status Update Failed"
      );
    }
  };

  // DEPLOYMENT LINK
  const handleDeploymentLink = async (projectId) => {
    try {
      const link = deployLinks[projectId];

      if (!link) {
        alert("Enter Deployment Link");
        return;
      }

      await addDeploymentLink(projectId, link);

      alert("Deployment Link Added");

      loadProjects();
    } catch (error) {
      alert("Failed To Add Deployment Link");
    }
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-8">
          Project Management
        </h1>

        {/* CREATE PROJECT */}

        <div
          className="
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            rounded-3xl
            p-6
            mb-10
          "
        >
          <h2 className="text-2xl font-semibold mb-5">
            Create Project
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <input
              value={project.name}
              placeholder="Project Name"
              onChange={(e) =>
                setProject({
                  ...project,
                  name: e.target.value,
                })
              }
              className="
                p-3
                rounded-xl
                bg-black/30
                border
                border-purple-500/30
              "
            />

            <input
              value={project.description}
              placeholder="Description"
              onChange={(e) =>
                setProject({
                  ...project,
                  description: e.target.value,
                })
              }
              className="
                p-3
                rounded-xl
                bg-black/30
                border
                border-purple-500/30
              "
            />

            <button
              onClick={handleCreateProject}
              className="
                rounded-xl
                bg-gradient-to-r
                from-purple-600
                to-pink-600
                font-semibold
              "
            >
              Create Project
            </button>
          </div>
        </div>

        {/* PROJECT LIST */}

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="
                bg-white/5
                border
                border-white/10
                backdrop-blur-xl
                rounded-3xl
                p-6
              "
            >
              <h2 className="text-2xl font-bold">
                {p.name}
              </h2>

              <p className="text-gray-400 mt-2">
                {p.description}
              </p>

              <p className="mt-3">
                Status:
                <span className="ml-2 text-purple-400">
                  {p.status}
                </span>
              </p>

              {p.deploymentLink && (
                <a
                  href={p.deploymentLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-green-400 block mt-2"
                >
                  Open Deployment
                </a>
              )}

              {/* ADD TESTER */}

              <div className="mt-5">
                <h3 className="mb-2 font-semibold">
                  Add Tester
                </h3>

                <div className="flex gap-2">
                  <input
                    placeholder="tester@gmail.com"
                    className="
                      flex-1
                      p-2
                      rounded-lg
                      bg-black
                      border
                      border-white/20
                    "
                    onChange={(e) =>
                      setTesterEmail({
                        ...testerEmail,
                        [p.id]: e.target.value,
                      })
                    }
                  />

                  <button
                    onClick={() => handleAddTester(p.id)}
                    className="
                      px-4
                      py-2
                      rounded-lg
                      bg-blue-600
                    "
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* ADD DEVOPS */}

              <div className="mt-5">
                <h3 className="mb-2 font-semibold">
                  Add DevOps
                </h3>

                <div className="flex gap-2">
                  <input
                    placeholder="devops@gmail.com"
                    className="
                      flex-1
                      p-2
                      rounded-lg
                      bg-black
                      border
                      border-white/20
                    "
                    onChange={(e) =>
                      setDevopsEmail({
                        ...devopsEmail,
                        [p.id]: e.target.value,
                      })
                    }
                  />

                  <button
                    onClick={() => handleAddDevops(p.id)}
                    className="
                      px-4
                      py-2
                      rounded-lg
                      bg-purple-600
                    "
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* UPDATE STATUS */}

              <div className="mt-5">
                <h3 className="mb-2 font-semibold">
                  Update Status
                </h3>

                <div className="flex gap-2">
                  <select
                    className="
                      flex-1
                      p-3
                      rounded-xl
                      bg-black
                      border
                      border-purple-500/30
                    "
                    onChange={(e) =>
                      setStatusMap({
                        ...statusMap,
                        [p.id]: e.target.value,
                      })
                    }
                  >
                    <option value="">
                      Select Status
                    </option>

                    <option value="CODE_PUSHED">
                      CODE_PUSHED
                    </option>

                    <option value="TESTING_DONE">
                      TESTING_DONE
                    </option>

                    <option value="DEPLOYED">
                      DEPLOYED
                    </option>
                  </select>

                  <button
                    onClick={() =>
                      handleStatusUpdate(p.id)
                    }
                    className="
                      px-5
                      py-3
                      rounded-xl
                      bg-green-600
                    "
                  >
                    Update
                  </button>
                </div>
              </div>

              {/* DEPLOYMENT LINK */}

              <div className="mt-5">
                <h3 className="mb-2 font-semibold">
                  Deployment Link
                </h3>

                <div className="flex gap-2">
                  <input
                    placeholder="https://yourapp.com"
                    className="
                      flex-1
                      p-2
                      rounded-lg
                      bg-black
                      border
                      border-white/20
                    "
                    onChange={(e) =>
                      setDeployLinks({
                        ...deployLinks,
                        [p.id]: e.target.value,
                      })
                    }
                  />

                  <button
                    onClick={() =>
                      handleDeploymentLink(p.id)
                    }
                    className="
                      px-4
                      py-2
                      rounded-lg
                      bg-orange-600
                    "
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;