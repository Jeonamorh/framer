import React from "react";
import Pizza from "../img/pizza.svg";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Dropdown } from "./Anim";

function Nav() {
  const transition = {
    bounceDamping: 5,
  };
  return (
    <NavStyle>
      <motion.img
        drag
        dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
        dragElastic={0.3}
        dragMomentum={false}
        dragTransition={transition}
        src={Pizza}
        alt=""
      />
      <motion.div
        variants={Dropdown}
        initial="hidden"
        animate="show"
        className="heading"
      >
        <h1>Pizza Joint</h1>
        <div className="headingLine"></div>
      </motion.div>
    </NavStyle>
  );
}
const NavStyle = styled(motion.div)`
  min-height: 10vh;
  display: flex;
  width: 100%;
  align-items: center;
  padding: 2rem 0rem;

  img {
    height: 87px;
    padding: 0rem 2em;
  }
  .headingLine {
    height: 0.1rem;
    width: 1324px;
    background: #000000;
  }
  .heading {
    transform: translateY(20%);
  }
`;
export default Nav;
