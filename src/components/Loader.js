import React from "react";
import styled from "styled-components";
import { LoaderAnim } from "./Anim";
import { motion, useCycle } from "framer-motion";

function Loader() {
  const [animation, CycleAnimation] = useCycle("show1", "show2");
  return (
    <>
      <LoaderStyle variants={LoaderAnim} animate={animation}></LoaderStyle>
      <CycleLoader onClick={() => CycleAnimation()}>
        <h2>MAGIC</h2>
      </CycleLoader>
    </>
  );
}
const LoaderStyle = styled(motion.div)`
  height: 15px;
  margin: 60px auto;
  width: 15px;
  border-radius: 50%;
  background-color: white;
`;
const CycleLoader = styled.div`
  h2 {
    font-weight: lighter;
    font-size: 1rem;
  }
`;
export default Loader;
