import React from "react";
import "../Style/Header.css";
import image from "../Assets/favicon.ico";
import { Link } from "react-router-dom";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Container from 'react-bootstrap/Container';

const Header = () => {

    return(
        <>
            <Navbar bg="dark" variant="dark">
              <Container className="header">

                  <Navbar.Brand>
                    <Link className ="nav-link" to = {"/"}> 
                      <div className="logo">
                        <img src={image} alt="Logo">
                        </img>
                      </div>
                    </Link>
                  </Navbar.Brand>

                  <Nav className="me-auto">
                    <Link className ="nav-link" to = {"/"}> Medicine</Link>
                    <Link className ="nav-link" to = {"/manage"}> Manage</Link>
                    <Link className ="nav-link" to = {"/login"}> Login </Link>
                    <Link className ="nav-link" to = {"/register"}> Register </Link>
                  </Nav>

                  <Nav>
                    <NavDropdown title="User Name">
                      <NavDropdown.Item >Logout</NavDropdown.Item>
                    </NavDropdown>
                  </Nav>
              </Container>
            </Navbar>
        </>
    );
};

export default Header;