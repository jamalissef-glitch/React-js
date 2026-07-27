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
    case "DECREMENT_B":
      return {
        ...state,
        CounterB: state.CounterB > 0 ? state.CounterB - 1 : 0,
      };
  }
}

export default TroubleCounterReducer;
