import React, { useState, useEffect } from "react";
import "./Experience.css";

const Counter = ({ target, suffix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    const duration = 2000; // 2 sec
    const stepTime = Math.abs(Math.floor(duration / end));

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return <div className="circle">{count}{suffix}</div>;
};

const Experience = () => (
  <div className="experience" id="experience">
    <div className="achievement">
      <Counter target={8} suffix="+" />
      <span>years</span>
      <span>Experience</span>
    </div>
    <div className="achievement">
      <Counter target={20} suffix="+" />
      <span>completed</span>
      <span>Projects</span>
    </div>
    <div className="achievement">
      <Counter target={5} suffix="+" />
      <span>companies</span>
      <span>Work</span>
    </div>
  </div>
);

export default Experience;
