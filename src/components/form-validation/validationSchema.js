import * as Yup from "yup";

export default validationSchema = Yup.object().shape({
  name: Yup.string().min(3, "at least 3 characters").required("is required"),
  email: Yup.string()
    .email("inValid email")
    .matches(/^[a-zA-Z]* $/)
    .required("is Required"),
  password: Yup.string().min(4, "length must be at least 4 ").required(),
});
