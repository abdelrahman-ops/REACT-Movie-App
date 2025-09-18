import React, { useState } from "react";
import { Form, Button, InputGroup } from "react-bootstrap";

const SearchBar = ({ onSearch }) => {

  return (
    <Form className="my-4">
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Search and explore..."
        />
        <Button type="submit" variant="warning">Search</Button>
      </InputGroup>
    </Form>
  );
};

export default SearchBar;
