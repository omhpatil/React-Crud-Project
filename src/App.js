import "./App.css";

// including components
import NavBar from "./components/NavBar";
import CodeForInterview from "./components/CodeForInterview";
import AllUser from "./components/AllUsers";
import AddUser from "./components/AddUsers";
import EditUser from "./components/EditUser";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element= {<CodeForInterview />}/>
        <Route path="/all" element= {<AllUser/>}/>
        <Route path="/add" element= {<AddUser/>}/>
        <Route path="/edit/:id" element={<EditUser/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
