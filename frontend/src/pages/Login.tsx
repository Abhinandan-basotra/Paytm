import { Label } from "@/components/ui/label";
import { authSlice } from "@/store/atoms/authSlice";
import axios from "axios";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSetRecoilState } from "recoil";

const Login = () => {
    const navigate = useNavigate();
    const [firstname, setfirstname] = useState("");
    const [password, setPassword] = useState("");
    const [lastname, setLastname] = useState("");
    const user = useSetRecoilState(authSlice);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:4000/api/v1/user/login", {
                firstname: firstname,
                lastname: lastname,
                password: password
            }, {
                withCredentials: true,
                headers: {
                    "Content-Type": "application/json",
                }
            });
            console.log(res.data.msg);
            
            if (res.data.success) {
                toast.success(res.data.msg);
                user({
                    firstname: firstname,
                    lastname: lastname
                })
                navigate("/");

            } else {
                toast.error(res.data.msg)
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="w-full h-screen bg-blue-100 flex justify-center items-center">
            <div className="bg-white max-w-[25vw] rounded-md border shadow-lg">
                <div className="mb-5 flex flex-col justify-center items-center mt-4">
                    <div className="text-[20px] text-gray-500 font-semibold text-center px-4">
                        Enter your credentials to access your account
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="ml-6">
                    <Label title="firstname" className="text-black" />
                    <input
                        type="firstname"
                        placeholder="Abhi"
                        value={firstname}
                        onChange={(e) => setfirstname(e.target.value)}
                        required
                        className="border-2 border-gray-200 w-[22vw] px-2 py-2 outline-none text-2xl rounded mb-3"
                    />

                    <Label title="lastname" />
                    <input
                        type="lastname"
                        placeholder="Sharma"
                        value={lastname}
                        onChange={(e) => setLastname(e.target.value)}
                        required
                        className="border-2 border-gray-200 w-[22vw] px-2 py-2 outline-none text-2xl rounded mb-3"
                    />

                    <Label title="Password" />
                    <input
                        type="password"
                        placeholder="123"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="border-2 border-gray-200 w-[22vw] px-2 py-2 outline-none text-2xl rounded mb-3"
                    />

                    <button
                        type="submit"
                        className="bg-zinc-800 text-white w-[22vw] py-2 rounded-lg mt-4 text-2xl hover:bg-zinc-950 shadow-md"
                    >
                        Sign in
                    </button>
                </form>

                <div className="ml-16 mb-5 mt-3 text-[18px] font-semibold">
                    Don't have an account?
                    <a href="/register" className="ml-2">
                        <u>Sign up</u>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Login;