import React, { useState, useEffect } from 'react';
import { 
  Container, Typography, Grid, Card, CardContent, Chip, 
  Button, Box, IconButton, Dialog, DialogTitle, DialogContent, 
  TextField, DialogActions, MenuItem 
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { getOrders, addOrder, updateOrder, deleteOrder, getCustomers } from '../services/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ 
    customerId: '', 
    customerName: '', 
    totalAmount: '', 
    status: 'Pending'
  });

  useEffect(() => { 
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [ordRes, custRes] = await Promise.all([getOrders(), getCustomers()]);
      setOrders(ordRes.data);
      setCustomers(custRes.data);
    } catch (err) {
      console.error("Veri çekme hatası:", err);
    }
  };

  const handleOpen = (order = null) => {
    if (order) {
      // C# modelindeki küçük 'id' alanını alıyoruz
      setEditId(order.id);
      setForm({ 
        customerId: order.customerId || '',
        customerName: order.customerName || '', 
        totalAmount: order.totalAmount || '', 
        status: order.status || 'Pending'
      });
    } else {
      setEditId(null);
      setForm({ customerId: '', customerName: '', totalAmount: '', status: 'Pending' });
    }
    setOpen(true);
  };

  const handleSave = async () => {
    // C# modelindeki Order sınıfıyla %100 uyumlu payload
    const payload = {
      id: editId, 
      customerId: form.customerId,
      customerName: form.customerName,
      orderNumber: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      orderDate: new Date().toISOString(),
      items: [], // List<OrderItem> items = new() için boş dizi
      totalAmount: parseFloat(form.totalAmount) || 0
    };

    try {
      if (editId) {
        await updateOrder(editId, payload);
      } else {
        await addOrder(payload);
      }
      setOpen(false);
      loadData();
    } catch (err) {
      console.error("Kayıt hatası:", err.response?.data);
      alert(err.response?.status === 404 ? "Hata: Sunucu bu ID'yi bulamadı. Backend'i kontrol et." : "İşlem başarısız.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Silmek istediğinize emin misiniz?")) {
      try {
        await deleteOrder(id);
        loadData();
      } catch (err) {
        console.error("Silme hatası:", err);
      }
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>Siparişler</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>Yeni Sipariş</Button>
      </Box>

      <Grid container spacing={3}>
        {orders.map((order) => (
          // Grid v2 yerine standart Grid yapısına döndük (xs={12} vb.)
          <Grid item key={order.id} xs={12} md={6} lg={4}>
            <Card variant="outlined">
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6">#{order.orderNumber || '0000'}</Typography>
                  <Box>
                    <IconButton size="small" onClick={() => handleOpen(order)} color="primary"><Edit /></IconButton>
                    <IconButton size="small" onClick={() => handleDelete(order.id)} color="error"><Delete /></IconButton>
                  </Box>
                </Box>
                <Typography color="textSecondary">Müşteri: {order.customerName}</Typography>
                <Typography variant="h5" sx={{ mt: 1, fontWeight: 'bold' }}>{order.totalAmount} ₺</Typography>
                <Typography variant="caption" display="block">Tarih: {new Date(order.orderDate).toLocaleDateString()}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{editId ? "Siparişi Düzenle" : "Yeni Sipariş"}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            select
            label="Müşteri Seçin"
            fullWidth
            value={form.customerId}
            onChange={(e) => {
              const selected = customers.find(c => c.id === e.target.value);
              setForm({ ...form, customerId: e.target.value, customerName: selected?.fullName || '' });
            }}
          >
            {customers.map((c) => (
              <MenuItem key={c.id} value={c.id}>{c.fullName}</MenuItem>
            ))}
          </TextField>
          <TextField 
            label="Toplam Tutar" 
            type="number" 
            fullWidth 
            value={form.totalAmount} 
            onChange={(e) => setForm({ ...form, totalAmount: e.target.value })} 
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>İptal</Button>
          <Button onClick={handleSave} variant="contained" color="primary">Kaydet</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Orders;