import React from "react";
import "../Style/MedicineCard.css";
import { Link } from "react-router-dom";
import Card from "react-bootstrap/Card";

const MedicineCard = ({ medicine }) => {
  return (
    <Card className="med">

      <Card.Img
        className="card-image"
        variant="top"
        src={medicine.image}
      />

      <Card.Body>

        <Card.Title className="title">
          {medicine.name}
        </Card.Title>

        <Card.Text>
          {medicine.description}
        </Card.Text>

        <Card.Text className="price">
          {medicine.price} EGP
        </Card.Text>

        <Link
          className="btn btn-dark w-100"
          to={`/medicine/${medicine.id}`}
        >
          More Details
        </Link>

      </Card.Body>

    </Card>
  );
};

export default MedicineCard;