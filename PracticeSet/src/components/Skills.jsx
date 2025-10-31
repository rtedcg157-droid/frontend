import React, { useState } from 'react'

function Skills() {

const [skills, setSkills] = useState([])
const handleSkills = (e) => {
  console.log(e.target.value, e.target.checked);
  if(e.target.checked) {
    setSkills([...skills, e.target.value])
  } else {
    setSkills([...skills.filter((item) => item != e.target.value)])
  }
}
  return (
    <div>
      <h3>select Your Skill</h3>
      <input onChange={handleSkills} type="checkbox" id='php' value='php'/>
      <label htmlFor="php">Php</label>
      <br />
      <br />

       <input onChange={handleSkills} type="checkbox" id='java' value='java'/>
      <label htmlFor="java">Java</label>
      <br />
      <br />

       <input onChange={handleSkills} type="checkbox" id='js' value='js'/>
      <label htmlFor="js">JS</label>
      <br />
      <br />

       <input onChange={handleSkills} type="checkbox" id='node' value='node'/>
      <label htmlFor="node">Node</label>
      <br />
      <br />

       <input onChange={handleSkills} type="checkbox" id='react' value='react'/>
      <label htmlFor="raect">React</label>
      

      <h1>{skills.toString()}</h1>
    </div>
  )
}

export default Skills;
