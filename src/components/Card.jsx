import React from 'react';
const Card = (props) => {
  return (
    <>
    
    <div className="card">
        <div className="top">
            <span className='status'>{props.status}</span>
            <span className='rate'>{props.rate}$/hr</span>
        </div>
        <img src={props.photo} alt="" />

        <div className="about">
            <h3 className='name'>{props.name}</h3>
            <p className='job_title'>{props.job}</p>
            <p className='company'>{props.company}</p>
        </div>
        <div className="skills">
            <p className='skill'>{props.skill}</p>
        </div>
        <div className="bio">
            <p>{props.bio}</p>
        </div>
<span className='separator'></span>
        <button className='cta'>VIEW PROFILE</button>
    </div>
    
    </>
  )
};

export default Card
