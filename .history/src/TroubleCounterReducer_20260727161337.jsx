import { func } from "prop-types";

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
  }
}

export default TroubleCounterReducer;
