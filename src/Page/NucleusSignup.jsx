import React from "react";
import Input from "../Components/Input";
import SignupRight from "../Components/SignUp/SignupRight";
import { LoginLeft } from "../Components/Login/LoginLeft";


export default function NucleusSignup() {
  return (
    <div className="min-h-screen w-screen flex  flex-col lg:flex-row bg-[#f5f6f8]">

      <LoginLeft />

      <SignupRight />
    </div>
  );
}

