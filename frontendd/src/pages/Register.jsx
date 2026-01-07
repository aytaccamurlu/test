import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Container, Box, Typography, TextField, Button, 
  Paper, Alert, InputAdornment, IconButton, Grid // Grid'i buradan alıyoruz
} from '@mui/material';
import { 
  PersonAddOutlined, EmailOutlined, LockOutlined, 
  AccountCircleOutlined, Visibility, VisibilityOff 
} from '@mui/icons-material';
import { register } from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({ full_name: '', email: '', password: '', role: 'dealer' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(''); // Hata mesajını temizle
    try {
      await register(formData);
      alert("Kayıt Başarılı!");
      navigate('/login');
    } catch (err) {
      console.error("Detaylı Hata:", err);
      setError(err.response?.data || "Kayıt sırasında bir hata oluştu.");
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={6} sx={{ p: 4, width: '100%', borderRadius: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <PersonAddOutlined color="primary" sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h5">Yeni Hesap Oluştur</Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={handleRegister}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth label="Ad Soyad" required
                  autoComplete="name"
                  onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                  InputProps={{
                    startAdornment: (<InputAdornment position="start"><AccountCircleOutlined /></InputAdornment>),
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth label="E-posta" type="email" required
                  autoComplete="email"
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  InputProps={{
                    startAdornment: (<InputAdornment position="start"><EmailOutlined /></InputAdornment>),
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth label="Şifre" required
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  InputProps={{
                    startAdornment: (<InputAdornment position="start"><LockOutlined /></InputAdornment>),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
            </Grid>
            <Button fullWidth variant="contained" type="submit" sx={{ mt: 4, py: 1.5 }}>
              Kayıt Ol
            </Button>
          </form>
          <Typography variant="body2" align="center" sx={{ mt: 3 }}>
            Zaten hesabınız var mı? <Link to="/login" style={{ color: '#1976d2', fontWeight: 'bold' }}>Giriş Yap</Link>
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};

export default Register;