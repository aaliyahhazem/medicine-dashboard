import React from "react";
import "../../../Style/ManageMedicines.css";
import Table from 'react-bootstrap/Table';
import { Link } from "react-router-dom";
import img3 from "../../../Assets/Pills.jpg";


const ManageMedicines = () => {
    return (
        <div className="manage-medicines p-5">
            <div className="header d-flex justify-content-between mb-5">
                <h3 className="text-center">Manage Medicines</h3>
                <Link className="btn btn-success " to={"add-medicine"}>Add New Medicine +</Link>
            </div>
            <Table striped bordered hover >
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Expiration Date</th>
                        <th>Price</th>
                        <th>Type</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>
                            <img src={img3} alt="" className="image-avatar" />
                        </td>
                        <td>Panadol</td>
                        <td>
                            Panadol Tablets is a mild analgesic most painful conditions.
                        </td>
                        <td>01/06/2024</td>
                        <td>
                            100.00 EGP
                        </td>
                        <td>Normal</td>
                        <td>
                            <Link to={"/"} className="btn btn-sm btn-info"> Show </Link>
                            <Link to={":medicine-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                            <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                        </td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>
                            <img src={img3} alt="" className="image-avatar" />
                        </td>
                        <td>Metformin</td>
                        <td>
                            Metformin lowers blood glucose levels by decreasing glucose.</td>
                        <td>01/01/2025</td>
                        <td>
                            150.50 EGP
                        </td>
                        <td>Private</td>
                        <td>
                            <Link to={"/"} className="btn btn-sm btn-info"> Show </Link>
                            <Link to={":medicine-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                            <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                        </td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>
                            <img src={img3} alt="" className="image-avatar" />
                        </td>
                        <td>Folic Acid</td>
                        <td>
                            Folic acid is a B vitamin. It helps the body make healthy new cells.
                        </td>
                        <td>01/11/2024</td>
                        <td>
                            110.00 EGP
                        </td>
                        <td>Normal</td>
                        <td>
                            <Link to={"/"} className="btn btn-sm btn-info"> Show </Link>
                            <Link to={":medicine-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                            <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                        </td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td>
                            <img src={img3} alt="" className="image-avatar" />
                        </td>
                        <td>Paracetamol</td>
                        <td>
                            Paracetamol is medicine that can help treat pain.
                        </td>
                        <td>01/03/2025</td>
                        <td>
                            65.50 EGP
                        </td>
                        <td>Normal</td>
                        <td>
                            <Link to={"/"} className="btn btn-sm btn-info"> Show </Link>
                            <Link to={":medicine-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                            <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                        </td>
                    </tr>
                    <tr>
                        <td>5</td>
                        <td>
                            <img src={img3} alt="" className="image-avatar" />
                        </td>
                        <td>Lisinopril</td>
                        <td>
                            Lisinopril is a medicine to treat high blood and heart failure.
                        </td>
                        <td>01/06/2024</td>
                        <td>
                            215.00 EGP
                        </td>
                        <td>Private</td>
                        <td>

                            <Link to={"/"} className="btn btn-sm btn-info"> Show </Link>
                            <Link to={":medicine-id"} className="btn btn-sm btn-primary mx-2"> Update </Link>
                            <Link to={":delete"} className="btn btn-sm btn-danger"> Delete </Link>
                        </td>
                    </tr>
                </tbody>
            </Table>
        </div>
    );
};

export default ManageMedicines;





























// import React, { useState, useEffect } from "react";
// import Table from "react-bootstrap/Table";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import { getAuthUser } from "../../../Helper/Storage";

// const ManageMedicines = () => {
//   const auth = getAuthUser();
//   const [medicines, setMedicines] = useState({
//     loading: true,
//     results: [],
//     err: null,
//     reload: 0,
//   });

//   useEffect(() => {
//     setMedicines({ ...medicines, loading: true });
//     axios
//       .get("http://localhost:4000/medicines/search")
//       .then((resp) => {
//         medicines({ ...medicines, results: resp.data, loading: false, err: null });
//       })
//       .catch((err) => {
//         setMedicines({
//           ...medicines,
//           loading: false,
//           err: " something went wrong, please try again later ! ",
//         });
//       });
//   }, [medicines.reload]);

//   const deleteMedicine = (id) => {
//     axios
//       .delete("http://localhost:4000/medicines/search" + id, {
//         headers: {
//           token: auth.token,
//         },
//       })
//       .then((resp) => {
//         setMedicines({ ...medicines, reload: medicines.reload + 1 });
//       })
//       .catch((err) => {});
//   };

//   return (
//     <div className="manage-medicines p-5">
//       <div className="header d-flex justify-content-between mb-5">
//         <h3 className="text-center ">Manage Medicines</h3>
//         <Link to={"add-medicine"} className="btn btn-success">
//           Add New Medicine +
//         </Link>
//       </div>

//       {/* <Alert variant="danger" className="p-2">
//         This is simple alert
//       </Alert>

//       <Alert variant="success" className="p-2">
//         This is simple alert
//       </Alert> */}

//       <Table striped bordered hover>
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Image</th>
//             <th>Name</th>
//             <th>Description</th>
//             <th>Price</th>
//             <th>Expiration_date</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {medicines.results.map((medicine) => (
//             <tr key={medicine.id}>
//               <td>{medicine.id}</td>
//               <td>
//                 <img
//                   src={medicine.image_url}
//                   alt={medicine.Name}
//                   className="image-avatar"
//                 />
//               </td>
//               <td> {medicine.Name} </td>
//               <td>{medicine.Description}</td>
//               <td>{medicine.Price}</td>
//               <td>{medicine.Expiration_date}</td>
//               <td>
//                 <button
//                   className="btn btn-sm btn-danger"
//                   onClick={(e) => {
//                     deleteMedicine(medicine.id);
//                   }}>
//                   Delete
//                 </button>
//                 <Link
//                   to={"" + medicine.id}
//                   className="btn btn-sm btn-primary mx-2">
//                   Update
//                 </Link>
//                 <Link to={"/" + medicine.id} className="btn btn-sm btn-info">
//                   show
//                 </Link>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </Table>
//     </div>
//   );
// };

// export default ManageMedicines;