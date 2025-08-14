import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserDashboard = () => {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProgress = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await axios.get('http://localhost:1000/progress', {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log(res.data);
        setProgress(res.data);
      } catch (err) {
        console.error('Error fetching progress:', err);
        setError('Failed to load progress data');
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  // Helper function to calculate progress
  const calculateProgress = (correct, wrong) => {
    const total = Number(correct) + Number(wrong);
    return total > 0 ? ((correct / total) * 100).toFixed(2) : '0.00';
  };

  if (loading) return <p>Loading your progress...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className="user-dashboard">
      <h1>Your Quiz Progress</h1>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Correct Answers</th>
            <th>Wrong Answers</th>
            <th>Progress (%)</th>
          </tr>
        </thead>
        <tbody>
          {progress.length > 0 ? (
            progress.map((item) => (
              <tr key={item._id}>
                <td>{item.category}</td>
                <td>{item.correctAnswers}</td>
                <td>{item.wrongAnswers}</td>
                <td>{calculateProgress(item.correctAnswers, item.wrongAnswers)}%</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center' }}>
                No quiz attempts found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserDashboard;
