import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Box, Typography, TextField, Button, Paper, Alert } from '@mui/material';
import { login } from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(formData);
      localStorage.setItem('user', JSON.stringify(res.data.user || res.data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data || "Giriş başarısız!");
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 2 }}>
          <Typography variant="h5" align="center" gutterBottom>Giriş Paneli</Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth label="E-posta" margin="normal"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            <TextField
              fullWidth label="Şifre" type="password" margin="normal"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            <Button fullWidth variant="contained" type="submit" sx={{ mt: 3, py: 1.5 }}>Giriş Yap</Button>
          </form>
          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Hesabınız yok mu? <Link to="/register">Kayıt Ol</Link>
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;