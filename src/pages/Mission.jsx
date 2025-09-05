// src/pages/Mission.jsx
import styled from "styled-components";
import { motion } from "framer-motion";

const Page = styled.div`
  background: #080b1a;
  color: white;
  padding: 4rem 1rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  font-size: 2.8rem;
  margin-bottom: 3rem;
  text-align: center;
`;

const TimelineWrapper = styled.div`
  position: relative;
  width: 90%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  gap: 4rem;
  padding: 2rem 0;

  &::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 4px;
    background: #ff3c78;
    transform: translateX(-50%);
  }
`;

const Event = styled(motion.div)`
  position: relative;
  display: flex;
  justify-content: ${({ reverse }) => (reverse ? "flex-end" : "flex-start")};
  width: 100%;
`;

const EventCard = styled.div`
  background: #14172b;
  padding: 1.5rem 2rem;
  border-radius: 12px;
  width: 45%;
  position: relative;
  z-index: 1;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);

  h3 {
    font-size: 1.6rem;
    margin-bottom: 0.5rem;
  }

  p {
    color: #ccc;
    font-size: 1rem;
  }
`;

const Dot = styled.div`
  position: absolute;
  top: 1rem;
  left: 50%;
  width: 1rem;
  height: 1rem;
  background: #ff3c78;
  border-radius: 50%;
  border: 2px solid white;
  transform: translateX(-50%);
  z-index: 2;
`;

export default function Mission() {
  const missionEvents = [
    { title: "🚀 Launch", desc: "Liftoff from Earth with state-of-the-art propulsion." },
    { title: "🛰️ Earth Orbit", desc: "Initial systems check in low Earth orbit." },
    { title: "🌌 Interplanetary Travel", desc: "Cruising through deep space toward Mars." },
    { title: "🔴 Mars Entry", desc: "Atmospheric entry and parachute deployment." },
    { title: "🏁 Touchdown", desc: "Successful landing and deployment of crew." },
  ];

  return (
    <Page>
      <Title>🪐 Mission Timeline</Title>
      <TimelineWrapper>
        {missionEvents.map((event, i) => (
          <Event
            key={i}
            reverse={i % 2 !== 0}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <EventCard>
              <h3>{event.title}</h3>
              <p>{event.desc}</p>
            </EventCard>
            <Dot />
          </Event>
        ))}
      </TimelineWrapper>
    </Page>
  );
}
