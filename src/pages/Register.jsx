import React from "react";
import { FormInput } from "../components";
import SubmitBtn from "../components/SubmitBtn";
import { Form, Link } from "react-router";

const Register = () => {
  return (
    <section className="h-screen grid place-items-center">
      <Form
        className="card shadow-lg flex flex-col gap-y-4 w-96 p-8 bg-base-100"
        method="POST"
      >
        <h4 className="text-center text-3xl font-bold">Register</h4>
        <FormInput
          label="Username"
          type="text"
          name="username"
          defaultValue="test"
        />
        <FormInput
          label="Email"
          type="email"
          name="email"
          defaultValue="test@test.com"
        />
        <FormInput
          label="Password"
          type="password"
          name="password"
          defaultValue="test"
        />
        <div className="mt-4">
          <SubmitBtn text="REGISTER" />
        </div>
        <p className="text-center">
          Already a member?{" "}
          <Link
            to="/register"
            className="ml-2 link link-hover link-primary capitalize"
          >
            Login
          </Link>
        </p>
      </Form>
    </section>
  );
};

export default Register;
