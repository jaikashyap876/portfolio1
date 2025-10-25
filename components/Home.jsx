import React from "react";
import img from "../src/assets/jk.jpeg";
import style from "./style/Home.module.css";
const Home = () => {
  return (
    <div className={style.container}>
      <div className={style.container1}>
        <p className={style.p1}>Hello , so good to see you !</p>
        <p className={style.p2}>I am mern stack developer and python programmer </p>
        <a href="https://drive.google.com/file/d/1h2-eKObV8-kIKJY0hWl-cPZzEcCvCZ-I/view?usp=drivesdk" className={style.cv}>Download cv</a>
      </div>
      <div>
        <img className={style.img} src={img}></img>
      </div>
    </div>
  );
};

export default Home;
