import React from "react";
import Table from 'react-bootstrap/Table';
import { Link } from "react-router-dom";

const ManageCategories = () => {
    return(
<div className="manage-categories p-5">
            <div className="header d-flex justify-content-between mb-5">
                <h3 className="text-center">Manage Categories</h3>
                <Link className="btn btn-success " to={"add-category"}>Add New Category +</Link>
            </div>
            <Table striped bordered hover >
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>    
                    <td>Pain Killers</td>
                    <td>
                    They are often recommended for managing mild to moderate pain.
                    </td>
                    <td>
                        <Link  to ={"/"} className="btn btn-sm btn-info"> Show </Link>
                        <Link to={":category-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                        <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                    </td>
                    </tr>
                  <tr>
                    <td>2</td>    
                    <td>Antibiotics</td>
                    <td>
                    Antibiotics are medicines that fight bacterial infections in people and animals.
                    </td>
                    <td>
                        <Link  to ={"/"} className="btn btn-sm btn-info"> Show </Link>
                        <Link to={":category-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                        <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                    </td>
                    </tr>
                </tbody>
            </Table>
        </div>
    );
};

export default ManageCategories;