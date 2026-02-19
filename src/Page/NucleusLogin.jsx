import React from "react";
import { LoginLeft } from "../Components/Login/LoginLeft";
import LoginRight from "../Components/Login/LoginRight";


function NucleusLogin() {
  return (
    <div className="min-h-screen w-screen flex  flex-col lg:flex-row bg-[#f5f6f8]">
    
      <LoginLeft />

      <LoginRight />
   
    </div>
  );
}


export default NucleusLogin;