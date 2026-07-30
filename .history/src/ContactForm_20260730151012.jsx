import useForm from "./UseForm";

const ContactForm = () => {
  const { values, handleChange } = useForm({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSumbmit = (event) => {
    event.preventDefualt();
  };

  return (
    <form onSubmit={handleSumbmit}>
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
    </form>
  );
};
