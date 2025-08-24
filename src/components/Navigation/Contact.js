import React, { useRef,useEffect } from 'react';
import emailjs from '@emailjs/browser';
import "../../Css/Contact.css";
import { ToastContainer,toast } from 'react-toastify';


const Contact = () => {
 
  const form = useRef();
  useEffect(()=>{
    toast.warning('Please Fill All The textFeild Then Click Submit  !', {
      position: toast.POSITION.TOP_CENTER
  });
  
  })
  
  const sendEmail = (e) => {
    e.preventDefault();
      
      

    emailjs.sendForm('service_ei1wd3s', 'template_eyb5btb', form.current, '0l-IjkKICJx8TdrB6')
      .then((result) => {




          toast.success('Messages Send Successfully  !', {
            position: toast.POSITION.TOP_CENTER
           
        });

        window.location.reload();
      }, (error) => {
          toast.error(error.text, {
            position: toast.POSITION.TOP_CENTER
        });
      });
    
      toast.error('Please Fill The All textFeilds  !', {
        position: toast.POSITION.TOP_CENTER
    });

    
  };

  return (
    <form ref={form} className="form" onSubmit={sendEmail}>
      <ToastContainer/>
      <h1>Contact Us 🤳</h1>

      <label>Name</label>
      <input
        placeholder="Name"
      type="text"
        name="user_name"
      />

      <label>Email</label>
      <input
        placeholder="Email"
       type='email'
       name="user_email"
      />

      <label>Message</label>
      <textarea
        placeholder="Message"
        name="message"
        
      ></textarea>

      <button
        type="submit"
        value="Send"
    
      >
        Submit
      </button>
    </form>
  );
};






export default Contact;