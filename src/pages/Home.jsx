import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { useState } from "react";

export default function Home() {
  // Topics and their explanations
  const topics = {
    "Introduction": "React is a JavaScript library used for building user interfaces. It allows you to create reusable components and manage UI efficiently.",
    "React Basics": "React uses JSX, a syntax extension that allows mixing HTML with JavaScript. Components are the building blocks of React applications.",
    "Components": "Components are independent, reusable pieces of UI. They can be functional or class-based.",
    "Props & State": "Props are used to pass data from parent to child components. State is used to manage data inside a component.",
    "Hooks": "Hooks like useState and useEffect let you use state and lifecycle features in functional components."
  };

  // Optional: state to track selected topic if you want click-to-change
  const [selectedTopic, setSelectedTopic] = useState("Introduction");

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5faff", display: "flex", flexDirection: "column" }}>
      
      {/* Top Heading */}
      <header style={{
        padding: "40px 20px",
        textAlign: "center",
        fontSize: "36px",
        fontWeight: "bold",
        color: "#1565c0"
      }}>
        My First Webpage
      </header>

      {/* Navbar */}
      <Navbar />

      {/* Main Section: Sidebar + Content */}
      <div style={{
        display: "flex",
        flex: 1,
        padding: "20px 40px",
        gap: "20px",
      }}>
        {/* Sidebar */}
        <Sidebar />

        {/* Content area */}
        <div style={{ flex: 1, paddingLeft: "20px" }}>
          {Object.keys(topics).map((topic) => (
            <div key={topic} style={{ marginBottom: "25px" }}>
              <h2 style={{ color: "#1565c0", marginBottom: "10px" }}>{topic}</h2>
              <p style={{ lineHeight: "1.7", color: "#333" }}>{topics[topic]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
