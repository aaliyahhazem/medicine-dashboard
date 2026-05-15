import React from "react";
import "../../../Style/ManageMedicines.css";
import Table from 'react-bootstrap/Table';
import { Link } from "react-router-dom";

const ManagePatients = () => {
    return(
        <div className="manage-medicines p-5">
            <div className="header d-flex justify-content-between mb-5">
                <h3 className="text-center">Manage Patients</h3>
                <Link className="btn btn-success " to={"add-user"}>Add New Patient +</Link>
            </div>
            <Table striped bordered hover >
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Email</th>
                    <th>Password</th>
                    <th>Gender</th>
                    <th>Age</th>
                    <th>Phone Number</th>
                    <th>User Type</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>LailaMohamed65@gmail.com</td>
                    <td>123123</td>
                    <td>Female</td>
                    <td>42</td>
                    <td>01115652399</td>
                    <td>Admin</td>
                    <td>
                        <Link  to ={"/"} className="btn btn-sm btn-info"> Show </Link>
                        <Link to={":user-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                        <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>AhmedGamal__@gmail.com</td>
                    <td>2352123</td>
                    <td>Male</td>
                    <td>28</td>
                    <td>01113669321</td>
                    <td>Admin</td>
                    <td>
                        <Link  to ={"/"} className="btn btn-sm btn-info"> Show </Link>
                        <Link to={":user-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                        <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                    </td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>WaelMohamed33@gmail.com</td>
                    <td>000000</td>
                    <td>Male</td>
                    <td>16</td>
                    <td>01215153622</td>
                    <td>Patient</td>
                    <td>
                        <Link  to ={"/"} className="btn btn-sm btn-info"> Show </Link>
                        <Link to={":user-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                        <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                    </td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>MarwaElsayed105@gmail.com</td>
                    <td>655423</td>
                    <td>Female</td>
                    <td>25</td>
                    <td>01001832115</td>
                    <td>Patient</td>
                    <td>
                        <Link  to ={"/"} className="btn btn-sm btn-info"> Show </Link>
                        <Link to={":user-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                        <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                    </td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>MalakYasser30@gmail.com</td>
                    <td>454545</td>
                    <td>Female</td>
                    <td>3</td>
                    <td>01101125515</td>
                    <td>Patient</td>
                    <td>
                        <Link  to ={"/"} className="btn btn-sm btn-info"> Show </Link>
                        <Link to={":user-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                        <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                    </td>
                  </tr>
                  <tr>
                    <td>6</td>
                    <td>SelimKhaled00@gmail.com</td>
                    <td>123456</td>
                    <td>Male</td>
                    <td>40</td>
                    <td>01225611256</td>
                    <td>Patient</td>
                    <td>
                        <Link  to ={"/"} className="btn btn-sm btn-info"> Show </Link>
                        <Link to={":user-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                        <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                    </td>
                  </tr>
                </tbody>
            </Table>
        </div>
    );
};

export default ManagePatients;