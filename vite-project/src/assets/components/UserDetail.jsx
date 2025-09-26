import React from "react";
import { Card, Container, Row, Col } from "react-bootstrap";


const UserDetail = () => {
  const oneuser = JSON.parse(localStorage.getItem("user"))
  console.log(oneuser)
  return (
   
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow-lg rounded-4">
            {oneuser?(
              <>
              <Card.Body>
              <h2 className="text-center mb-4">User Information</h2>
              <hr />
              <p><strong>Name:</strong>{oneuser.name}</p>
              <p><strong>Email:</strong>{oneuser.email}</p>
              <p><strong>Phone:</strong>{oneuser.phone}</p>
              <p><strong>City:</strong>{oneuser.city}</p>
              <p><strong>Password:</strong>{oneuser.password}</p>
            </Card.Body>
              </>
            ):(
              <>
              <p>No user!</p>
              </>
            )}
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default UserDetail;


