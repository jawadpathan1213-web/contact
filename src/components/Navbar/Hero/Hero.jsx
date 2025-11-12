import React, { useState } from 'react'

import './Hero.css'

const Hero = () => {
    const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  return (
    <div  className='container'>
        <h1>CONTACT US</h1>
        <p>LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU! WHETHER YOU HAVE A
            QUESTION, COMMENT, OR JUST WANT TO CHAT , YOU CAN REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE, EMAIL, OR SOCIAL MEDIA. </p>
            
            <img src="/photo.png" className='img' alt="" />
        
      <div className="sections flex">
        <div className="first-section sec">
            <div className="section">

            <div className="button-section">
                <div className="buttons flex justify-between">
                    <button className=" btn first-btn"><i className="fa-regular fa-message"></i> VIA SUPPORT CHAT</button>
                    <button className=" btn second-btn"><i class="fa-solid fa-phone"></i> VIA CALL</button>
                </div>
                <button className="btn email-btn"><i className="fa-regular fa-message"></i> VIA EMAIL FORM</button>
            </div>
            <div className="forms">
                <div className="form">
                    <label htmlFor="/">Name</label>
                <input type="text" className='input inp1' name='name' value={form.name} onChange={handleChange} />
                </div>
                <div className="form">

                <label htmlFor="/">E-Mail</label>
                <input type="text" className='input inp2' name='email' value={form.email} onChange={handleChange}/>
                </div>

                <div className="form">
                <div className="in"><label htmlFor="/">TEXT</label><input type="text" className='input inp3' name='message' value={form.message} onChange={handleChange}/>
                </div>
                    <button className="for-submit">SUBMIT</button>
                </div>
            </div>
            </div>
        </div>
        <div className="second-section sec">
            <img src="/photo.png" alt="" />
        </div>
      </div>
    </div>
  )
}

export default Hero
