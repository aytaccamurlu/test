import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AppBar, Toolbar, Typography, Button, Container, 
  Card, CardContent, Grid, Box, Avatar, Divider,
  IconButton, Tooltip 
} from '@mui/material';
import { 
  DashboardOutlined, 
  SettingsOutlined, 
  LogoutOutlined, 
  AdminPanelSettingsOutlined,
  BusinessOutlined,
  PeopleOutlined
} from '@mui/icons-material';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (!savedUser) {
      navigate('/login');
    } else {
      setUser(savedUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  if (!user) return null;

  const isAdmin = user.role === 'admin' || user.Role === 'admin';

  return (
    <Box sx={{ flexGrow: 1, bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Üst Menü (AppBar) */}
      <AppBar position="static" elevation={0} sx={{ borderBottom: '1px solid #ddd', bgcolor: 'white', color: 'black' }}>
        <Toolbar>
          <DashboardOutlined sx={{ mr: 2, color: '#1976d2' }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Yönetim Paneli
          </Typography>
          
          {isAdmin && (
            <Tooltip title="Sistem Ayarları">
              <IconButton onClick={() => navigate('/settings')} sx={{ mr: 1 }}>
                <SettingsOutlined />
              </IconButton>
            </Tooltip>
          )}
          
          <Button 
            variant="outlined" 
            color="error" 
            size="small"
            startIcon={<LogoutOutlined />}
            onClick={handleLogout}
          >
            Çıkış Yap
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {/* Karşılama Bölümü */}
        <Grid container spacing={3}>
          <Grid size={12}>
            <Card elevation={2} sx={{ borderRadius: 3, p: 1 }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ width: 64, height: 64, bgcolor: '#1976d2' }}>
                  {user.full_name?.charAt(0) || user.FullName?.charAt(0) || 'U'}
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                    Hoş geldin, {user.full_name || user.FullName}!
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {isAdmin ? 'Sistem Yöneticisi yetkisiyle giriş yapıldı.' : 'Bayi paneline hoş geldiniz.'}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* İstatistik Kartları (Örnek) */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ textAlign: 'center', p: 2 }}>
              <BusinessOutlined color="primary" sx={{ fontSize: 40 }} />
              <Typography variant="h6" sx={{ mt: 1 }}>Firmalar</Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>12</Typography>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ textAlign: 'center', p: 2 }}>
              <PeopleOutlined color="secondary" sx={{ fontSize: 40 }} />
              <Typography variant="h6" sx={{ mt: 1 }}>Kullanıcılar</Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>45</Typography>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ textAlign: 'center', p: 2 }}>
              <AdminPanelSettingsOutlined sx={{ fontSize: 40, color: '#4caf50' }} />
              <Typography variant="h6" sx={{ mt: 1 }}>Yetki Seviyesi</Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4caf50' }}>
                {user.role || user.Role}
              </Typography>
            </Card>
          </Grid>
        </Grid>

        {isAdmin && (
          <Box sx={{ mt: 4, p: 3, bgcolor: '#e3f2fd', borderRadius: 3, textAlign: 'center' }}>
            <Typography variant="h6" color="primary" gutterBottom>
              Yönetici Duyurusu
            </Typography>
            <Typography variant="body1">
              Sistem ayarlarını güncellemek için sağ üstteki ayarlar butonunu kullanabilirsiniz.
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Dashboard;