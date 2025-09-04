import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  Paper,
  IconButton,
  Tooltip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  ContentCopy,
  Favorite,
  FavoriteBorder,
} from '@mui/icons-material';
import CryptoJS from 'crypto-js';

const HashGenerator = () => {
  const [inputText, setInputText] = useState('');
  const [outputHash, setOutputHash] = useState('');
  const [hashType, setHashType] = useState('MD5');
  const [isFavorited, setIsFavorited] = useState(false);

  const generateHash = (text, type) => {
    if (!text) return '';
    
    switch (type) {
      case 'MD5':
        return CryptoJS.MD5(text).toString();
      case 'SHA1':
        return CryptoJS.SHA1(text).toString();
      case 'SHA256':
        return CryptoJS.SHA256(text).toString();
      case 'SHA512':
        return CryptoJS.SHA512(text).toString();
      case 'SHA3':
        return CryptoJS.SHA3(text).toString();
      default:
        return '';
    }
  };

  const handleGenerate = () => {
    const hash = generateHash(inputText, hashType);
    setOutputHash(hash);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  const handleFavorite = () => {
    if (!isFavorited) {
      const favorite = {
        id: Date.now(),
        type: 'hash',
        input: inputText,
        output: outputHash,
        hashType: hashType,
        timestamp: new Date().toISOString(),
      };
      
      const favorites = JSON.parse(localStorage.getItem('cryptoFavorites') || '[]');
      favorites.push(favorite);
      localStorage.setItem('cryptoFavorites', JSON.stringify(favorites));
      setIsFavorited(true);
    }
  };

  const hashTypes = [
    { value: 'MD5', label: 'MD5' },
    { value: 'SHA1', label: 'SHA-1' },
    { value: 'SHA256', label: 'SHA-256' },
    { value: 'SHA512', label: 'SHA-512' },
    { value: 'SHA3', label: 'SHA-3' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Hash Generator
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Generate cryptographic hash values for your text using various algorithms. 
        Hash functions are one-way functions that produce a fixed-size output from any input.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Input Text
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={6}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter text to hash..."
              variant="outlined"
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Hash Output
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={6}
              value={outputHash}
              placeholder="Hash will appear here..."
              variant="outlined"
              InputProps={{
                readOnly: true,
              }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Hash Algorithm
            </Typography>
            <FormControl fullWidth>
              <InputLabel>Algorithm</InputLabel>
              <Select
                value={hashType}
                label="Algorithm"
                onChange={(e) => setHashType(e.target.value)}
              >
                {hashTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Hash Information
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Algorithm:</strong> {hashType}<br />
              <strong>Output Length:</strong> {outputHash.length} characters<br />
              <strong>Type:</strong> {hashType === 'MD5' ? '128-bit' : 
                                   hashType === 'SHA1' ? '160-bit' :
                                   hashType === 'SHA256' ? '256-bit' :
                                   hashType === 'SHA512' ? '512-bit' : 'Variable'}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              onClick={handleGenerate}
              disabled={!inputText}
            >
              Generate Hash
            </Button>

            <Tooltip title="Copy hash">
              <IconButton onClick={() => handleCopy(outputHash)} disabled={!outputHash}>
                <ContentCopy />
              </IconButton>
            </Tooltip>

            <Tooltip title={isFavorited ? "Added to favorites" : "Add to favorites"}>
              <IconButton onClick={handleFavorite} disabled={!outputHash || isFavorited}>
                {isFavorited ? <Favorite color="error" /> : <FavoriteBorder />}
              </IconButton>
            </Tooltip>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default HashGenerator;

