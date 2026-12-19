import Navbar from "../Components/Navbar";
import React, { useState } from "react";

const signupText = {
  infoText: "Already a user?",
  buttonText: "Login",
  buttonText2: "Signup",
};

const loginText = {
  infoText: "Don't have an account?",
  buttonText: "Signup",
  buttonText2: "Login",
};

const Signup = () => {
  const [issignup, setIssignup] = useState(true);

  const { infoText, buttonText, buttonText2 } =
    issignup ? signupText : loginText;

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState({
    nameError: "",
    emailError: "",
    passwordError: "",
  });

  function checkValidation() {
    const newErrors = {};

    if (issignup && !formState.name.trim()) {
      newErrors.nameError = "Please enter your name";
    }

    if (!formState.email.trim()) {
      newErrors.emailError = "Please enter your email";
    } else if (!isValidEmail(formState.email.trim())) {
      newErrors.emailError = "Please enter a valid email";
    }

    if (!formState.password) {
      newErrors.passwordError = "Please enter your password";
    } else if (issignup && !isValidPassword(formState.password)) {
      newErrors.passwordError =
        "Password must contain 8+ characters, uppercase, lowercase, number and special character";
    }

    setError(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  const signup = () => {
    if (!checkValidation()) {
      return;
    }

    // Signup API call here
    console.log("Signup validation successful");
  };

  const login = () => {
    if (!checkValidation()) {
      return;
    }

    // Login API call here
    console.log("Login validation successful");
  };

  function handleChange(field, value) {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
    }));

    setError((prev) => ({
      ...prev,
      [field + "Error"]: "",
    }));
  }

  return (
    <div className="min-h-screen w-full">
      <Navbar />

      <div className="min-h-screen w-full flex justify-center items-center">
        <div className="glass w-11/12 md:w-1/3 flex justify-center items-center flex-col py-10 rounded-xl">

          <h1 className="text-3xl mb-5">
            Welcome to Shopsy
          </h1>

          {issignup && (
            <FieldSet
              data={{
                label: "Name",
                placeholder: "Enter your name",
                value: formState.name,
                setValue: (value) => handleChange("name", value),
                error: error.nameError,
              }}
            />
          )}

          <FieldSet
            data={{
              label: "Email",
              type: "email",
              placeholder: "Enter your email",
              value: formState.email,
              setValue: (value) => handleChange("email", value),
              error: error.emailError,
            }}
          />

          <FieldSet
            data={{
              label: "Password",
              type: "password",
              placeholder: "Enter your password",
              value: formState.password,
              setValue: (value) => handleChange("password", value),
              error: error.passwordError,
            }}
          />

          <button
            onClick={issignup ? signup : login}
            className="btn mt-3 w-2/4"
          >
            {buttonText2}
          </button>

          <p className="mt-5">
            {infoText}

            <button
              onClick={() => {
                setIssignup(!issignup);
                setError({});
                setFormState({
                  name: "",
                  email: "",
                  password: "",
                });
              }}
              className="text-blue-300 ml-2"
            >
              {buttonText}
            </button>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Signup;

function FieldSet({ data }) {
  if (!data) return null;

  const { label, placeholder, value, setValue } = data;
  const type = data?.type ?? "text";
  const error = data?.error ?? null;

  return (
    <fieldset className="fieldset w-2/3 mb-5">
      <legend className="fieldset-legend">
        {label}
      </legend>

      <input
        value={value}
        type={type}
        className="input w-full"
        placeholder={placeholder}
        onChange={(e) => {
          setValue(e.target.value);
        }}
      />

      {error && (
        <p className="text-red-500 mt-2">
          {error}
        </p>
      )}
    </fieldset>
  );
}

function isValidEmail(email) {
  const emailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  return emailRegex.test(email);
}

function isValidPassword(password) {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  return passwordRegex.test(password);
}