import React from "react";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Home() {
  return (
    <>
<div className="pixel-box hero-section">
  <img src="/images/REBELDE.webp" className="hero-image" alt="hero" />

  <h2 className="title">Welcome to my Portafolio</h2>

  <p className="description">
    Este es mi portafolio donde podrás encontrar mis trabajos realizados fuera y dentro de la universidad.
  </p>
</div>


     
      <div className="pixel-box">
        <h2 className="title">Featured Projects</h2>

        <div className="projects-grid">

         
          <Link to="/projects/4">
            <img
              src="/images/portada vinilo.webp"
              className="thumb-image clickable-image"
              alt="Proyecto 4"
            />
          </Link>

          <Link to="/projects/3">
            <img
              src="/images/DISEÑO 1080x1080.gif"
              className="thumb-image clickable-image"
              alt="Proyecto 3"
            />
          </Link>

         
          <Link to="/projects/2">
            <img
              src="/images/es8.gif"
              className="thumb-image clickable-image"
              alt="Proyecto 2"
            />
          </Link>

        </div>
      </div>
    </>
  );
}
