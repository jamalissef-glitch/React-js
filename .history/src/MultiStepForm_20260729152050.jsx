import React, { useReducer } from "react";

export const initialState = {
  step: 1,
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

export function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };

    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };
    case "PREV_STEP":
      return { ...state, step: state.step - 1 };
    case "EXIT_FORM":
      return initialState;
    default:
      return state;
  }
}

const MultiStepForm = () => {
  const [state, dispatch] = useRuducer(formReducer, intialState);

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };
};

const nextStep = () => dispatch({ type: "NEXT_STEP" });
const prevStep = () => dispatch({ type: "PREV_STEP" });
const exitForm = () => dispatch({ type: "EXIT_FORM" });

const handleSubmit = () => {
  e.preventDefualt();
  alert("Form submitted succesfully");
  exitForm;
};

return (
  <div>
    <h2>Multi-Step Registiration</h2>
    {state.step === 1 && (
      <div>
        <h3>Step 1: Profile</h3>
        <label>
          Name
          <input type="text" value={state.firstName} onChange={handleChange} />
        </label>
        <br />

        <label>
          Last Name
          <input type="text" value={state.lastName} onChange={handleChange} />
        </label>
        <br />
        <button onClick={nextStep}>Next Step</button>
      </div>
    )}

    {state.step === 2 && (
      <div>
        <h3>Step 2: Contact</h3>
        <label>
          Email
          <input type="email" value={state.email} onChange={handleChange} />
        </label>
        <br />
        <button onClick={prevStep}>Back</button>
        <button onClick={nextStep}>Next</button>
      </div>
    )}

    {state.step === 3 && (
      <div>
        <h3>Step 3: Review</h3>

        <p>
          <strong>First Name</strong> {state.firstName}
        </p>
        <p>
          <strong>Last Name:</strong> {state.lastName}
        </p>
        <p>
          <strong>Email</strong> {state.email}
        </p>
        <p>
          <strong>Phone</strong> {state.phone}
        </p>

        <button onClick={prevStep}>Back</button>
        <button onClick={handleSubmit}>Confirm</button>
      </div>
    )}
    {state.step > 3 && (
      <div>
        <h3>Form Completed</h3>
        <button onClick={exitForm}>Start Over</button>
      </div>
    )}
  </div>
);

export default MultiStepForm;
