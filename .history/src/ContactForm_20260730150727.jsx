import useForm from "./UseForm";

const ContactForm = () => {
  const { values, handleChange } = useForm({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
};
