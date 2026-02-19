import React, { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../Input";


const SignupRight = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleChange = (field) => (e) => {
    setForm((s) => ({ ...s, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("SIGNUP_DATA", form);
  };

  const isValid =
    form.name && form.email && form.password && form.confirm;

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-[26px] font-semibold text-gray-900">
            Create your account
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Join Nucleus UI and start designing with ease.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4.5 text-black" onSubmit={handleSubmit}>
          <Input
            label="Name"
            name="name"
            placeholder="Alex Jordan"
            value={form.name}
            onChange={handleChange("name")}
          />

          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="alex.jordan@gmail.com"
            autoComplete="email"
            value={form.email}
            onChange={handleChange("email")}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange("password")}
          />

          <Input
            label="Confirm password"
            name="confirm"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            value={form.confirm}
            onChange={handleChange("confirm")}
          />

          {/* Primary Button */}
          <button
            type="submit"
            disabled={!isValid}
            className={`
              w-full h-[44px] rounded-full text-sm font-semibold text-white
              bg-gradient-to-r from-[#6D5EF5] to-[#8B7CFF]
              shadow-[0_6px_14px_rgba(109,94,245,0.35)]
              transition
              ${
                !isValid
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:brightness-105"
              }
            `}
          >
            Create account
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 py-1">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">OR</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* Google Button */}
          <button
            type="button"
            className="
              w-full h-[44px] rounded-full
              flex items-center justify-center gap-3
              border border-gray-200 !bg-gray-50
              text-sm font-medium text-gray-700
              hover:bg-gray-100 transition
            "
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="h-5 w-5"
            />
            Sign up with Google
          </button>

          {/* Footer */}
          <p className="text-center text-sm text-gray-500 pt-1">
            Have an account?{" "}
            <Link
              to="/"
              className="font-medium text-[#6D5EF5] hover:text-[#5A4BE8]"
            >
              Log in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default SignupRight;
