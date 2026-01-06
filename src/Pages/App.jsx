import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../Components/header";
import Footer from "../Components/footer";
import "../index.css";
import Marquee from "../Components/marquee";
import FinishedProducts from "../Components/finishedProductCard";
import Testimonial from "../Components/testimonial";
import { motion } from "motion/react";
import { useEffect } from "react";
import CustomButton from "../Components/customButton";
import ChatBOx from "../Components/chatBox";

export default function Home() {
  useEffect(() => {
    document.body.style.overflowY = "auto"; // Ensures scrolling is enabled
    document.body.style.scrollbarWidth = "none"; // Firefox
    document.body.style.msOverflowStyle = "none"; // IE/Edge

    return () => {
      document.body.style.overflowY = "scroll"; // Reset when leaving page
    };
  }, []);

  const missionData = [
    {
      title: "AI-Driven Innovation",
      description:
        "We leverage artificial intelligence to create smart solutions that enhance efficiency and drive business success.",
      image: "/public/images/MissionImg1.png", // Replace with actual image URL
    },
    {
      title: "Empowering Businesses",
      description:
        "Our goal is to empower businesses with AI technology, helping them stay ahead in an evolving digital landscape.",
      image: "/public/images/MissionImg2.jpg", // Replace with actual image URL
    },
  ];
  return (
    <div className="w-full bg-primary">
      <Header />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="h-[70vh] flex items-center justify-center bg-primary text-white"
        style={{ backgroundColor: '#141626' }}
      >
        <div className="text-center">
          <h1 className="lg:text-4xl md:text-3xl font-bold mb-6" style={{ color: '#00f2e4' }}>
            Welcome to AISolution
          </h1>
          <h1 className="md:text-4xl sm:text-3xl font-bold mb-10" style={{ color: '#00f2e4' }}>
            Innovating the Future with AI
          </h1>
          <CustomButton to="/AboutUs">Read More</CustomButton>
        </div>
      </motion.section>

      <motion.section className="py-16 bg-primary w-full overflow-hidden" style={{ backgroundColor: '#141626' }}>
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12" style={{ color: '#00f2e4' }}>Our Mission</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {missionData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="rounded-lg overflow-hidden flex flex-col md:flex-row"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)', // Semi-transparent white base
                  backdropFilter: 'blur(10px)', // Glass effect blur
                  WebkitBackdropFilter: 'blur(10px)', // Safari support
                  border: '1px solid #00f2e4', // Subtle border
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', // Subtle shadow
                }}
              >
                {/* Image - Full width on small screens, 1/3 on larger screens */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full md:w-1/3 object-cover"
                />
                {/* Text Content */}
                <div className="flex flex-col my-5 p-6 w-full items-center md:w-2/3">
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ color: '#00f2e4' }} // Primary text color
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-secondary"
                    style={{ color: '#E5E7EB' }} // Secondary text color
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <Marquee />

      {/* Wrap FinishedProducts in a div to prevent unwanted overflow */}
      <div className="w-full overflow-hidden">
        <FinishedProducts />
      </div>

      <div className="bg-primary w-full overflow-hidden">
        <Testimonial />
      </div>
      <ChatBOx/>
      <Footer />
    </div>
  );
}
