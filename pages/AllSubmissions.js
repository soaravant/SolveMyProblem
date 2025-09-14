import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';

function AllSubmissions() {
  const { user } = useContext(AuthContext);
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const response = await axios.get('/api/problem/recent', {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setSubmissions(response.data.submissions);
      } catch (err) {
        setError('Failed to fetch submissions.');
        console.error('Error fetching submissions:', err);
      }
    };

    if (user && user.token) {
      fetchSubmissions();
    }
  }, [user]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/problem/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setSubmissions(submissions.filter((submission) => submission.id !== id));
    } catch (err) {
      setError('Failed to delete submission.');
      console.error('Error deleting submission:', err);
    }
  };

  return (
    <div>
      <h2>My Submissions</h2>
      {error && <p className="text-danger">{error}</p>}
      {submissions.length === 0 ? (
        <p>No submissions found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Submission Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((submission) => (
              <tr key={submission.id}>
                <td>{submission.id}</td>
                <td>{new Date(submission.createdAt).toLocaleString()}</td>
                <td>{submission.status}</td>
                <td>
                  <Link
                    to={`/submissions/${submission.id}`}
                    className="btn btn-sm btn-info mr-2"
                  >
                    View
                  </Link>
                  {submission.status === 'pending' && (
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(submission.id)}
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllSubmissions;