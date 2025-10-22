// 🔹 Types
import { InputType } from "@/types/app";
import { FormInputs } from "../utils/utils.form-inputs";

// 🔸 Shared Types
interface SubmitType {
  label: string;
  onSubmitLabel: string;
}

interface ReferToType {
  link: string;
  label: string;
}

export interface FormInputType {
  id: string;
  label: string;
  type: InputType;
  options?: { label: string; value: string }[];
  placeholder: string;
  required: boolean;
  errorMessage: string;
}

export interface FormListType {
  title: string;
  description: string;
  icon?: string;
  submit?: SubmitType;
  referTo?: ReferToType;
  formInputs: FormInputType[];
}

// 🔸 Auth Form Registry Type
interface AuthFormType {
  [key: string]: FormListType;
}

// 🔹 Form Builder
const buildForm = ({
  title,
  description,
  icon,
  formInputs,
  submit,
  referTo,
}: {
  title: string;
  description: string;
  icon?: string;
  formInputs: (keyof typeof FormInputs)[];
  submit?: SubmitType;
  referTo?: ReferToType;
}): FormListType => ({
  title,
  description,
  icon,
  submit,
  referTo,
  formInputs: formInputs.map((key) => FormInputs[key]),
});

// 🔹 Auth Form Registry
const AuthUserForm: AuthFormType = {
  signin: buildForm({
    title: "Log In",
    description: "Please fill in the following information",
    icon: "User",
    formInputs: ["email", "password", "remember"],
    submit: { label: "Sign In", onSubmitLabel: "Signing In" },
    referTo: { link: "register", label: "Don't have an account?" },
  }),
  signup: buildForm({
    title: "Register page",
    description: "Please fill in the following information",
    icon: "UserPlus",
    formInputs: ["fullname", "email", "password", "confirmPassword", "terms"],
    submit: { label: "Sign Up", onSubmitLabel: "Signing Up" },
    referTo: { link: "login", label: "Already have an account?" },
  }),
  forgetPassword: buildForm({
    title: "Forgot Password",
    description: "Please fill in the following information",
    icon: "KeyRound",
    formInputs: ["email"],
    submit: { label: "Send Reset Link", onSubmitLabel: "Sending Link" },
    referTo: { link: "signin", label: "Remember your password?" },
  }),
  resetPassword: buildForm({
    title: "Reset Password",
    description: "Please fill in the following information",
    icon: "KeySquare",
    formInputs: ["token", "password", "confirmPassword"],
    submit: { label: "Reset Password", onSubmitLabel: "Resetting Password" },
  }),
  updatePassword: buildForm({
    title: "Update Password",
    description: "Please fill in the following information",
    icon: "KeySquare",
    formInputs: ["password", "confirmPassword"],
    submit: { label: "Update Password", onSubmitLabel: "Updating Password" },
  }),
  updateProfile: buildForm({
    title: "Update Profile",
    description: "Please fill in the following information",
    icon: "UserPen",
    formInputs: ["fullname", "email"],
    submit: { label: "Update Profile", onSubmitLabel: "Updating Profile" },
  }),
  contact: buildForm({
    title: "Contact Us",
    description: "Please fill in the following information",
    icon: "Mail",
    formInputs: ["fullname", "email", "topic", "message", "newsletter"],
    submit: { label: "Contact Us", onSubmitLabel: "Contacting Us" },
  }),
};

export default AuthUserForm;
