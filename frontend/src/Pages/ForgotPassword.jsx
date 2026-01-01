import React, { useState, useContext } from "react";
import { Container, Row, Col, Form, FormGroup, Button,Input, Alert } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import "../styles/ForgotPassword.css";
import { AuthContext } from "../context/AuthContext";
import { BASE_URL } from "../utils/config";

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [alertType, setAlertType] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${BASE_URL}/users/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setAlertType('success');
      } else {
        setMessage(data.message || 'Error sending reset email');
        setAlertType('danger');
      }
    } catch (err) {
      console.error(err);
      setMessage('Server error. Please try again later.');
      setAlertType('danger');
    }
  };

  return (
    <div className="forgot-password">
      <h2>Forgot Password</h2>
      {message && <Alert color={alertType}>{message}</Alert>}
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <label>Email</label>
          <Input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </FormGroup>
        <Button type="submit">Send Reset Link</Button>
      </Form>
    </div>
  );
};

export default ForgotPassword;
