import React from "react";
import styled from "styled-components";
import Loader from "../components/Loader";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FadeIn, Glow } from "../components/Anim";
function Home() {
  return (
    <HomeStyle variants={FadeIn} initial="hidden" animate="show" exit="exit">
      <h1>Welcome to Pizza Joint</h1>
      <Link to="/create">
        <motion.button variants={Glow} whileHover="hover">
          Create Your Pizza
        </motion.button>
      </Link>
      <Loader />
    </HomeStyle>
  );
}
const HomeStyle = styled(motion.div)`
  align-items: center;
  display: flex;
  flex-direction: column;
  height: 80vh;
  width: 100%;
  justify-content: center;
  transform: translateY(-10vh);
  h1 {
    font-size: 5rem;

    letter-spacing: 12px;
    -webkit-box-reflect: below 1px linear-gradient(transparent, #0004);
    line-height: 2rem;
    margin: 10rem;
    animation: animate 5s linear infinite;
  }
  @keyframes animate {
    0%,
    18%,
    20%,
    50%,
    52%,
    60%,
    70%,
    75.1%,
    80%,
    90% {
      color: #0e3742;
      text-shadow: none;
    }
    18.1%,
    20.1%,
    30%,
    35%,
    45%,
    50.1%,
    52.1%,
    60.1%,
    70.1%,
    75%,
    80.1%,
    85%,
    90.1%,
    100% {
      color: white;
      text-shadow: 0 0 10px #03bcf4, 0 0 20px #03bcf4, 0 0 40px #03bcf4,
        0 0 80px #03bcf4, 0 0 160px #03bcf4;
    }
  }
  button {
    border-radius: 40px;
    border: 3px solid white;
    background-color: transparent;
    color: white;

    font-size: 2rem;
    outline: none;
    font-weight: lighter;
    padding: 1rem 3rem;
    cursor: pointer;
  }
`;

export default Home;
