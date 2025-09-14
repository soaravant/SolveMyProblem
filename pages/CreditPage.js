import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';

function CreditPage() {
  const { user } = useContext(AuthContext);
  const [credits, setCredits] = useState(0);
  const [purchaseAmount, setPurchaseAmount] = useState(100);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && user.token) {
      fetchCredits();
    }
  }, [user]);

  const fetchCredits = async () => {
    try {
      const response = await axios.get('/api/users/profile', {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setCredits(response.data.user.credits);
    } catch (error) {
      console.error('Error fetching credits:', error);
      setError('Failed to fetch credits. Please try again.');
    }
  };

  const handlePurchase = async () => {
    try {
      const response = await axios.post(
        '/api/payments/purchase',
        { credits: purchaseAmount },
        {
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );
      setCredits(response.data.credits);
      setError('');
    } catch (error) {
      console.error('Error purchasing credits:', error);
      setError('Failed to purchase credits. Please try again.');
    }
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setPurchaseAmount(isNaN(value) ? 0 : value);
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow-lg">
            <Card.Body>
              <h2 className="text-center mb-4">My Credits</h2>
              <div className="text-center mb-4">
                <h3 className="display-4">{credits}</h3>
                <p className="lead">Available Credits</p>
              </div>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Credit Amount:</Form.Label>
                  <Form.Control
                    type="number"
                    value={purchaseAmount}
                    onChange={handleInputChange}
                    min="1"
                  />
                </Form.Group>
                <Button variant="primary" onClick={handlePurchase} block>
                  Purchase {purchaseAmount} Credits
                </Button>
              </Form>
              {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default CreditPage;