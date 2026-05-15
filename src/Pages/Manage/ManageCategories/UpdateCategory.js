import React from "react";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const UpdateCategory = () => {
    return(
        <div className="login-container" >
        <h1 style={{padding:"15px 0px"}}>Update Category Form</h1>

        <Form>
        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Category Name" />
        </Form.Group>

        <Form.Group className="mb-3">
            <textarea 
            className="form-control" 
            placeholder="Description"
            rows={4}></textarea>
        </Form.Group>

        <Form.Group className="mb-3">
            <input type="file" className="form-control" />
        </Form.Group>
        <Button style={{backgroundColor:"rgb(5, 37, 54)"}} className="btn btn-dark w-100" variant="primary" type="submit">
            Update Category
        </Button>
        </Form>
        </div>
    );
};

export default UpdateCategory;