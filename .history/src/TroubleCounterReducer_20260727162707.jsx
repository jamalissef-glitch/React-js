import React, { useReducer } from "react";

export const initialState = {
  CounterA: 0,
  CounterB: 0,
  CounterC: 0,
};

export function TroubleCounter(state, action) {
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
    const [state, dispatch] = useReducer(doubleCounterReducer, initialState);

    return (
      <div>
        <h2>Double Counter</h2>

        {/* Counter A */}
        <div>
          <h3>Counter A: {state.counterA}</h3>
          <button
            onClick={() => dispatch({ type: "DECREMENT_A" })}
            disabled={state.counterA === 0}
          >
            - A
          </button>
          <button onClick={() => dispatch({ type: "INCREMENT_A" })}>+ A</button>
        </div>

        {/* Counter B */}
        <div>
          <h3>Counter B: {state.counterB}</h3>
          <button
            onClick={() => dispatch({ type: "DECREMENT_B" })}
            disabled={state.counterB === 0}
          >
            - B
          </button>
          <button onClick={() => dispatch({ type: "INCREMENT_B" })}>+ B</button>
        </div>

        <div>
          <h3>Counter C: {state.counterC}</h3>
          <button
            onClick={() => dispatch({ type: "DECREMENT_C" })}
            disabled={state.counterC === 0}
          >
            - C
          </button>
          <button onClick={() => dispatch({ type: "INCREMENT_C" })}>+ C</button>
        </div>

        {/* Reset both counters */}
        <div>
          <button onClick={() => dispatch({ type: "RESET_ALL" })}>
            Reset Both
          </button>
        </div>
      </div>
    );
  };
}

export default TroubleCounter;
