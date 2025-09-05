// src/pages/Home.jsx
import styled from "styled-components";
import { motion } from "framer-motion";
import marsBg from "../assets/mars-bg.jpg";

const ParallaxSection = styled.div`
  background-image: url(${marsBg});
  background-attachment: fixed;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-shadow: 0 0 10px black;
`;

const ParallaxContent = styled(motion.div)`
  text-align: center;
  padding: 2rem;
`;

const Section = styled.section`
  min-height: 100vh;
  width: 100vw;
  background: ${(props) => props.bg || "#000"};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
  padding: 2rem;
  box-sizing: border-box;
`;

const Title = styled(motion.h1)`
  font-size: 3rem;
  font-weight: bold;
  line-height: 1.2;
`;

const Paragraph = styled(motion.p)`
  font-size: 1.2rem;
  margin-top: 1rem;
  color: #ccc;
  max-width: 700px;
`;

const Timeline = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
`;

const TimelineItem = styled(motion.div)`
  background: #1e1e1e;
  padding: 1rem 2rem;
  border-left: 4px solid #ff3c78;
  font-size: 1.2rem;
  width: 80%;
  max-width: 600px;
  text-align: left;
  border-radius: 8px;
  color: #eee;
`;

export default function Home() {
  return (
    <>
      {/* Hero Parallax Section */}
      <ParallaxSection>
        <ParallaxContent
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Welcome to Mars</h1>
          <p style={{ fontSize: "1.2rem", maxWidth: "600px", margin: "auto" }}>
            The red planet awaits. Step into a new frontier where possibilities are limitless.
          </p>
        </ParallaxContent>
      </ParallaxSection>

      {/* MissionX Intro */}
      <Section bg="#0a0a0a">
        <Title
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          🚀 MissionX
        </Title>
        <Paragraph
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          MissionX is a futuristic journey to colonize Mars by 2030. With cutting-edge
          technology, international collaboration, and brave explorers, we aim to redefine the
          boundaries of human exploration.
        </Paragraph>
      </Section>

      {/* Highlights */}
      <Section bg="#121212">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ fontSize: "2.2rem", marginBottom: "1rem" }}
        >
          Why MissionX?
        </motion.h2>
        <Paragraph
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          - 100% renewable propulsion<br />
          - AI-guided navigation<br />
          - Real-time Earth-Mars communication<br />
          - Long-term sustainability modules
        </Paragraph>
      </Section>

      {/* Call to Action */}
      <Section bg="#1b1b1b">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: "1rem 2rem",
            fontSize: "1.2rem",
            background: "#ff3c78",
            border: "none",
            borderRadius: "30px",
            cursor: "pointer",
          }}
        >
          Explore the Mission
        </motion.button>
      </Section>

      {/* Timeline */}
      <Section bg="#111">
        <Title
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          🛰️ Mission Timeline
        </Title>

        <Timeline>
          {[
            "🚀 Launch Preparation: 2024 - 2025",
            "🪐 Earth Orbit & System Tests: 2026",
            "🌌 Deep Space Navigation: 2027 - 2029",
            "🛸 Mars Atmospheric Entry: 2030",
            "🏁 Human Settlement Begins: 2031+",
          ].map((event, index) => (
            <TimelineItem
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.3 }}
            >
              {event}
            </TimelineItem>
          ))}
        </Timeline>
      </Section>
    </>
  );
}
