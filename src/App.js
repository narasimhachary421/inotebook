import './App.css';
import Navbar from './components/Navbar';
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Home from './components/home';
import About from './components/About';
import Login from './components/Login';
import Signup from './components/Signup';
import NoteState from "./context/NoteState";
// import Alert from "./components/Alert";


function App() {
  return (
    <>
    <NoteState>
    <Router>
      <div className="App">
        <Navbar />
        {/* <Alert/> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>

        <center><h1>This is my React App</h1></center>
      </div>
    </Router>
    </NoteState>
    </>
  );
}

export default App;
