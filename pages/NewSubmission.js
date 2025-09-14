import React, { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { Form, Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function NewSubmission() {
  const { user, setUser } = useContext(AuthContext);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission

    if (!file) {
      alert('Please select a JSON file to upload.');
      return;
    }

    try {
      const authHeader = { Authorization: `Bearer ${user.token}` };

      const formData = new FormData();
      formData.append('title', title);
      formData.append('file', file);

      const response = await axios.post('/api/problem/create', formData, {
        headers: {
          ...authHeader,
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 201) {
        alert('Problem submitted successfully!');
      } else {
        // Handle unexpected status codes
        alert('Failed to submit the problem.');
      }
    } catch (error) {
      console.error('Error submitting problem:', error);
      if (error.response && error.response.data && error.response.data.message) {
        alert(`Failed to submit the problem: ${error.response.data.message}`);
      } else {
        alert('Failed to submit the problem.');
      }
    }
  };

  return (
    <div>
      <h2>New Submission</h2>
      <Card>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formTitle">
              <Form.Label>Problem Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter problem title"
                value={title}
                onChange={handleTitleChange}
                required
              />
            </Form.Group>

            <Form.Group controlId="formFile" className="mt-3">
              <Form.Label>Upload JSON File</Form.Label>
              <Form.Control
                type="file"
                accept=".json"
                onChange={handleFileChange}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="mt-3">
              Submit
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default NewSubmission;