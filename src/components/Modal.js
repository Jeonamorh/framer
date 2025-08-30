import React from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ShadowAnim, ModalAnim } from "./Anim";
function Modal({ showTitle }) {
  const dispatch = useDispatch();
  const clearHandler = () => {
    dispatch({ type: "CLEAR" });
  };
  return (
    <>
      <AnimatePresence exitBeforeEnter>
        {showTitle && (
          <Shadow
            variants={ShadowAnim}
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            <MainPage variants={ModalAnim}>
              <h3>Want Some More Pizza ?</h3>
              <Link to="/">
                <button onClick={clearHandler}>PLAY AGAIN</button>
              </Link>
            </MainPage>
          </Shadow>
        )}
      </AnimatePresence>
    </>
  );
}
const Shadow = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1;
`;

const MainPage = styled(motion.div)`
  width: 30%;
  background-color: white;
  border-radius: 10px;
  height: 30vh;
  position: absolute;
  top: 39%;
  left: 33%;

  text-align: center;
  h3 {
    color: black;
    font-size: 2.5rem;
    position: relative;
    padding: 2rem 0rem;
  }
  button {
    border-radius: 40px;
    border: 3px solid #000000;
    background-color: transparent;
    color: #000000;
    font-size: 1rem;
    outline: none;
    font-weight: lighter;
    padding: 0.8rem 2rem;
    cursor: pointer;
    margin-top: 1rem;
  }
`;
export default Modal;
