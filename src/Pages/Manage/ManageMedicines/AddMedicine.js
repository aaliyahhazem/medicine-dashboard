import React from "react";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const AddMedicine = () => {
    return(
        <div className="login-container" >
        <h1 style={{padding:"15px 0px"}}>Add New Medicine</h1>

        <Form>
        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Medicine Name" />
        </Form.Group>

        <Form.Group className="mb-3">
            <textarea 
            className="form-control" 
            placeholder="Description"
            rows={3}></textarea>
        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Expiration Date" />
        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Price" />
        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Type" />
        </Form.Group>

        <Form.Group className="mb-3">
            <input type="file" className="form-control" />
        </Form.Group>
        <Button style={{backgroundColor:"rgb(5, 37, 54)"}} className="btn btn-dark w-100" variant="primary" type="submit">
            Add New Medicine
        </Button>
        </Form>
        </div>
    );
};

export default AddMedicine; 








































// import React, { useRef, useState } from "react";
// import Button from "react-bootstrap/Button";
// import Form from "react-bootstrap/Form";
// import Alert from "react-bootstrap/Alert";
// import { getAuthUser } from "../../../Helper/Storage";
// import axios from "axios";

// const AddMedicine = () => {
//   const auth = getAuthUser();
//   const [medicine, setMedicines] = useState({
//     Name: "",
//     Description: "",
//     Price:"",
//     Expiration_date:"",
//     err: "",
//     loading: false,
//     success: null,
//   });

//   const createMedicine = (e) => {
//     e.preventDefault();

//     setMedicines({ ...medicine, loading: true });

//     const formData = new FormData();
//     formData.append("name", medicine.Name);
//     formData.append("description", medicine.Description);
   
//     axios
//       .post("http://localhost:4000/medicines/create", formData, {
//         headers: {
//           token: auth.token,
//           "Content-Type": "multipart/form-data",
//         },
//       })
//       .then((resp) => {
//         setMedicines({
//           Name: "",
//           Description: "",
//           Price:"",
//           Expiration_date:"",
//           err: null,
//           loading: false,
//           success: "Medicine Added Successfully !",
//         });
//       })
//       .catch((err) => {
//         setMedicines({
//           ...medicine,
//           loading: false,
//           success: null,
//           err: "Something went wrong, please try again later !",
//         });
//       });
//   };

//   return (
//     <div className="login-container">
//       <h1 style={{margin:"10px"}}>Add New Medicine</h1>

//       {medicine.err && (
//         <Alert variant="danger" className="p-2">
//           {medicine.err}
//         </Alert>
//       )}

//       {medicine.success && (
//         <Alert variant="success" className="p-2">
//           {medicine.success}
//         </Alert>
//       )}

//       <Form onSubmit={createMedicine}>
//         <Form.Group className="mb-3">
//           <Form.Control
//             value={medicine.Name}
//             onChange={(e) => setMedicines({ ...medicine, name: e.target.value })}
//             type="text"
//             required
//             placeholder="Medicine Name"
//           />
//         </Form.Group>

//         <Form.Group className="mb-3">
//           <textarea
//             className="form-control"
//             placeholder="Description"
//             value={medicine.Description}
//             required
//             onChange={(e) =>
//               setMedicines({ ...medicine, description: e.target.value })
//             }
//             rows={3}></textarea>
//         </Form.Group>

//         <Form.Group className="mb-3">
//           <Form.Control
//             value={medicine.Price}
//             onChange={(e) => setMedicines({ ...medicine, name: e.target.value })}
//             type="text"
//             required
//             placeholder="Medicine Price"
//           />
//         </Form.Group>

//         <Form.Group className="mb-3">
//           <Form.Control
//             value={medicine.Expiration_date}
//             onChange={(e) => setMedicines({ ...medicine, name: e.target.value })}
//             type="text"
//             required
//             placeholder="Medicine Expiration_date"
//           />
//         </Form.Group>
    

//         <Button className="btn btn-dark w-100" variant="primary" type="submit">
//           Add New Medicine
//         </Button>
//       </Form>
//     </div>
//   );
// };

// export default AddMedicine;
