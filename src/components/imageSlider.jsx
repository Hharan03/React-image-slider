import { useState, useEffect } from "react";

import { FaArrowLeft, FaArrowRight, FaPause, FaPlay } from "react-icons/fa";

import "./ImageSlider.css";

const images = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    title: "Beautiful Nature",
    description: "Explore the beauty of nature and mountains.",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    title: "Mountain View",
    description: "Enjoy the peaceful view of the mountains.",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    title: "Amazing Landscape",
    description: "Discover beautiful places around the world.",
  },

  {
    id: 4,
    url: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
    title: "Wildlife Nature",
    description: "Discover the beauty of wildlife and nature.",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    title: "Snowy Mountains",
    description: "Experience the peaceful mountain landscape.",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    title: "Mountain Lake",
    description: "Enjoy the beautiful lake surrounded by mountains.",
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8",
    title: "Golden Sunrise",
    description: "A beautiful sunrise over the landscape.",
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    title: "Green Forest",
    description: "Explore the peaceful beauty of the forest.",
  },
  {
    id: 9,
    url : "https://6b09af80128ea790bfe837c8.imgix.net/sandbox/Screenshot%202024-08-10%20130428.png",
    title : "Romantic Theme",
    description : "Pure Romantic theme with Eiffel Tower in the BackGround.it's Awesome."
  },
];

function ImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  
useEffect(() => {
  if (!isPlaying) {
    return;
  }

  const intervalId = setInterval(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  }, 6000);

  return () => {
    clearInterval(intervalId);
  };
}, [isPlaying]);


 

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  return (
    <div className="slider-container">
      <div className="slider">
        <img
          src={images[currentIndex].url}
          alt={images[currentIndex].title}
          className="slider-image"
        />

        <div className="slider-content">
          <h2>{images[currentIndex].title}</h2>
          <p>{images[currentIndex].description}</p>
        </div>

        <div className="slider-dots">
          {images.map((image, index) => (
            <button
              key={image.id}
              className={`dot ${currentIndex === index ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button className="slider-btn prev" onClick={prevSlide}>
          <FaArrowLeft />
        </button>

        <button className="slider-btn next" onClick={nextSlide}>
          <FaArrowRight />
        </button>

        <button
          className="play-pause-btn"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>
      </div>
    </div>
  );
}

export default ImageSlider;
