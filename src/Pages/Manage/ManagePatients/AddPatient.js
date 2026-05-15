import React from "react";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const AddPatient = () => {
    return(
        <div className="login-container">
            <h1 style={{padding:"15px 0px"}}>Add New Patient</h1>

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
                    <Form.Control type="text" placeholder="Type" />
                </Form.Group>

                <Button style={{backgroundColor:"rgb(5, 37, 54)"}} className="btn btn-dark w-100" variant="primary" type="submit">
                    Add New Patient
                </Button>
            </Form>
            
        </div>
    );
};

export default AddPatient; 