import React, { useState } from 'react'
import emailjs from '@emailjs/browser';
import Alert from '../components/Alert';
import { Particles } from '../components/Particles';

const Contact = () => {
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        message:"",
    })
    const [isLoading, setIsLoading] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertType, setAlertType] = useState("success");
    const [alertMessage, setAlertMessage] = useState("");
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    const showAlertMessage = (type, message) => {
        setAlertType(type);
        setAlertMessage(message);
        setShowAlert(true);
        setTimeout(() => {
            setShowAlert(false);
        }, 5000);
    }
    const handleSubmit =async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try{
            console.log("Form submitted:",formData)
            await emailjs.send("service_ddr3wgn","template_odn9f8y",{
            from_name: formData.name,
            to_name: "tanmay",
            form_email: formData.email,
            to_email:"tanmayk0940348@gmail.com",
            message: formData.message,
        },"6Zflo2boSniDCSW9k");
        setIsLoading(false);
        setFormData({name:"",email:"",message:""});
        showAlertMessage("success","Thank you. I will get back to you as soon as possible.");
        }catch(error){
        setIsLoading(false);
        console.log(error);
        showAlertMessage("danger","Something went wrong. Please try again.");
    }
}
  return (
    <section id='contact' className='relative flex items-center c-space section-spacing'>
        <Particles 
        className='absolute inset-0 -z-50'
        quantity={100}
        ease={80}
        color={"#ffffff"}
        refresh
        />
        {showAlert && <Alert type={alertType} text={alertMessage}/>}
        <div className='flex flex-col items-center justify-center max-w-md p-5 mx-auto border border-white/10 rounded-2xl bg-primary'>
        <div className='flex flex-col items-center w-full gap-5 mb-10'>
            <h2 className='tet-heading'>Let's Talk</h2>
            <p className='font-normal text-neutral-400'>
                Whether you're loking to build a new project, collaborate on an existing one, or simply want to say hello, feel free to reach out. I'm always open to discussing new ideas and opportunities.
            </p>
        </div>
        <form className='w-full' onSubmit={handleSubmit}>
            <div className='mb-5'>
                <label htmlFor="name" className='feild-label'>
                    Full Name
                </label>
                <input type="text" id='name' name='name' className='field-input field-input-focus' 
                placeholder='John Doe'
                autoComplete='name'
                value={formData.name}
                onChange={handleChange}
                required/>
            </div>
            <div className='mb-5'>
                <label htmlFor="email" className='feild-label'>
                    Email
                </label>
                <input type="email" id='email' name='email' className='field-input field-input-focus' 
                placeholder='John@gmail.com'
                autoComplete='email'
                value={formData.email}
                onChange={handleChange}
                required/>
            </div>
            <div className='mb-5'>
                <label htmlFor="message" className='feild-label'>
                    Message
                </label>
                <textarea type="text" id='message' name='message'
                rows="4" className='field-input field-input-focus' 
                placeholder='Share your thoughts...'
                autoComplete='message'
                value={formData.message}
                onChange={handleChange}
                required/>
            </div>
            <button type='submit' className='w-full px-1 py-3 text-lg text-center
            rounded-md cursor-pointer bg-radial from-lavender to-royal hover-animation'>
                {!isLoading?"Send":"Sending..."}
            </button>
        </form>
        </div>
    </section>
  )
}

export default Contact
