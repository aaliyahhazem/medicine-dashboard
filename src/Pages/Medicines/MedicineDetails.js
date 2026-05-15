import React from "react";
import "../../Style/MedicineDetails.css";
import { Link, useParams } from "react-router-dom";
import medicine from "../../Data/Medicine";

const MedsDetails = () => {

    const { id } = useParams();

    const selectedMedicine = medicine.find(
        (m) => m.id === Number(id)
    );

    if (!selectedMedicine) {
        return <h2>Medicine not found</h2>;
    }

    return (
        <div className="medicine-details-container p-5">

            {/* MEDICINE DETAILS */}
            <div className="row">
                <div className="col-3">
                    <img
                        className="medicine-image"
                        src={selectedMedicine.image}
                        alt="medicine-img"
                    />
                </div>

                <div className="col-9">
                    <h3>{selectedMedicine.name}</h3>

                    <div className="category">
                        Category: Pain Killers
                    </div>

                    <p>
                        {selectedMedicine.description}
                    </p>

                    <div className="med-type">Medicine Type: Normal</div>

                    <div className="exp-date">
                        Expiration Date: 01/06/2024
                    </div>

                    <div className="detailed-price">
                        Price: {selectedMedicine.price}.00 EGP
                    </div>

                    <Link
                        className="btn btn-dark w-100"
                        to={"/request-medicine"}
                    >
                        Request
                    </Link>

                </div>
            </div>

            {/* REVIEWS */}
            <hr />

            <div className="reviews-container">
                <h5 className="text-center bg-dark text-white">
                    Medicine Reviews
                </h5>

                <p>Effective, fast and powerful medication.</p>
                <p>Reliable and works quickly for pain relief.</p>
                <p>Highly recommended for fast recovery.</p>
            </div>

        </div>
    );
};

export default MedsDetails;