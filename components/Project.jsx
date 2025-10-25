import React from 'react'
import style from './style/Project.module.css'
import Card from './Card'
import  {project}  from './data'
const Project = () => {
  return (
    <div><h1 className={style.heading}>Projects</h1>
    <div className={style.container}>
    {project.map((value)=><Card image={value.img} title={value.title} description={value.description}/>)}
    </div></div>
  )
}

export default Project