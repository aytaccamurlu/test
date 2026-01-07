import React, { useState, useEffect } from 'react';
import { 
  Container, Typography, Button, Table, TableBody, TableCell, 
  TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent, 
  TextField, DialogActions, Box, IconButton 
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/api';
const Products = () => {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  
  // Backend modeline tam uyumlu başlangıç state'i
  const [form, setForm] = useState({ name: '', price: '', stock: '', category: '', description: '' });

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = () => getProducts().then(res => setProducts(res.data)).catch(err => console.error("Yükleme hatası:", err));

  const handleOpen = (p = null) => {
    if (p) {
      setEditId(p.id);
      setForm({ 
        name: p.name || '', 
        price: p.price || '', 
        stock: p.stock || '', // stockQuantity yerine stock
        category: p.category || '',
        description: p.description || ''
      });
    } else {
      setEditId(null);
      setForm({ name: '', price: '', stock: '', category: '', description: '' });
    }
    setOpen(true);
  };

  const handleSave = async () => {
    try {
      const payload = {
        id: editId,
        name: form.name,
        category: form.category || "Genel",
        price: parseFloat(form.price) || 0,
        stock: parseInt(form.stock) || 0, // Formdaki stock değerini al
        description: form.description || "Açıklama yok"
      };

      if (editId) {
        await updateProduct(editId, payload);
      } else {
        await addProduct(payload);
      }

      setOpen(false);
      loadProducts();
    } catch (error) {
      console.error("HATA DETAYI:", error.response?.data);
      alert("Hata: " + JSON.stringify(error.response?.data));
    }
  };

  // ... (handleDelete aynı)

  return (
    <Container sx={{ mt: 4 }}>
      {/* ... (Başlık ve Ekle butonu aynı) */}
      
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Adı</TableCell>
              <TableCell>Fiyat</TableCell>
              <TableCell>Stok</TableCell>
              <TableCell align="right">İşlem</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map(p => (
              <TableRow key={p.id}>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.price} ₺</TableCell>
                <TableCell>{p.stock}</TableCell> {/* BURASI DÜZELDİ: p.stock */}
                <TableCell align="right">
                  <IconButton onClick={() => handleOpen(p)} color="primary"><Edit /></IconButton>
                  <IconButton onClick={() => handleDelete(p.id)} color="error"><Delete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} disableEnforceFocus disableAutoFocus>
        <DialogTitle>{editId ? "Düzenle" : "Yeni Ekle"}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField 
            label="Adı" 
            fullWidth 
            value={form.name || ''} 
            onChange={e => setForm({...form, name: e.target.value})} 
          />
          <TextField 
            label="Fiyat" 
            type="number" 
            fullWidth 
            value={form.price || ''} 
            onChange={e => setForm({...form, price: e.target.value})} 
          />
          <TextField 
            label="Stok" 
            type="number" 
            fullWidth 
            value={form.stock || ''} // BURASI DÜZELDİ: form.stock
            onChange={e => setForm({...form, stock: e.target.value})} // BURASI DÜZELDİ: stock
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>İptal</Button>
          <Button onClick={handleSave} variant="contained">Kaydet</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Products;