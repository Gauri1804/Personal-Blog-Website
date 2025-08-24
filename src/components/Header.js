import React, { useState } from "react";
import {useNavigate} from 'react-router-dom'
import '../Css/Header.css';

import {
  FaFacebookSquare,
  FaInstagramSquare,
  FaYoutubeSquare,
} from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi"

const Header = () => {
  const [showMediaIcons, setShowMediaIcons] = useState(false);
  const navigate = useNavigate();
  return (
    <>
      <nav className="main-nav" style={{marginBottom:20}}>
        {/* 1st logo part  */}
        <div className="logo">
          <h2>
            <span>M</span>y
            <span>B</span>logs
          </h2>
        </div>

        {/* 2nd menu part  */}
        <div
          className={
            showMediaIcons ? "menu-link mobile-menu-link" : "menu-link"
          }>
          <ul>
            <li>
              <a onClick={()=> navigate('/')} spy={true} smooth={true} offset={-100} duration={500} className='text' style={{color:'#000'}}>
              Deshbord
              </a>
            </li>
            <li>
              <a onClick={()=> navigate('/blogs')} spy={true} smooth={true} offset={-100} duration={500}  className='text'style={{color:'#000'}}>
              Blog
              </a>
            </li>
            <li>
            <a onClick={()=> navigate('/add')} spy={true} smooth={true} offset={-100} duration={500} className='text' style={{color:'#000'}}>
            Add Blog
              </a>
              
            
            </li>
           
            <li>
            <a onClick={()=> navigate('/contact')} spy={true} smooth={true} offset={50} duration={500} className='text' style={{color:'#000'}} >
            Contact Us
              </a>
            </li>
           
          </ul>
        </div>

        {/* 3rd social media links */}
        <div className="social-media">
          
          

          {/* hamburget menu start  */}
          <div className="hamburger-menu">
            <a href="#" onClick={() => setShowMediaIcons(!showMediaIcons)}>
              <GiHamburgerMenu />
            </a>
          </div>
        </div>
      </nav>

      {/* hero section  */}
      {/* <section className="hero-section">
        <p>Welcome to </p>
        <h1>Thapa Technical</h1>
      </section> */}
    </>
  );
};

export default Header;