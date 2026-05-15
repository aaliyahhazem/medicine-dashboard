import React from "react";
import Table from 'react-bootstrap/Table';
import { Link } from "react-router-dom";


const ManageRequests = () => {
    return(
        <div className="manage-medicines p-5">
            <div className="header d-flex justify-content-between mb-5">
                <h3 className="text-center">Manage Requests</h3>
            </div>
            <Table striped bordered hover >
                <thead>
                <tr>
                    <th>#</th>
                    <th>Patient Email</th>
                    <th>Request ID</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td>1</td>
                    <td>
                        MalakYasser30@gmail.com
                    </td>
                    <td>100254</td>
                    <td>
                        <Link to={""} 
                        style={{backgroundColor:"green", color:"white"}} 
                        className="btn btn-sm mx-2">
                            Accept 
                        </Link>

                        <Link to={""}
                        style={{backgroundColor:"red", color:"white"}} 
                        className="btn btn-sm"> 
                        Decline 
                        </Link>
                    </td>
                </tr>
                <tr>
                    <td>2</td>
                    <td>
                        MarwaElsayed105@gmail.com
                    </td>
                    <td>100255</td>
                    <td>
                        <Link to={""} 
                        style={{backgroundColor:"green", color:"white"}} 
                        className="btn btn-sm mx-2">
                            Accept 
                        </Link>

                        <Link to={""}
                        style={{backgroundColor:"red", color:"white"}} 
                        className="btn btn-sm"> 
                        Decline 
                        </Link>
                    </td>
                </tr>
                <tr>
                    <td>3</td>
                    <td>
                        SelimKhaled00@gmail.com
                    </td>
                    <td>100256</td>
                    <td>
                        <Link to={""} 
                        style={{backgroundColor:"green", color:"white"}} 
                        className="btn btn-sm mx-2">
                            Accept 
                        </Link>

                        <Link to={""}
                        style={{backgroundColor:"red", color:"white"}} 
                        className="btn btn-sm"> 
                        Decline 
                        </Link>
                    </td>
                </tr>
                <tr>
                    <td>4</td>
                    <td>
                        MarwaElsayed105@gmail.com
                    </td>
                    <td>100257</td>
                    <td>
                        <Link to={""} 
                        style={{backgroundColor:"green", color:"white"}} 
                        className="btn btn-sm mx-2">
                            Accept 
                        </Link>

                        <Link to={""}
                        style={{backgroundColor:"red", color:"white"}} 
                        className="btn btn-sm"> 
                        Decline 
                        </Link>
                    </td>
                </tr>
                <tr>
                    <td>5</td>
                    <td>
                        WaelMohamed33@gmail.com
                    </td>
                    <td>100258</td>
                    <td>
                        <Link to={""} 
                        style={{backgroundColor:"green", color:"white"}} 
                        className="btn btn-sm mx-2">
                            Accept 
                        </Link>

                        <Link to={""}
                        style={{backgroundColor:"red", color:"white"}} 
                        className="btn btn-sm"> 
                        Decline 
                        </Link>
                    </td>
                </tr>
                </tbody>
            </Table>
        </div>
    );
};

export default ManageRequests;