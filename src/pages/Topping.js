import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ToppingAction } from "../action/PizzaAction";
import { buttonRightSide, HoverText, RightSide } from "../components/Anim";
function Topping() {
  const { toppings } = useSelector((state) => state);

  const dispatch = useDispatch();
  const toppingHandler = (selectTopping) => {
    let newToppping;
    if (toppings.includes(selectTopping)) {
      newToppping = toppings.filter((topping) => topping !== selectTopping);
    } else {
      newToppping = [...toppings, selectTopping];
    }
    dispatch(ToppingAction(newToppping));
  };

  const selectToppings = [
    "Mushrooms",
    "Pepper",
    "Onions",
    "Olive",
    "Extra Chesse",
    "Tomato",
  ];
  return (
    <ToppingStyle>
      <motion.div
        className="container"
        variants={RightSide}
        initial="hidden"
        animate="show"
        exit="exit"
      >
        <h1>Step 1:Choose Your Topping</h1>
        <div className="line"></div>
        <ul>
          {selectToppings.map((selectTopping) => {
            let spanClass = toppings.includes(selectTopping) ? "active" : "";

            return (
              <motion.li
                onClick={() => toppingHandler(selectTopping)}
                variants={HoverText}
                whileHover="hover"
              >
                <span className={spanClass}>{selectTopping}</span>
              </motion.li>
            );
          })}
        </ul>
        {toppings.length ? (
          <Link to="/create/topping/thankyou">
            <motion.button
              variants={buttonRightSide}
              initial="hidden"
              animate="show"
              whileHover="hover"
            >
              NEXT
            </motion.button>
          </Link>
        ) : (
          ""
        )}
      </motion.div>
    </ToppingStyle>
  );
}
const ToppingStyle = styled(motion.div)`
  align-items: center;
  display: flex;
  flex-direction: column;
  height: 80vh;
  width: 100%;
  justify-content: center;

  ul {
    list-style: none;
    padding: 1rem;
    .active {
      color: greenyellow;
    }
    li {
      padding: 0.5rem 0rem;
      font-size: 1.5rem;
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
    margin-top: 1rem;
  }
`;

export default Topping;
