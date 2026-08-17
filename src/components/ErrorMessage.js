import React from 'react';
import { Container, Button } from 'react-bootstrap';

const ErrorMessage = ({ message, retry }) => (
  <Container className="text-center py-5">
    <div className="text-danger mb-4" style={{ fontSize: '1.5rem' }}>
      ⚠ {message || "Something went wrong while fetching data."}
    </div>
    {retry && (
      <Button variant="outline-success" onClick={retry}>
        Try Again
      </Button>
    )}
  </Container>
);

export default ErrorMessage;
