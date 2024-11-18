import React from "react";
import { Button } from "react-bootstrap";
import "../../assets/styles/styles_functionalbtns.css";

const ImportButton = ({ onClick, disabled }) => {
  return (
    <Button className="functional-btn" onClick={onClick} disabled={disabled}>
      Import
    </Button>
  );
};

export default ImportButton;
