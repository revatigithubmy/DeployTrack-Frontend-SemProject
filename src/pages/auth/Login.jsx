import { useState, useContext } from "react";
import { loginUser } from "../../api/authApi";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await loginUser({
        email,
        password
      });

      login(res.data.token);

      navigate("/dashboard");

    } catch (err) {

      alert("Invalid Credentials");
    }
  };

  return (

    <div className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center px-6">

      {/* Grid Background */}

      <div
        className="
        absolute inset-0
        bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),
        linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:40px_40px]
        "
      />

      {/* Glow Effects */}

      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-600/20 blur-[120px] rounded-full" />

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full" />

      {/* Login Card */}

      <div
        className="
        relative
        w-full
        max-w-lg
        p-8
        rounded-3xl
        bg-white/5
        backdrop-blur-2xl
        border
        border-white/10
        shadow-[0_20px_60px_rgba(0,0,0,0.6)]
        "
      >

        {/* Logo */}

        <div className="text-center">

          <div
            className="
            w-20
            h-20
            mx-auto
            rounded-3xl
            bg-gradient-to-r
            from-purple-600
            to-pink-600
            flex
            items-center
            justify-center
            text-3xl
            font-bold
            text-white
            "
          >
            DT
          </div>

          <h1
            className="
            mt-5
            text-5xl
            font-bold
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

          <p className="mt-3 text-gray-400">
            Deployment Management Platform
          </p>

        </div>

        {/* Role Tags */}

        <div className="flex justify-center gap-3 mt-6">

          <span
            className="
            px-4 py-2
            rounded-full
            bg-blue-500/10
            text-blue-400
            text-sm
            "
          >
            Developer
          </span>

          <span
            className="
            px-4 py-2
            rounded-full
            bg-yellow-500/10
            text-yellow-400
            text-sm
            "
          >
            Tester
          </span>

          <span
            className="
            px-4 py-2
            rounded-full
            bg-green-500/10
            text-green-400
            text-sm
            "
          >
            DevOps
          </span>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="
            w-full
            p-4
            rounded-xl
            bg-black/30
            border
            border-white/10
            text-white
            outline-none
            focus:border-purple-500
            "
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="
            w-full
            p-4
            rounded-xl
            bg-black/30
            border
            border-white/10
            text-white
            outline-none
            focus:border-purple-500
            "
          />

          <button
            className="
            w-full
            py-4
            rounded-xl
            bg-gradient-to-r
            from-purple-600
            to-pink-600
            font-semibold
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:shadow-[0_10px_30px_rgba(168,85,247,0.5)]
            "
          >
            Sign In
          </button>

        </form>

        {/* Footer */}

        <div className="mt-6 text-center">

          <p className="text-gray-400 text-sm">
            Manage Projects • Testing • Deployments
          </p>

          <p className="text-gray-400 mt-4">

            Don't have an account?

            <Link
              to="/register"
              className="text-purple-400 ml-2 hover:text-pink-400"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;