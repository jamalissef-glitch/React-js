import { useForm } from "react-hook-form";

const studentRegistration = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Submitted", data);
  };
};

export default studentRegistration;
