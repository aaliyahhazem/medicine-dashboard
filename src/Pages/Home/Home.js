import React from "react";
import MedicineCard from "../../Components/MedicineCard";
import medicine from "../../Data/Medicine";
import { Form } from "react-bootstrap";
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';

const Home = () => {

    return (

        <div className="medicine-list-container px-5">

            <>
                <Button
                    style={{ marginTop: "15px" }}
                    variant="primary" disabled>
                    <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                    />
                    <span className="visually-hidden">Loading...</span>
                </Button>{' '}
                <Button
                    style={{ marginTop: "15px" }}
                    variant="primary" disabled>
                    <Spinner
                        as="span"
                        animation="grow"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                    />
                    Loading...
                </Button>
            </>

            <Form>
                <Form.Group className="py-3 d-flex">
                    <Form.Control
                        type="text"
                        placeholder="Search Medicine"
                        className="rounded-0"
                    />
                    <button className="btn btn-dark rounded-0">Search</button>
                </Form.Group>
            </Form>

            <div className="row">
                {medicine.map((medicine) => (
                    <div
                        className="col-3 medicine-card-container"
                        key={medicine.id}
                    >
                        <MedicineCard medicine={medicine} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;



