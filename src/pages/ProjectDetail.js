import React from "react";
import { useParams } from "react-router-dom";
import projects from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) return <h1 className="title">Project not found</h1>;

  return (
    <>
      <div className="project-detail-top">
        <img
          src={project.cover}
          alt="cover"
          className="cover-img clickable-image"
        />

        <div className="project-info">
          <h1 className="title">{project.title}</h1>
          <p className="lead">{project.description}</p>
        </div>
      </div>

      <div className="divider"></div>

      <div className="gallery-row">
        {project.gallery.map((img, i) => (
          <img
            key={i}
            src={img}
            className="gallery-img clickable-image"
            alt=""
          />
        ))}
      </div>
    </>
  );
}
