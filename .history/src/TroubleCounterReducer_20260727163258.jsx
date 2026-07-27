import React, { useReducer } from "react";

// 1. Initial State (Xaraf-yar ayaan u badalnay si ay JSX-ka u waafaqdo)
export const initialState = {
  counterA: 0,
  counterB: 0,
  counterC: 0,
};

// 2. Reducer Function
export function troubleCounterReducer(state, action) {
  switch (action.type) {
    case "INCREMENT_A":
      return { ...state, counterA: state.counterA + 1 };
    case "DECREMENT_A":
      return {
        ...state,
        counterA: state.counterA > 0 ? state.counterA - 1 : 0,
      };
    case "INCREMENT_B":
      return { ...state, counterB: state.counterB + 1 };
    case "DECREMENT_B":
      return {
        ...state,
        counterB: state.counterB > 0 ? state.counterB - 1 : 0,
      };
    case "INCREMENT_C":
      return { ...state, counterC: state.counterC + 1 };
    case "DECREMENT_C":
      return {
        ...state,
        counterC: state.counterC > 0 ? state.counterC - 1 : 0,
      };
    case "RESET_ALL":
      return initialState;
    default:
      return state;
  }
}

// 3. React Component (Reducer-ka banaankiisa ayaa la geeyay)
const TroubleCounter = () => {
  const [state, dispatch] = useReducer(troubleCounterReducer, initialState);

  return (
    <div>
      <h2>Triple Counter</h2>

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

      {/* Counter C */}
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

      {/* Reset all counters */}
      <div style={{ marginTop: "15px" }}>
        <button onClick={() => dispatch({ type: "RESET_ALL" })}>
          Reset All
        </button>
      </div>
    </div>
  );
};

export default TroubleCounter;
