import React, { useState, useEffect } from 'react';
import { 
  Container, List, ListItem, ListItemAvatar, Avatar, 
  ListItemText, Paper, Divider, Typography, CircularProgress, Box 
} from '@mui/material'; // Typography buraya eklendi!
import { Person } from '@mui/icons-material';
import { getCustomers } from '../services/api';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomers()
      .then(res => {
        setCustomers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Müşteri listesi hatası:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
        Müşteri Rehberi
      </Typography>
      
      <Paper elevation={3} sx={{ borderRadius: 2 }}>
        <List>
          {customers.length === 0 ? (
            <ListItem><ListItemText primary="Henüz müşteri bulunamadı." /></ListItem>
          ) : (
            customers.map((c, index) => (
              <React.Fragment key={c.id || index}>
                <ListItem alignItems="flex-start" sx={{ py: 2 }}>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: '#1976d2' }}>
                      <Person />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText 
                    primary={
                      <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>
                        {c.fullName || c.name || "İsimsiz Müşteri"}
                      </Typography>
                    }
                    secondary={
                      <>
                        <Typography component="span" variant="body2" color="text.primary">
                          {c.email}
                        </Typography>
                        {` — ${c.phone || 'Telefon Yok'}`}
                      </>
                    } 
                  />
                </ListItem>
                {index < customers.length - 1 && <Divider variant="inset" component="li" />}
              </React.Fragment>
            ))
          )}
        </List>
      </Paper>
    </Container>
  );
};

export default Customers;