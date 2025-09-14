import React, { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import { Container, Row, Col, Card } from 'react-bootstrap';

const LoginPage = () => {
  const { handleGoogleLoginSuccess } = useContext(AuthContext);

  return (
    <Container className="d-flex justify-content-center align-items-center">
      <Row>
        <Col>
          <Card className="shadow-lg text-center">
            <Card.Body>
              <h2 className="mb-4">Login to solveMyProblem</h2>
              <div className="d-flex justify-content-center">
                <GoogleLogin
                  onSuccess={handleGoogleLoginSuccess}
                  onError={() => {
                    console.log('Login Failed');
                  }}
                  text="Sign in with Google"
                />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;