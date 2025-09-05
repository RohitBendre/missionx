import styled from "styled-components";
import { motion } from "framer-motion";
import crewData from "../data/crewData";


const Page = styled.div`
  background: #0e0e0e;
  color: white;
  padding: 4rem 2rem;
`;



const Section = styled.div`
  display: flex;
  flex-direction: ${({ reverse }) => (reverse ? "row-reverse" : "row")};
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  padding: 2rem 0;
  gap: 3rem;
  margin-left : 110px;
  margin-right: 110px;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Image = styled(motion.img)`
  width: 380px;
  height: 380px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6);
`;

const Info = styled(motion.div)`
  flex: 1;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: ${({ reverse }) => (reverse ? "flex-end" : "flex-start")};
  text-align: ${({ reverse }) => (reverse ? "right" : "left")};

  h2 {
    font-size: 2rem;
    margin-bottom: 0.5rem;
    color: white;
  }

  h4 {
    font-size: 1.1rem;
    color: #ff3c78;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 1rem;
    color: #ccc;
    max-width: 500px;
    line-height: 1.5;
  }
`;

const MiniGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.5rem;
  margin-top: 5rem;
`;

const MiniCard = styled.div`
  background: #1f1f1f;
  padding: 1rem;
  border-radius: 12px;
  text-align: center;
  transition: transform 0.3s;
  &:hover {
    transform: translateY(-5px);
    background: #292929;
  }

  h3 {
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
    color: white;
  }

  p {
    color: #aaa;
    font-size: 0.95rem;
  }
`;

export default function Crew() {
  return (
    <Page>
      <h1 style={{ fontSize: "2.8rem", marginBottom: "3rem" }}>👨‍🚀 Our Crew</h1>

      {crewData.slice(0, 6).map((crew, i) => (
        <Section key={i} reverse={i % 2 !== 0}>
          <Image
            src={crew.image}
            alt={crew.name}
            initial={{ x: i % 2 === 0 ? -100 : 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
          <Info
            reverse={i % 2 !== 0}
            initial={{ x: i % 2 !== 0 ? 100 : -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2>{crew.name}</h2>
            <h4>{crew.role}</h4>
            <p>{crew.bio}</p>
          </Info>
        </Section>
      ))}

      <h2 style={{ marginTop: "4rem", marginBottom: "2rem", fontSize: "2rem" }}>
        🚀 Support Crew
      </h2>

      <MiniGrid>
        {crewData.map((crew, i) => (
          <MiniCard key={i}>
            <h3>{crew.name}</h3>
            <p>{crew.role}</p>
          </MiniCard>
        ))}
      </MiniGrid>
    </Page>
  );
}
