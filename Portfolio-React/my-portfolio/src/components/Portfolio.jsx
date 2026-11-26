import React from 'react';
import work1 from '../public/work1.jpg';
import work2 from '../public/work2.jpg';
import work3 from '../public/work3.webp';
import { FaArrowRight } from 'react-icons/fa';

export default function Portfolio() {
  return (
    <div id="portfolio">
      <div className="container">
        <h1 className="sub-title">My Work</h1>
        <div className="work-list">
          {[{
            img: work1,
            title: 'Social Media App',
            desc: 'Connect with people worldwide.'
          }, {
            img: work2,
            title: 'Music App',
            desc: 'Discover & stream music.'
          }, {
            img: work3,
            title: 'Apple Mobile Phone',
            desc: 'Elegant design, powerful features.'
          }].map((work) => (
            <div className="work" key={work.title}>
              <img src={work.img} alt={work.title} />
              <div className="layer">
                <h3>{work.title}</h3>
                <p>{work.desc}</p>
                <a href="#"><FaArrowRight /></a>
              </div>
            </div>
          ))}
        </div>
        <a href="#" className="btn">See more</a>
      </div>
    </div>
  );
}
