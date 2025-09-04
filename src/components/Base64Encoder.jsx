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
  Alert,
} from '@mui/material';
import {
  ContentCopy,
  SwapHoriz,
  Favorite,
  FavoriteBorder,
} from '@mui/icons-material';

const Base64Encoder = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isEncode, setIsEncode] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);
  const [error, setError] = useState('');

  const base64Encode = (text) => {
    try {
      return btoa(unescape(encodeURIComponent(text)));
    } catch (err) {
      setError('Error encoding text');
      return '';
    }
  };

  const base64Decode = (text) => {
    try {
      setError('');
      return decodeURIComponent(escape(atob(text)));
    } catch (err) {
      setError('Invalid Base64 string');
      return '';
    }
  };

  const handleProcess = () => {
    setError('');
    if (isEncode) {
      const result = base64Encode(inputText);
      setOutputText(result);
    } else {
      const result = base64Decode(inputText);
      setOutputText(result);
    }
  };

  const handleSwap = () => {
    setIsEncode(!isEncode);
    setInputText(outputText);
    setOutputText(inputText);
    setError('');
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  const handleFavorite = () => {
    if (!isFavorited) {
      const favorite = {
        id: Date.now(),
        type: 'base64',
        input: inputText,
        output: outputText,
        isEncode: isEncode,
        timestamp: new Date().toISOString(),
      };
      
      const favorites = JSON.parse(localStorage.getItem('cryptoFavorites') || '[]');
      favorites.push(favorite);
      localStorage.setItem('cryptoFavorites', JSON.stringify(favorites));
      setIsFavorited(true);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Base64 Encoder/Decoder
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format. 
        It's commonly used for encoding data in URLs, email attachments, and other text-based protocols.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              {isEncode ? 'Input Text' : 'Base64 String'}
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={6}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isEncode ? "Enter text to encode..." : "Enter Base64 string to decode..."}
              variant="outlined"
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              {isEncode ? 'Base64 Output' : 'Decoded Text'}
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={6}
              value={outputText}
              placeholder="Result will appear here..."
              variant="outlined"
              InputProps={{
                readOnly: true,
              }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              onClick={handleProcess}
              disabled={!inputText}
            >
              {isEncode ? 'Encode' : 'Decode'}
            </Button>
            
            <Tooltip title="Swap encode/decode">
              <IconButton onClick={handleSwap} disabled={!outputText}>
                <SwapHoriz />
              </IconButton>
            </Tooltip>

            <Tooltip title="Copy output">
              <IconButton onClick={() => handleCopy(outputText)} disabled={!outputText}>
                <ContentCopy />
              </IconButton>
            </Tooltip>

            <Tooltip title={isFavorited ? "Added to favorites" : "Add to favorites"}>
              <IconButton onClick={handleFavorite} disabled={!outputText || isFavorited}>
                {isFavorited ? <Favorite color="error" /> : <FavoriteBorder />}
              </IconButton>
            </Tooltip>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Base64Encoder;

