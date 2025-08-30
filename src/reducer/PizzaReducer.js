const initialState = { base: "", toppings: [] };

export const PizzaReducer = (state = initialState, action) => {
  switch (action.type) {
    case "BASE_SELECTOR":
      return { ...state, base: action.payload.base };

    case "TOPPING_SELECTOR":
      return {
        ...state,
        toppings: action.payload.topping,
      };
    case "CLEAR":
      return { ...state, base: "", toppings: [] };
    default:
      return { ...state };
  }
};
