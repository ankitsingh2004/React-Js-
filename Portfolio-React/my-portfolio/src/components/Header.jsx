import React, { useState, useEffect } from 'react';
import { BiList, BiXCircle } from 'react-icons/bi';
import logo from '../public/Logo.jpeg';

function Typewriter({ text }) {
  const [display, setDisplay] = useState('');
  useEffect(() => {
    let i = 0;
    const typing = () => {
      if (i < text.length) {
        setDisplay((str) => str + text.charAt(i));
        i++;
        setTimeout(typing, 100);
      }
    };
    typing();
    return () => setDisplay('');
  }, [text]);
  return <p id="typewriter">{display}</p>;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div id="header">
      <div className="container">
        <nav>
          <img src={logo} className="logo" alt="Logo" />
          <ul id="sidemenu" style={{ right: menuOpen ? '0' : '-200px' }}>
            <li><a href="#header">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact</a></li>
            <BiXCircle id="closeMenu" size={25} onClick={() => setMenuOpen(false)} className="bi" />
          </ul>
          <BiList id="openMenu" size={25} onClick={() => setMenuOpen(true)} className="bi" />
        </nav>
        <div className="header-text">
          <Typewriter text="UI/UX Designer | Web Developer" />
          <h1>Hi, I'm <span>Ankit</span><br />Singh From India</h1>
        </div>
      </div>
    </div>
  );
}
