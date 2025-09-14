import React, { useContext, useEffect, useState } from 'react';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { Card, ListGroup } from 'react-bootstrap';

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [credits, setCredits] = useState(user?.credits || 0);
  const [recentSubmissions, setRecentSubmissions] = useState([]);

  console.log('User object:', user);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Ensure user and token are available
        if (!user || !user.token) {
          console.error('User or token is undefined');
          return;
        }

        const authHeader = { Authorization: `Bearer ${user.token}` };
        console.log('Authorization Header:', authHeader);
		
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [user]);

  return (
    <div>
      <h2>Welcome, {user.email}!</h2>

      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Account Overview</Card.Title>
          <Card.Text>
            Your current credit balance is: <strong>{user.credits}</strong>
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Dashboard;