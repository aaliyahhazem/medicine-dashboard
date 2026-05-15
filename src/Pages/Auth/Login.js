import React from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "../../Style/Login.css";

const Login = () => {

  return (
    <div className="login-container py-4">
      <h1 style={{padding:"30px 0px"}}>Login</h1>

      <Form>
        <Form.Group className="mb-3">
          <Form.Control
            type="email"
            placeholder="Email"
            required
            value={Login.email}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="password"
            placeholder="Password"
            required
            value={Login.password}
          />
        </Form.Group>

        <Button
          className="btn btn-dark w-100"
          style={{backgroundColor:"rgb(5, 37, 54)"}}
          variant="primary"
          type="submit"
          disabled={Login.loading === true}>
          Login
        </Button>
      </Form>
    </div>
  );
};

export default Login;
