import { Button, Input, Select, SelectItem } from "@heroui/react";
import React, { useContext, useState } from "react";

import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext/AuthContext";

export default function Login() {
  const [errorMsg, setErrorMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { userToken, setUserToken } = useContext(AuthContext);


  const schema = zod.object({
    email: zod.string("Email is required").email("Invalid email format"),
    password: zod
      .string("Password is required")
      .min(6, "Password must be at least 6 characters")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
      ),
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema), // using zod for validation
    mode: "onBlur", // to validate on blur
    defaultValues: {
      email: "",
      password: "",
    },
  }); // form state thet can handle the errors

  function handleLogin(values) {
    setErrorMsg(null); // reset the error message
    setIsLoading(true); // set loading to true

    axios
      .post("https://linked-posts.routemisr.com/users/signin", values)
      .then((response) => {
        console.log(response);
        if (response.data.message === "success") {
          setIsLoading(false);
          setUserToken(response.data.token); 
          localStorage.setItem("token", response.data.token); // save the token in local storage
          navigate("/");
        }
      })
      .catch((error) => {
        setErrorMsg(error.response.data.error);
        setIsLoading(false);
      });
  }

  return (
    <main className="w-1/2 mx-auto shadow p-4 mt-9 ">
      <h1 className="text-center mb-7">Login Now </h1>
      {errorMsg && (
        <div className="bg-red-300 p-3 rounded-2xl text-center">{errorMsg}</div>
      )}
      <form onSubmit={handleSubmit(handleLogin)}>
        <Input
          className="my-3 bg-white  "
          label="Email"
          name="email"
          type="email"
          errorMessage={errors.email?.message}
          isInvalid={Boolean(errors.email) ? true : false}
          variant="bordered"
          {...register("email")}
        />{" "}
        <Input
          className="my-3 bg-white  "
          label="password"
          name="password"
          type="password"
          errorMessage={errors.password?.message}
          isInvalid={Boolean(errors.password) ? true : false}
          variant="bordered"
          {...register("password")}
        />{" "}
        <Button
          type="submit"
          variant="bordered"
          isDisabled={isLoading}
          isLoading={isLoading}
        >
          {isLoading ? "Loading..." : "login"}
        </Button>
      </form>
    </main>
  );
}
