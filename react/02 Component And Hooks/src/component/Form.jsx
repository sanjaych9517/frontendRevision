import React from "react";
import "./form.css";
const Form = () => {
  return (
    <div className="formComponent">
      <h1>Registration Form</h1>
      <form action="">
        <input type="text" placeholder="enter name" />
        <br />
        <br />
        <input type="email" placeholder="enter email" />
        <br />
        <br />
        <input type="password" placeholder="password" />
        <br />
        <br />
        <button type="submit">submit</button>
      </form>
    </div>
  );
};

export default Form;
