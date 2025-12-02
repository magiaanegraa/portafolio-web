import React from "react";

export default function About() {
  return (
    <div className="pixel-box about-container">
      <h1 className="title">About Me</h1>

      <div className="about-content">
    
        <img
          src="/images/image (3).webp"
          alt="Mi foto"
          className="about-image"
        />

      
        <p className="about-text">
          Soy un diseñador que entiende el diseño como una herramienta para comunicar ideas, expresar identidad y cuestionar lo que nos rodea. Me interesa explorar cómo la estética, la cultura y los mensajes visuales influyen en la sociedad y pueden generar reflexión.

A través de mis proyectos investigo temas sociales, políticos y culturales, buscando que cada pieza no solo sea visualmente atractiva, sino que tenga un propósito. El diseño para mí es una forma de dialogar con el mundo, de representar realidades y de proponer nuevas miradas
        </p>
      </div>
    </div>
  );
}
