import * as yup from "yup";

const EMAIL_REGEX =
  /^(([^<>()\\[\]\\.,;:\s@"]+(\.[^<>()\\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export interface CreateRequest {
  name: string;
  email: string;
}

export const formFields = {
  name: {
    name: "name",
    label: "Name",
    requiredErrorMsg: "Veuillez saisir name",
  },
  email: {
    name: "email",
    label: "Email",
    requiredErrorMsg: "Veuillez saisir email",
    invalidErrorMsg: "Veuillez saisir un email valid",
  },
};

export const schema = yup.object().shape({
  name: yup.string().required(`${formFields.name.requiredErrorMsg}`),
  email: yup
    .string()
    .required(`${formFields.email.requiredErrorMsg}`)
    .matches(EMAIL_REGEX, formFields.email.invalidErrorMsg),
});
