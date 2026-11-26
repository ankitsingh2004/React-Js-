import React, { useState } from 'react';
import { BiSend, BiTelephone, BiFacebook, BiInstagram, BiGithub, BiLinkedin } from 'react-icons/bi';
import resume from '../public/Resume.pdf';

export default function Contact() {
  const [msg, setMsg] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("Message sent successfully!");
    setTimeout(() => setMsg(""), 4000);
    e.target.reset();
  };
  return (
    <div id="contact">
      <div className="container">
        <div className="row">
          <div className="contact-left">
            <h1 className="sub-title">Contact Me</h1>
            <p><BiSend /> as5806801@gmail.com</p>
            <p><BiTelephone /> 8077150000</p>
            <div className="social-icons">
              <a href="https://facebook.com"><BiFacebook /></a>
              <a href="#"><BiInstagram /></a>
              <a href="https://github.com/ankitsingh2004"><BiGithub /></a>
              <a href="https://www.linkedin.com/in/ankit-singh-55154b311/"><BiLinkedin /></a>
            </div>
            <a href={resume} download className="btn btn2">Download CV</a>
          </div>
          <div className="contact-right">
            <form onSubmit={handleSubmit} id="contactForm">
              <input type="text" name="Name" placeholder="Your name" required />
              <input type="email" name="Email" placeholder="Your email" required />
              <textarea name="Message" placeholder="Your message" rows="6" required></textarea>
              <button type="submit" className="btn btn2">Submit</button>
            </form>
            <span id="msg">{msg}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
