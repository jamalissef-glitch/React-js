import React, { useReducer } from "react";

export const intialState = {
  step: 1,
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

export function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.feild]: action.value };

    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };
    case "PREV_STEP":
      return { ...state, step: state.step - 1 };
    case "EXIT_FORM":
      return intialState;
    default:
      return state;
  }
}

const TroubleCounter = () => {
  const [state, dispatch] = useReducer(troubleCounterReducer, intialState);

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
