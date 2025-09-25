
import { Label } from "@/components/ui/label";
import axios from "axios";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/user/signup",
        { firstname: firstName, lastname: lastName, password: password },
        {
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
        }
      );
      
      if (res.data.success) {
        toast.success(res.data.msg)
        navigate("/login");
      } else {
        toast.error(res.data.msg)
      }
    } catch (err) {
      alert("Something went wrong. Please try again.");
      console.error("Registration error:", err);
    }
  };

  return (
    <div className="bg-blue-100 flex justify-center items-center w-full h-screen">
      <div className="bg-white border rounded-lg max-w-[25vw] shadow-lg">
        <div className="mb-5 flex flex-col justify-center items-center mt-4">
          <div className="text-5xl font-bold mb-2">Sign Up</div>
          <div className="text-[20px] text-gray-500 font-semibold text-center px-4">
            Enter your information to create an account
          </div>
        </div>
        <div>
          <form onSubmit={handleSubmit} className="pl-6">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <div>
                <input
                  id="firstName"
                  className="border-2 border-gray-200 w-[22vw] px-2 py-2 outline-none text-2xl rounded mb-3"
                  type="text"
                  placeholder="John"
                  name="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <div>
                <input
                  id="lastName"
                  className="border-2 border-gray-200 w-[22vw] px-2 py-2 outline-none text-2xl rounded mb-3"
                  type="text"
                  placeholder="Doe"
                  name="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <div>
                <input
                  id="password"
                  className="border-2 border-gray-200 w-[22vw] px-2 py-2 outline-none text-2xl rounded mb-3"
                  type="password"
                  placeholder="••••••"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="bg-zinc-800 text-white w-[22vw] py-2 rounded-lg mt-4 text-2xl hover:bg-zinc-950 shadow-md"
            >
              Sign up
            </button>
          </form>
        </div>
        <div className="ml-16 mb-5 mt-3 text-[18px] font-semibold">
          Already have an account?
          <a href="/login" className="ml-2">
            <u>Sign in</u>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Signup;
