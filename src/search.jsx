import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Search(props) {

  useGSAP(() => {

    const tl = gsap.timeline();

    tl.from(".title", {
      y: -60,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    })

    .from(".subtitle", {
      opacity: 0,
      y: -20,
      duration: 1,
      ease: "power2.out",
    })

    .from(".search-box", {
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    });

  }, []);

  // Enter Key Support
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      props.searchweatherhandler();
    }
  };

  return (

    <div className="search-container">

      {/* Heading */}
      <h2 className="title text-center">
        WEATHER TODAY
      </h2>

      {/* Subtitle */}
      <p className="subtitle text-center">
        Search weather by city
      </p>

      {/* Search Area */}
      <div className="search-box">

        <input
          type="search"
          value={props.search_data}
          onChange={(e) => props.eventhandler(e.target.value)}
          onKeyDown={handleKeyDown}
          className="search-input"
          placeholder="Enter city name..."
        />

        <button
          onClick={props.searchweatherhandler}
          className="search-btn"
        >
          Search
        </button>

      </div>

    </div>
  );
}

export default Search;