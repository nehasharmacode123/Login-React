import React, { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../Input";

const LoginRight = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: true,
  });

  const handleChange = (field) => (e) => {
    setForm((s) => ({ ...s, [field]: e.target.value }));
  };

  const toggleRemember = () => {
    setForm((s) => ({ ...s, remember: !s.remember }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("LOGIN_DATA", form);
  };

  const isValid = form.email && form.password;

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-[26px] font-semibold text-gray-900">
            Welcome back to Nucleus
          </h1>
          <p className="mt-2 text-sm text-gray-500 max-w-[360px] mx-auto">
            Build your design system effortlessly with our powerful component
            library.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4 text-black" onSubmit={handleSubmit}>
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="alex.jordan@gmail.com"
            autoComplete="email"
            value={form.email}
            onChange={handleChange("email")}
          />

          <div>
            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange("password")}
            />

            {/* Row under password */}
            <div className="flex items-center justify-between mt-2">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-[#6D5EF5] hover:text-[#5A4BE8]"
              >
                Forgot password?
              </Link>

              {/* Remember */}
              <button
                type="button"
                onClick={toggleRemember}
                className="flex items-center gap-2 text-sm text-gray-500 !bg-[#f5f6f8]"
              >
                Remember sign in details
                <span
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${
                    form.remember ? "bg-[#6D5EF5]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      form.remember ? "translate-x-4" : "translate-x-1"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Primary */}
          <button
            type="submit"
            disabled={!isValid}
            className={`
              w-full h-[44px] rounded-full text-sm font-semibold text-white
              bg-gradient-to-r from-[#6D5EF5] to-[#8B7CFF]
              shadow-[0_6px_14px_rgba(109,94,245,0.35)]
              transition
              ${!isValid ? "opacity-50 cursor-not-allowed" : "hover:brightness-105"}
            `}
          >
            Log in
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 py-1">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">OR</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* Google */}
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
            Continue with Google
          </button>

          {/* Footer */}
          <p className="text-center text-sm text-gray-500 pt-1">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-[#6D5EF5] hover:text-[#5A4BE8]"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default LoginRight;
