export const PizzaAction = (Base) => {
  return {
    type: "BASE_SELECTOR",
    payload: {
      base: Base,
    },
  };
};
export const ToppingAction = (Topping) => {
  return {
    type: "TOPPING_SELECTOR",
    payload: {
      topping: Topping,
    },
  };
};
