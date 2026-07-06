"use client";

import Link from "next/link";
import SocialLogin from "./SocialLogin";
import { postUser } from "@/action/server/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import Swal from "sweetalert2";

const RegisterForm = () => {
    const params = useSearchParams();
    const router = useRouter();
    const callBack =  params.get("callbackUrl") || "/"
    
    const handleRegister =async (e) => {
        e.preventDefault();
        const form = e.target;

        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
        const payload = {name, email, password}
        
        const result = await postUser(payload);
        if(result?.acknowledged){
            const result = await signIn("credentials", {
                email: email, 
                password:password,
                redirect: false,
                callbackUrl: callBack
            })
            if(result?.ok){
                Swal.fire("success", "Successful", "success")
                router.push(callBack)
            }
        }else{
            Swal.fire("error", "Sorry. Try google login", "error")
        }
    };

    return (
        <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
                Create an Account
            </h2>

            <p className="text-center text-gray-500 mb-8">
                Register to start shopping at HeroKidz
            </p>

            <form onSubmit={handleRegister} className="space-y-5">
                {/* Name */}
                <div>
                    <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Full Name
                    </label>

                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                </div>

                {/* Email */}
                <div>
                    <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Email Address
                    </label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email"
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                </div>

                {/* Password */}
                <div>
                    <label
                        htmlFor="password"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Password
                    </label>

                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Create a password"
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                </div>

                {/* Register Button */}
                <button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition"
                >
                    Register
                </button>
            </form>
            <SocialLogin></SocialLogin>

            {/* Login Redirect */}
            <p className="text-center text-gray-600 mt-6">
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="text-orange-600 font-semibold hover:underline"
                >
                    Sign In
                </Link>
            </p>
        </div>
    );
};

export default RegisterForm;