import React from "react";
import useForm from "./UseForm";

const ContactForm = () => {
  const { values, handleChange } = useForm({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (event) => {
    event.preventDefault(); // Saxiddii preventDefault
    console.log("Form submitted:", values);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Email
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Phone
          <input
            type="tel"
            name="phone" // Waa in uu u dhigmaa values.phone
            value={values.phone}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Message
          <textarea
            name="message" // Waa in uu u dhigmaa values.message
            value={values.message}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default ContactForm;
