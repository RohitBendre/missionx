import { Link } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.nav`
  background: #000;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;

  a {
    color: white;
    text-decoration: none;
    font-size: 1.1rem;

    &:hover {
      color: #ff3c78;
    }
  }
`;

export default function Navbar() {
  return (
    <Nav>
      <h2 style={{ color: "#fff" }}>🚀 MissionX</h2>
      <NavLinks>
        <Link to="/">Home</Link>
        <Link to="/mission">Mission</Link>
        <Link to="/crew">Crew</Link>
        <Link to="/get-involved">Join</Link>
      </NavLinks>
    </Nav>
  );
}
