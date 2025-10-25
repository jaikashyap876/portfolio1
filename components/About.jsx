import React from "react";
import style from "./style/About.module.css";
const About = () => {
    const skills = [{
        logo:'fa-solid fa-code',
        skills:'Reactjs developer',
        description:"i have rich skills in reactjs "
    },{
        logo:'fa-brands fa-python',
        skills:'python',
        description:"python with (numphy,pandas,matplotlib)"
    },
    {
        logo:"fa-solid fa-database",
        skills:'Database',
        description:"Database with mysql and mongodb"
    },
    {
        logo:"fa-solid fa-globe",
        skills:'MERN Stack developer',
        description:"mongobd , expressjs , reactjs , nodejs"
    },
    {
        logo:"fa-solid fa-cloud",
        skills:'Cloud',
        description:"basic knowledge in cloud computing"
    },
    {
        logo:"fa-solid fa-person-chalkboard",
        skills:'Presantation',
        description:"good presantation and public speaking skills"
    },

]
  return (<>
  <div className={style.br}></div>
  <br></br>
      <h1 className={style.heading}>About me </h1>
    <div className={style.container}>

I am Jai Kumar, a passionate Web Developer and Python Programmer with expertise in building dynamic, responsive, and efficient web applications. With hands-on experience in MERN stack development (MongoDB, Express.js, React.js, Node.js) and Python (including libraries like NumPy, Pandas, and Matplotlib), I enjoy solving complex problems and creating user-friendly digital solutions.

I am currently looking for opportunities to apply my skills in a challenging and innovative environment, where I can contribute to impactful projects while continuously
      <div className={style.background}>
        <ul>
        <li><p className={style.quest}><i class="fa-solid fa-user"></i> Name</p> Jai kumar</li>
            <li><p className={style.quest}><i class="fa-solid fa-calendar-days"></i> DOB & Age</p> 16/12/2005</li>
            <li><p className={style.quest}><i class="fa-solid fa-location-dot"></i> Address</p> d-3 bhagirathi vihar delhi 110094</li>
            <li><p className={style.quest}><i class="fa-solid fa-heart"></i> Hobbies</p> cricket and coding</li>
        </ul>
        </div> 
      <div className={style.educationlist}>
        <h1 className={style.education}>EDUCATION</h1>
        <dl>
          <li>I complete my secondary examination from NIOS Board</li>
          <li>
            Currently i am pursuing my diploma in computer science engineering
          </li>
        </dl>
     <div className={style.experience}>
      <ul>
        <li>1 month summer traning in tech mahindra</li>
        <li>1 month internship at kushal Aide(wev developer , project manager)</li>
      </ul>
     </div>
    </div>
    </div>
    <div className={style.skills} > 
        <h1 className={style.skillhead}>Skills <i class="fa-solid fa-dumbbell"></i> </h1>
        <div className={style.skillcontainer}>
         {skills.map(( value)=>{
            return    <div className={style.skill}>
            <i className={`${value.logo} ${style.icon}`}></i>
            <div>
                <p className={style.type}>{value.skills}</p>
                <p>{value.description}</p>
            </div>
        </div>
         })}
        </div>
    </div>
    </>
  );
};

export default About;
