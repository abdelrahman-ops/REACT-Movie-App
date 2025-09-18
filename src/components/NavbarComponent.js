import React from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

const NavbarComponent = () => {
    return (
        <Navbar bg="warning" expand="lg">
            <Container>
                <Navbar.Brand as={Link} to="/">Movie App</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbar-nav" />
                <Navbar.Collapse id="navbar-nav">
                <Nav className="ms-auto align-items-center">
                    <NavDropdown title="En" id="language-dropdown">
                    <NavDropdown.Item>English</NavDropdown.Item>
                    <NavDropdown.Item>Arabic</NavDropdown.Item>
                    <NavDropdown.Item>French</NavDropdown.Item>
                    </NavDropdown>
                    <Nav.Link as={Link} to="/watchlist">
                    <FaHeart className="me-1 text-black" /> Watchlist
                    </Nav.Link>
                </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavbarComponent;
