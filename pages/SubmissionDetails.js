import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { useParams } from 'react-router-dom';

function SubmissionDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [submission, setSubmission] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const response = await axios.get(`/api/problem/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setSubmission(response.data.problem);
      } catch (err) {
        setError('Failed to fetch submission details.');
        console.error('Error fetching submission details:', err);
      }
    };

    if (user && user.token) {
      fetchSubmission();
    }
  }, [user, id]);

  if (error) {
    return <p className="text-danger">{error}</p>;
  }

  if (!submission) {
    return <p>Loading submission details...</p>;
  }

  return (
    <div>
      <h2>Submission Details</h2>
      <p><strong>ID:</strong> {submission.id}</p>
      <p><strong>Title:</strong> {submission.title}</p>
      <p><strong>Status:</strong> {submission.status}</p>
      <p><strong>Created At:</strong> {new Date(submission.createdAt).toLocaleString()}</p>
      <h3>Data:</h3>
      <pre>{JSON.stringify(submission.data, null, 2)}</pre>
      {submission.solution && (
        <>
          <h3>Solution:</h3>
          <pre>{JSON.stringify(submission.solution, null, 2)}</pre>
        </>
      )}
    </div>
  );
}

export default SubmissionDetails;