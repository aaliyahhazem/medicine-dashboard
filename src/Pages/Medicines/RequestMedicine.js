import React from "react";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";

const RequestMedicine = () => {
    return (
        <div
        style={{color:"white" , width:"65%"}}
        className=" login-container rounded-4 p-4 bg-dark mx- d-flex flex-column ">
          <header className="m-4">
            <h1 style={{textAlign:"center" , paddingBottom:"15px"}}>Request Medicine</h1>
          </header>
    
          <Form>
              <Alert variant="success" className="w-100 p-2.2 text-center">
                Kindly Enter Your Data!
              </Alert>
            <div className="d-flex w-100">
              <Form.Group className="mb-4 me-2 w-50">
                <Form.Label className="text-light">Medicine Name:</Form.Label>
                <Form.Control
                  placeholder="Medicine Name"
                />
              </Form.Group>
              <Form.Group className="mb-4 ms-2 w-50">
                <Form.Label className="text-light">Patient Email:</Form.Label>
                <Form.Control
                  placeholder="Patient Email"
                />
              </Form.Group>
            </div>
            <div className="text-center">
              <Button 
              style={{backgroundColor:"rgb(5, 37, 54)", color:"white", margin:"10px 0px", padding:"8px"}}
              className=" btn btn-light w-100" type="submit">Send Request</Button>
            </div>
          </Form>
        </div>
    );
};

export default RequestMedicine;