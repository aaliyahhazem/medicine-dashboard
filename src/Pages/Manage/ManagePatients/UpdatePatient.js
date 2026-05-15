import React from "react";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const UpdatePatient = () => {
    return(
        <div className="login-container" >
        <h1 style={{padding:"15px 0px"}}>Update Patient Form</h1>

        <Form>
        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Email" />
        </Form.Group>
 
        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Password" />
        </Form.Group>
 
        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Gender" />
        </Form.Group>
 
        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Age" />
        </Form.Group>
 
        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Phone Number" />
        </Form.Group>
 
        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="User Type" />
        </Form.Group>
 
        <Form.Group className="mb-3">
            <input type="file" className="form-control" />
        </Form.Group>
        <Button style={{backgroundColor:"rgb(5, 37, 54)"}} className="btn btn-dark w-100" variant="primary" type="submit">
            Update Patient
        </Button>
        </Form>
        </div>
    );
};

export default UpdatePatient;