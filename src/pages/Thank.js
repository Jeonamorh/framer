import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { RightSide, FadeIn } from "../components/Anim";
function Thank({ showTitle, setShowTitle }) {
  const { base, toppings } = useSelector((state) => state);

  useEffect(() => {
    setTimeout(() => {
      setShowTitle(true);
    }, 4000);
  }, [setShowTitle]);
  return (
    <ThankStyles>
      <motion.div
        className="conatiner"
        variants={RightSide}
        initial="hidden"
        animate="show"
        exit="exit"
      >
        <h1>Thank for your order</h1>
        <motion.h5 variants={FadeIn}>You order a {base} pizza with </motion.h5>
        <ul>
          {toppings.map((topping) => (
            <motion.li variants={FadeIn}>{topping}</motion.li>
          ))}
        </ul>
      </motion.div>
    </ThankStyles>
  );
}

const ThankStyles = styled(motion.div)`
  align-items: center;
  display: flex;
  flex-direction: column;
  height: 80vh;
  width: 100%;
  justify-content: center;
  ul {
    list-style: none;
    li {
      padding: 0.4rem;
    }
  }
  h5 {
    padding: 1rem;
    letter-spacing: 3px;
    font-size: 1rem;
  }
`;

export default Thank;
