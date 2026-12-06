import React, { useEffect, useState } from "react";


export default function Activities() {
  const banners = [
    "/activity1.png",
    "/activity2.png"
  ];

  const [index, setIndex] = useState(0);

  // Auto-slide banner
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const activityData = [
    { title: "Adventure Trekking", img: "/activity1.png" },
    { title: "Water Park Fun", img: "/activity2.png" },
    { title: "City Cycling", img: "/activity1.png" },
    { title: "Kids Play Zone", img: "/activity2.png" },
    { title: "Museum Visit", img: "/activity1.png" },
  ];

  return (
    <div className="activities-page">

      {/* Auto Sliding Banner */}
      <div className="banner-slider">
        <img className="banner-image" src={banners[index]} alt="banner" />
      </div>

      <h2 className="section-title">Popular Activities</h2>

      {/* Horizontal scrolling row */}
      <div className="horizontal-scroll">
        {activityData.map((a, i) => (
          <div className="scroll-card" key={i}>
            <img src={a.img} alt="" />
            <p>{a.title}</p>
          </div>
        ))}
      </div>

      <h2 className="section-title">Activities Near You</h2>

      {/* 2-column grid */}
      <div className="activities-grid">
        {activityData.map((a, i) => (
          <div className="grid-card" key={i}>
            <img src={a.img} alt="" />
            <h4>{a.title}</h4>
          </div>
        ))}
      </div>

      <h2 className="section-title">Recommended For You</h2>

      {/* Vertical list */}
      <div className="vertical-list">
        {activityData.map((a, i) => (
          <div className="list-card" key={i}>
            <img src={a.img} alt="" />
            <div>
              <h4>{a.title}</h4>
              <p>Enjoy great experiences near your city.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
