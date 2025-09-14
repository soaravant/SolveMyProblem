import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Container, Row, Col, Card, ListGroup, Alert } from 'react-bootstrap';

function Analytics() {
  const { user } = useContext(AuthContext);
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get('/api/reporting/analytics', {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setAnalytics(response.data.analytics);
      } catch (err) {
        setError('Failed to fetch analytics.');
        console.error('Error fetching analytics:', err);
      }
    };

    if (user && user.token) {
      fetchAnalytics();
    }
  }, [user]);

  if (error) {
    return <Container className="mt-5"><Alert variant="danger">{error}</Alert></Container>;
  }

  if (!analytics) {
    return <Container className="mt-5"><p>Loading...</p></Container>;
  }

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow-lg">
            <Card.Body>
              <h2 className="text-center mb-4">Problem Statistics</h2>
              <ListGroup variant="flush">
                <ListGroup.Item><strong>Total Problems:</strong> {analytics.totalProblems}</ListGroup.Item>
                <ListGroup.Item><strong>Solved Problems:</strong> {analytics.solvedProblems}</ListGroup.Item>
                <ListGroup.Item><strong>Failed Problems:</strong> {analytics.failedProblems}</ListGroup.Item>
                <ListGroup.Item><strong>Pending Problems:</strong> {analytics.pendingProblems}</ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Analytics;