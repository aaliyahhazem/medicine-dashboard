import React from "react";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import ManageMedicines from "./ManageMedicines/ManageMedicines";
import ManageCategories from "./ManageCategories/ManageCategories";
import ManagePatients from "./ManagePatients/ManagePatients";
import ManageRequests from "./ManageRequests/ManageRequests";
const Manage = () => {
    return(
        <Tabs
        defaultActiveKey="medicines"
        id="uncontrolled-tab-example"
        className="mb-3"
        >
            <Tab eventKey="medicines" title="Manage Medicines">
                <ManageMedicines />
            </Tab>
            <Tab eventKey="categories" title="Manage Categories">
                <ManageCategories />
            </Tab>
            <Tab eventKey="patients" title="Manage Patients" >
                <ManagePatients />
            </Tab>
            <Tab eventKey="requests" title="Manage Requests" >
                <ManageRequests />
            </Tab>
        </Tabs>
    );
};

export default Manage;