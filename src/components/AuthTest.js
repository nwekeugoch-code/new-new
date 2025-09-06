import React, { useState } from 'react';
import { Button, TextField, Box, Typography, Alert } from '@mui/material';
import { authService } from '../services';

function AuthTest() {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('testpassword123');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const testSignUp = async () => {
    setLoading(true);
    setError('');
    setResult('');
    
    try {
      console.log('Testing sign up with:', { email, password: '***' });
      const response = await authService.signUp(email, password, {
        fullName: 'Test User',
        organization: 'Test Org',
        role: 'assessor'
      });
      console.log('Sign up result:', response);
      setResult(`Sign up successful: ${JSON.stringify(response, null, 2)}`);
    } catch (err) {
      console.error('Sign up test error:', err);
      setError(`Sign up failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testSignIn = async () => {
    setLoading(true);
    setError('');
    setResult('');
    
    try {
      console.log('Testing sign in with:', { email, password: '***' });
      const response = await authService.signIn(email, password);
      console.log('Sign in result:', response);
      setResult(`Sign in successful: ${JSON.stringify(response, null, 2)}`);
    } catch (err) {
      console.error('Sign in test error:', err);
      setError(`Sign in failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testGetUser = async () => {
    setLoading(true);
    setError('');
    setResult('');
    
    try {
      console.log('Testing get current user...');
      const user = await authService.getCurrentUser();
      setResult(`Current user: ${JSON.stringify(user, null, 2)}`);
    } catch (err) {
      console.error('Get user test error:', err);
      setError(`Get user failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testConnection = async () => {
    setLoading(true);
    setError('');
    setResult('');
    
    try {
      console.log('Testing Supabase connection...');
      const { supabase } = await import('../config/supabase');
      const url = process.env.REACT_APP_SUPABASE_URL;
      const key = process.env.REACT_APP_SUPABASE_ANON_KEY;
      
      setResult(`Supabase Config:\nURL: ${url ? 'Set' : 'Missing'}\nKey: ${key ? 'Set (length: ' + key.length + ')' : 'Missing'}\nClient: ${supabase ? 'Created' : 'Failed'}`);
     } catch (err) {
       console.error('Connection test error:', err);
       setError(`Connection test failed: ${err.message}`);
     } finally {
       setLoading(false);
     }
   };

  return (
    <Box sx={{ p: 3, maxWidth: 600 }}>
      <Typography variant="h4" gutterBottom>
        Authentication Test
      </Typography>
      
      <Box sx={{ mb: 2 }}>
        <TextField
          fullWidth
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ mb: 1 }}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Box>
      
      <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Button 
          variant="contained" 
          onClick={testSignUp}
          disabled={loading}
        >
          Test Sign Up
        </Button>
        <Button 
          variant="contained" 
          onClick={testSignIn}
          disabled={loading}
        >
          Test Sign In
        </Button>
        <Button 
          variant="contained" 
          onClick={testGetUser}
          disabled={loading}
        >
          Test Get User
        </Button>
        <Button 
          variant="outlined" 
          onClick={testConnection}
          disabled={loading}
        >
          Test Connection
        </Button>
      </Box>
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      
      {result && (
        <Alert severity="success" sx={{ mb: 2 }}>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '12px' }}>
            {result}
          </pre>
        </Alert>
      )}
      
      <Typography variant="body2" color="text.secondary">
        Open browser console to see detailed logs.
      </Typography>
    </Box>
  );
}

export default AuthTest;