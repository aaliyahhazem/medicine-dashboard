import React from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const Register = () => {

  return (
    <div className="login-container">
      <h1>Registration</h1>

      <Form>

        <Form.Group className="mb-3">
          <Form.Control
            type="varchar"
            placeholder="Email"
            value={Register.email}

          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="int"
            placeholder="Password"
            value={Register.password}

          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="varchar"
            placeholder="Gender"
            value={Register.Gender}
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Control
            type="int"
            placeholder="Age"
            value={Register.Age}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="int"
            placeholder="Phone"
            value={Register.phone}
          />

        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="varchar"
            placeholder="Type"
            value={Register.type}
          />
        </Form.Group>

        <Button
          style={{backgroundColor:"rgb(5, 37, 54)"}}
          className="btn btn-dark w-100"
          variant="primary"
          type="submit"
          disabled={Register.loading === true}>
          Register
        </Button>
      </Form>
    </div>
  );
};

export default Register;
