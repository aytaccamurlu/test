import React, { useState, useEffect } from 'react';
import { getSettings, saveSettings } from '../services/api';
import { Container, TextField, Button, Table, TableBody, TableCell, TableHead, TableRow, Paper, Typography, Box } from '@mui/material';

const Settings = () => {
  const [settingsList, setSettingsList] = useState([]);
  const [activeSettings, setActiveSettings] = useState({ companyName: '', taxInfo: '', currency: 'TRY' });

  useEffect(() => { loadSettings(); }, []);

  const loadSettings = async () => {
    const res = await getSettings();
    setSettingsList(Array.isArray(res.data) ? res.data : [res.data]);
  };

  const handleSave = async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const role = user.role || user.Role || 'admin';
    const payload = { ...activeSettings, userRole: role, UserRole: role };

    try {
      await saveSettings(payload);
      alert("Başarıyla Kaydedildi!");
      loadSettings();
    } catch (err) { alert("Kayıt Hatası!"); }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Sistem Ayarları</Typography>
      <Paper sx={{ p: 3, mb: 4 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField label="Firma Adı" value={activeSettings.companyName} onChange={e => setActiveSettings({...activeSettings, companyName: e.target.value})} />
          <TextField label="Vergi No" value={activeSettings.taxInfo} onChange={e => setActiveSettings({...activeSettings, taxInfo: e.target.value})} />
          <Button variant="contained" onClick={handleSave}>Kaydet</Button>
        </Box>
      </Paper>

      <Typography variant="h6">Kayıtlı Firmalar</Typography>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Firma Adı</TableCell>
              <TableCell>Vergi Bilgisi</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {settingsList.map((row, i) => (
              <TableRow key={i}>
                <TableCell>{row.companyName}</TableCell>
                <TableCell>{row.taxInfo}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
};

export default Settings;