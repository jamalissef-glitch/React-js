import { useForm } from "react-hook-form";

const studentRegistration = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Submitted", data);
    alert("Registration successfull!\n" + JSON.stringify(data, null, 2));
  };
};

export default studentRegistration;
