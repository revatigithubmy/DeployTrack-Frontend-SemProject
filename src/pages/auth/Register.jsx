import { useState } from "react";
import { registerUser } from "../../api/authApi";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "DEVELOPER"
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await registerUser(formData);

      alert("Registered Successfully");

      navigate("/login");

    } catch (err) {

      console.log(err);

      alert(
        err?.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (

    <div className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center px-6">

      {/* Grid Background */}

      <div
        className="
        absolute inset-0
        bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),
        linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)]
        bg-[size:40px_40px]
      "
      />

      {/* Glow Effects */}

      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-600/20 blur-[120px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/20 blur-[120px] rounded-full" />

      {/* Register Card */}

      <div
        className="
        relative
        w-full
        max-w-md
        p-7
        rounded-3xl
        bg-white/5
        backdrop-blur-2xl
        border
        border-white/10
        shadow-[0_0_40px_rgba(168,85,247,0.20)]
      "
      >

        {/* Logo */}

        <h1
          className="
          text-3xl
          font-bold
          text-center
          bg-gradient-to-r
          from-purple-400
          via-pink-500
          to-cyan-400
          bg-clip-text
          text-transparent
        "
        >
          DeployTrack
        </h1>

        <p className="text-center text-gray-400 text-sm mt-2">
          Deployment Management Platform
        </p>

        {/* Workflow */}

        <div
          className="
          mt-4
          p-3
          rounded-xl
          bg-black/30
          border
          border-white/10
          text-center
          text-xs
          text-gray-300
        "
        >
          Developer → Tester → DevOps → Deployment
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 mt-6"
        >

          {/* Name */}

          <input
            type="text"
            required
            placeholder="Full Name"
            value={formData.name}
            onChange={(e)=>
              setFormData({
                ...formData,
                name:e.target.value
              })
            }
            className="
            w-full
            py-3
            px-4
            rounded-xl
            bg-black/40
            border
            border-white/10
            text-white
            outline-none
            focus:border-purple-500
            "
          />

          {/* Email */}

          <input
            type="email"
            required
            placeholder="Email Address"
            value={formData.email}
            onChange={(e)=>
              setFormData({
                ...formData,
                email:e.target.value
              })
            }
            className="
            w-full
            py-3
            px-4
            rounded-xl
            bg-black/40
            border
            border-white/10
            text-white
            outline-none
            focus:border-purple-500
            "
          />

          {/* Password */}

          <input
            type="password"
            required
            placeholder="Password"
            value={formData.password}
            onChange={(e)=>
              setFormData({
                ...formData,
                password:e.target.value
              })
            }
            className="
            w-full
            py-3
            px-4
            rounded-xl
            bg-black/40
            border
            border-white/10
            text-white
            outline-none
            focus:border-purple-500
            "
          />

          {/* Role */}

          <div className="relative">

            <label className="block mb-2 text-xs text-gray-400">
              Select Role
            </label>

            <select
              value={formData.role}
              onChange={(e)=>
                setFormData({
                  ...formData,
                  role:e.target.value
                })
              }
              className="
              w-full
              py-3
              px-4
              rounded-xl
              bg-black/40
              border
              border-purple-500/30
              text-white
              appearance-none
              cursor-pointer
              outline-none
              focus:border-pink-500
              "
            >
              <option value="DEVELOPER">
                👨‍💻 Developer
              </option>

              <option value="TESTER">
                🧪 Tester
              </option>

              <option value="DEVOPS">
                🚀 DevOps
              </option>

            </select>

            <div
              className="
              absolute
              right-4
              top-10
              text-purple-400
              pointer-events-none
              "
            >
              ▼
            </div>

          </div>

          {/* Role Description */}

          <div
            className="
            p-3
            rounded-xl
            bg-purple-500/10
            border
            border-purple-500/20
            "
          >

            {formData.role === "DEVELOPER" && (
              <>
                <h3 className="font-semibold text-blue-400 text-sm">
                  👨‍💻 Developer
                </h3>

                <p className="text-gray-400 text-xs mt-1">
                  Creates projects and manages workflow.
                </p>
              </>
            )}

            {formData.role === "TESTER" && (
              <>
                <h3 className="font-semibold text-yellow-400 text-sm">
                  🧪 Tester
                </h3>

                <p className="text-gray-400 text-xs mt-1">
                  Tests features and updates testing status.
                </p>
              </>
            )}

            {formData.role === "DEVOPS" && (
              <>
                <h3 className="font-semibold text-green-400 text-sm">
                  🚀 DevOps
                </h3>

                <p className="text-gray-400 text-xs mt-1">
                  Deploys applications and manages releases.
                </p>
              </>
            )}

          </div>

          {/* Register Button */}

          <button
            type="submit"
            className="
            w-full
            py-3
            rounded-xl
            font-semibold
            bg-gradient-to-r
            from-purple-600
            to-pink-600
            hover:scale-105
            transition
            "
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-gray-400 text-sm mt-5">

          Already have an account?

          <Link
            to="/login"
            className="
            ml-2
            text-purple-400
            hover:text-purple-300
            "
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
};

export default Register;