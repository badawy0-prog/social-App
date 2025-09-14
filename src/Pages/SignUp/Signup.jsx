import { Button, Input, Select, SelectItem } from "@heroui/react";
import React, { useState } from "react";
import "./Signup.css";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {

  const [errorMsg, setErrorMsg] = useState(null)
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();


  const schema = zod
    .object({
      name: zod
        .string("Name is required")
        .nonempty("name is required")
        .min(3, "min value is three "), // inside the bracket you can put the error message
      email: zod.string("Email is required").email("Invalid email format"),
      password: zod
        .string("Password is required")
        .min(6, "Password must be at least 6 characters")
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
        ),
      rePassword: zod
        .string("RePassword is required")
        .nonempty("RePassword is required"),
      gender: zod.enum(["male", "female"], "gender is required"),
      dateOfBirth: zod.coerce
        .date()
        .refine(function (value) {
          if (new Date().getFullYear() - value.getFullYear() >= 18) {
            return true; // if the date of birth is less than or equal to the current date
          }
        }, "You must be at least 18 years old to register")
        .transform(function (value) {
          return `${value.getFullYear()}-${value.getMonth() + 1}-${value.getDate()}`;
        }),
    })
    .refine(
      function (value) {
        if (value.password === value.rePassword) {
          return true; // if the password and rePassword are equal
        } else {
          return false;
        }
      },
      {
        message: "Passwords do not match",
        path: ["rePassword"], // this will show the error message on the rePassword field
      }
    );

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema), // using zod for validation
    mode: "onBlur", // to validate on blur
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
    },
  }); // form state thet can handle the errors

  function handleRegister(values) {
    setErrorMsg(null); // reset the error message
    setIsLoading(true); // set loading to true
    
    axios.post("https://linked-posts.routemisr.com/users/signup" ,values).then((response)=>{

      console.log(response);
     
      if (response.data.message === "success") {
        setIsLoading(false); 
        navigate("/login"); 
         
      }
      
    }).catch((error)=>{
      setErrorMsg(error.response.data.error);
      setIsLoading(false); 

     
      
    })
  }

 

  return (
    <main className="w-1/2 mx-auto shadow p-4 mt-9 ">
      <h1 className="text-center mb-7">Regesiter Now </h1>
      {errorMsg && <div className="bg-red-300 p-3 rounded-2xl text-center">{errorMsg}</div>}
      <form onSubmit={handleSubmit(handleRegister)} >
        <Input
          className="my-3 bg-white  "
          label="name"
          name="name" // it must be the same key of the backend
          type="text"
          errorMessage={errors.name?.message} //to show the error message if there is an error using errors from form state
          isInvalid={Boolean(errors.name) ? true : false} //to show the error message if there is an error using errors from form state
          variant="bordered"
          {...register("name")}
        />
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
        <Input
          className="my-3 bg-white  "
          label="confirm password"
          type="password"
          name="rePassword"
          variant="bordered"
          errorMessage={errors.rePassword?.message}
          isInvalid={Boolean(errors.rePassword) ? true : false}
          {...register("rePassword")}
          // must be validation of the repassword (search)
        />
        <Input
          className="my-3 bg-white  "
          label="date of birth"
          type="date"
          name="dateOfBirth"
          variant="bordered"
          errorMessage={errors.dateOfBirth?.message}
          isInvalid={Boolean(errors.dateOfBirth) ? true : false}
          {...register("dateOfBirth")}
        />
        <Select
          className="my-3 bg-white "
          name="gender"
          variant="bordered"
          label="gender"
          errorMessage={errors.gender?.message}
          isInvalid={Boolean(errors.gender) ? true : false}
          {...register("gender")}
        >
          <SelectItem key={"male"}>{"male"}</SelectItem>
          <SelectItem key={"female"}>{"female"}</SelectItem>
        </Select>
        <Button type="submit" variant="bordered" isDisabled={isLoading} isLoading={isLoading} >
          {isLoading ? "Loading..." : "Register"}
        </Button>
      </form>
    </main>
  );
}
