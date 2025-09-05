// src/pages/Join.jsx
import styled from "styled-components";
import { motion } from "framer-motion";

const Page = styled.div`
  background: #0b0f22;
  color: white;
  padding: 4rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
`;

const Form = styled(motion.form)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 500px;
`;

const Input = styled.input`
  padding: 0.8rem 1rem;
  border-radius: 8px;
  border: none;
  outline: none;
  background: #1f2335;
  color: white;
`;

const TextArea = styled.textarea`
  padding: 1rem;
  border-radius: 8px;
  border: none;
  outline: none;
  background: #1f2335;
  color: white;
  resize: none;
`;

const Button = styled.button`
  padding: 0.8rem;
  border: none;
  border-radius: 8px;
  background: #ff3c78;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  &:hover {
    background: #ff1c5a;
  }
`;

export default function Involved() {
  return (
    <Page>
      <Title>🧑‍🚀 Join the Mission</Title>
      <Form
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Input type="text" placeholder="Your Name" />
        <Input type="email" placeholder="Your Email" />
        <TextArea rows="4" placeholder="Why do you want to join?" />
        <Button type="submit">Apply Now</Button>
      </Form>
    </Page>
  );
}
