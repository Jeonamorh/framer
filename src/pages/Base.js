import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { PizzaAction } from "../action/PizzaAction";
import { LeftSide, RightSide, Glow, HoverText } from "../components/Anim";
function Base() {
  const { base, toppings } = useSelector((state) => state);
  const Bases = ["Classic", "Thick Crust", "Thin and Crispy"];
  const dispatch = useDispatch();
  const baseHandler = (Base) => {
    dispatch(PizzaAction(Base));
  };
  return (
    <BaseStyle>
      <motion.div
        variants={RightSide}
        initial="hidden"
        animate="show"
        className="container"
        exit="exit"
      >
        <h1>Step 1:Choose Your Base</h1>
        <div className="line"></div>
        <ul>
          {Bases.map((Base) => {
            let spanClass = base === Base ? "active" : "";
            return (
              <motion.li
                onClick={() => baseHandler(Base)}
                key={Base}
                variants={HoverText}
                whileHover="hover"
              >
                <span className={spanClass}>{Base}</span>
              </motion.li>
            );
          })}
        </ul>
        {base && (
          <Link to="/create/topping">
            <motion.button
              variants={LeftSide}
              initial="hidden"
              animate="show"
              whileHover="hover"
            >
              NEXT
            </motion.button>
          </Link>
        )}
      </motion.div>
    </BaseStyle>
  );
}
const BaseStyle = styled(motion.div)`
  align-items: center;
  display: flex;
  flex-direction: column;
  height: 80vh;
  width: 100%;
  justify-content: center;
  overflow: hidden;

  ul {
    list-style: none;
    padding: 1rem;
    li {
      padding: 1rem 0rem;
      font-size: 1.5rem;
    }
    .active {
      color: black;
    }
  }

  .line {
    height: 0.1rem;
    width: 100%;
    background-color: white;
    margin-top: 0.5rem;
  }
  button {
    position: absolute;
    border-radius: 40px;
    border: 3px solid white;
    background-color: transparent;
    color: white;
    font-size: 1rem;
    outline: none;
    font-weight: lighter;
    padding: 0.8rem 2rem;
    cursor: pointer;
  }
`;

export default Base;
