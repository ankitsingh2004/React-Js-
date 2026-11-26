import React from 'react';
import { FaCode, FaCrop, FaAppStoreIos } from 'react-icons/fa';

export default function Services() {
  return (
    <div id="services">
      <div className="container">
        <h1 className="sub-title">My Services</h1>
        <div className="services-list">
          <div>
            <FaCode size={50} />
            <h2>Web Development</h2>
            <p>Building responsive websites with HTML, CSS, JS, React.</p>
            <a href="#">Learn More</a>
          </div>
          <div>
            <FaCrop size={50} />
            <h2>DSA</h2>
            <p>Problem solving with arrays, linked lists, stacks, trees.</p>
            <a href="#">Learn More</a>
          </div>
          <div>
            <FaAppStoreIos size={50} />
            <h2>Academics</h2>
            <p>BCA with focus on programming, DB, and software dev.</p>
            <a href="#">Learn More</a>
          </div>
        </div>
      </div>
    </div>
  );
}
