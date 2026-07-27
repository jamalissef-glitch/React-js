import React, { useReducer } from "react";

export const initialState = {
  CounterA: 0,
  CounterB: 0,
  CounterC: 0,
};

export function TroubleCounterReducer(state, action) {
  switch (action.type) {
    case "INCREMENT_A":
      return { ...state, CounterA: state.CounterA + 1 };
    case "DECREMENT_A":
      return {
        ...state,
        CounterA: state.CounterA > 0 ? state.CounterA - 1 : 0,
      };
    case "INCREMENT_B":
      return { ...state, CounterB: state.CounterB + 1 };
    case "DECREMENT_B":
      return {
        ...state,
        CounterB: state.CounterB > 0 ? state.CounterB - 1 : 0,
      };
    case "INCREMENT_C":
      return { ...state, CounterC: state.CounterC + 1 };
    case "DECREMENT_C":
      return {
        ...state,
        CounterC: state.CounterC > 0 ? state.CounterC - 1 : 0,
      };
    case "RESET_ALL":
      return initialState;
    default:
      return state;
  }
  const TroubleCounter = () => {
    const [state, dispatch] = useReducer(TroubleCounterReducer, initialState);
  };
}

export default TroubleCounterReducer;
