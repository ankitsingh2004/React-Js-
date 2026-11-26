import React, { useState } from 'react';
import bak from '../public/Bak.jpg';

const tabs = ["skills", "experience", "education"];
const tabData = {
  skills: (
    <ul>
      <li><span>Web Development</span><br />Responsive & dynamic websites using HTML, CSS, JS, React.</li>
      <li><span>Data Structures</span><br />Problem solving with optimized solutions.</li>
      <li><span>UI/UX Design</span><br />Designing intuitive interfaces with Figma & Adobe XD.</li>
    </ul>
  ),
  experience: (
    <ul>
      <li><span>2024 - Current</span><br />Learning Web Dev & DSA</li>
      <li><span>2025</span><br />Academic Projects at GEHU</li>
      <li><span>2025</span><br />Personal projects & LeetCode</li>
      <li><span>2026</span><br />Planning internship</li>
    </ul>
  ),
  education: (
    <ul>
      <li><span>2021</span><br />10th from UK Board</li>
      <li><span>2023</span><br />12th from UK Board</li>
      <li><span>2026</span><br />BCA from GEHU Dehradun</li>
    </ul>
  ),
};

export default function About() {
  const [activeTab, setActiveTab] = useState("skills");

  return (
    <div id="about">
      <div className="container">
        <div className="row">
          <div className="about-col-1">
            <img src={bak} alt="Me" />
          </div>
          <div className="about-col-2">
            <h1 className="sub-title">About Me</h1>
            <p>
              I am Ankit Singh Rawat from Uttarakhand, currently pursuing BCA at GEHU Dehradun.
              Learning Web Development and DSA with C++. Positive thinker and always motivated.
            </p>
            <div className="tab-titles">
              {tabs.map(tab => (
                <p
                  key={tab}
                  className={`tab-links${activeTab === tab ? ' active-link' : ''}`}
                  onClick={() => setActiveTab(tab)}
                  data-tab={tab}
                >{tab.charAt(0).toUpperCase() + tab.slice(1)}</p>
              ))}
            </div>
            <div className="tab-contains active-tab">
              {tabData[activeTab]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
