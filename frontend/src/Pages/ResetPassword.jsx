import React, { useState } from 'react';
import { Form, FormGroup, Button, Input, Alert } from 'reactstrap';
import { useParams, useNavigate } from 'react-router-dom';
import "../styles/ResetPassword.css";
import { BASE_URL } from "../utils/config";

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const { token } = useParams();
  const navigate = useNavigate();
  const [alertType, setAlertType] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${BASE_URL}/users/reset-password/${token}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setAlertType('success');
        setTimeout(() => {
          navigate('/login');
        }, 2000); 
      } else {
        setMessage(data.message || 'Error resetting password');
        setAlertType('danger');
      }
    } catch (err) {
      console.error(err);
      setMessage('Server error. Please try again later.');
      setAlertType('danger');
    }
  };

  return (
    <div className="reset-password">
      <h2>Reset Password</h2>
      {message && <Alert color={alertType}>{message}</Alert>}
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <label>New Password</label>
          <Input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </FormGroup>
        <Button type="submit">Reset Password</Button>
      </Form>
    </div>
  );
};

export default ResetPassword;
