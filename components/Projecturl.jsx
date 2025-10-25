import React from "react";
import { useNavigate } from "react-router-dom";
import style from "./style/ProjectUrl.module.css";

const projects = [
  {
    id: 1,
    title: "Music Player",
    description: "A beautiful music player with playlist and controls.",
    image: "https://play-lh.googleusercontent.com/1TO53OEq3vDyIDnZgkrvsseC52YrZWo2XXfnqVFxD8yUh0d1HjAA8kUf8FS-iNljsIvM=w240-h480-rw",
    link: "https://jaiprojectmusicplayer.netlify.app/",
  },
  {
    id: 2,
    title: "Calculator",
    description: "A functional calculator with basic and advanced operations.",
    image: "https://img.freepik.com/free-psd/calculator-icon-3d-illustration_56104-2554.jpg?t=st=1740567487~exp=1740571087~hmac=e8421a4c97e3c81e0242ce067732a7f12e774e5dd76469d2e969b3cd81302efd&w=826",
    link: "https://jaiprojectcalculator.netlify.app/",
  },
  {
    id: 3,
    title: "To-Do List",
    description: "A productivity app for managing daily tasks and goals.",
    image: "https://w7.pngwing.com/pngs/77/228/png-transparent-clipboard-with-check-list-todo-list.png",
    link: "https://jaiprojecttodolist.netlify.app/",
  },
];

const ProjectUrl = () => {
  const navigate = useNavigate();

  return (
    <div className={style.container}>
      <h1 className={style.heading}>My Projects</h1>
      <div className={style.grid}>
        {projects.map((project) => (
          <div key={project.id} className={style.card}>
            <img src={project.image} alt={project.title} className={style.image} />
            <h2 className={style.title}>{project.title}</h2>
            <p className={style.description}>{project.description}</p>
            <a className={style.button} href={project.link}>View project</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectUrl;
