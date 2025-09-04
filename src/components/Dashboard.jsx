import React, { useState } from 'react';
import {
  Container,
  Grid,
  Paper,
  Tabs,
  Tab,
  Box,
  Typography,
} from '@mui/material';
import CaesarCipher from './CaesarCipher';
import Base64Encoder from './Base64Encoder';
import HashGenerator from './HashGenerator';
import PasswordChecker from './PasswordChecker';
import Favorites from './Favorites';

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function Dashboard() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="crypto tools tabs">
            <Tab label="Caesar Cipher" />
            <Tab label="Base64" />
            <Tab label="Hash Generator" />
            <Tab label="Password Checker" />
            <Tab label="Favorites" />
          </Tabs>
        </Box>
        
        <TabPanel value={tabValue} index={0}>
          <CaesarCipher />
        </TabPanel>
        
        <TabPanel value={tabValue} index={1}>
          <Base64Encoder />
        </TabPanel>
        
        <TabPanel value={tabValue} index={2}>
          <HashGenerator />
        </TabPanel>
        
        <TabPanel value={tabValue} index={3}>
          <PasswordChecker />
        </TabPanel>
        
        <TabPanel value={tabValue} index={4}>
          <Favorites />
        </TabPanel>
      </Paper>
    </Container>
  );
}

export default Dashboard;

