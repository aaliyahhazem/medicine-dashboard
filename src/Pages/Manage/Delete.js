import React from "react";
import { Form } from "react-bootstrap";
import { Alert } from "react-bootstrap";
import { Button} from "react-bootstrap";

const Delete = () => {
    return (
        <div
        style={{color:"white" , width:"65%"}}
        className=" login-container rounded-4 p-4 bg-dark mx- d-flex flex-column ">
          <header className="m-4">
            <h1 style={{textAlign:"center" , paddingBottom:"15px"}}>Delete Item</h1>
          </header>
    
          <Form>
              <Alert 
              style={{ fontSize:"17px"}}
              variant="success" className="w-100 p-2.2 text-center">
                If you delete this item you won't be able to restore it!
              </Alert>

            <div className="text-center">
              <Button 
              style={{backgroundColor:"red", color:"white", margin:"10px 0px", padding:"8px" , fontSize:"18px"}}
              className=" btn btn-light w-100" type="submit">Delete Item</Button>
            </div>
            <div className="text-center">
              <Button
              style={{backgroundColor:"Black", color:"white", margin:"10px 0px", padding:"8px" , fontSize:"18px"}}
              className=" btn btn-light w-100" type="submit">Cancel</Button>
            </div>
          </Form>
        </div>
    );
};

export default Delete;