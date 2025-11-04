import React, { useContext } from "react";
import notecontext from "../context/notecontext";

const About = () => {
  const context = useContext(notecontext);
  const { name, class: studentClass } = context || {};

  return (
    <div className="container my-3">
      <h2>About Page</h2>
      <p>Name: {name}</p>
      <p>Class: {studentClass}</p>
    </div>
  );
};

export default About;
