import React, { useState } from "react";
import Nav from "./components/Nav";
import GlobalStyles from "./components/GlobelStyle";
import Home from "./pages/Home";
import Base from "./pages/Base";
import Topping from "./pages/Topping";
import Thank from "./pages/Thank";
import { AnimatePresence } from "framer-motion";
import Modal from "./components/Modal";

import { Switch, Route, useLocation } from "react-router-dom";
function App() {
  const location = useLocation();

  const [showTitle, setShowTitle] = useState(false);
  return (
    <div className="App" style={{ overflow: "hidden" }}>
      <GlobalStyles />

      <Nav />
      <Modal showTitle={showTitle} setShowTitle={setShowTitle} />
      <AnimatePresence
        exitBeforeEnter
        onExitComplete={() => setShowTitle(false)}
      >
        <Switch location={location} key={location.pathname}>
          <Route path="/" exact>
            <Home />
          </Route>
          <Route path="/create" exact>
            <Base />
          </Route>
          <Route path="/create/topping" exact>
            <Topping />
          </Route>
          <Route path="/create/topping/thankyou" exact>
            <Thank showTitle={showTitle} setShowTitle={setShowTitle} />
          </Route>
        </Switch>
      </AnimatePresence>
    </div>
  );
}

export default App;
