
import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css'
import NucleusLogin from "./Page/NucleusLogin";
import NucleusSignup from "./Page/NucleusSignup";

function App() {


  return (
    <BrowserRouter>
      <Routes>
      
          <Route path="/" element={<NucleusLogin  />} />
          <Route path="/signUp" element={<NucleusSignup />} />
 
      </Routes>
    </BrowserRouter>
  )
}

export default App
