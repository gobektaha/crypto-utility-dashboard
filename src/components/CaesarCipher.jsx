import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  Paper,
  Slider,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  ContentCopy,
  SwapHoriz,
  Favorite,
  FavoriteBorder,
} from '@mui/icons-material';

const CaesarCipher = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [shift, setShift] = useState(3);
  const [isEncrypt, setIsEncrypt] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);

  const caesarCipher = (text, shiftAmount, encrypt) => {
    if (!text) return '';
    
    const actualShift = encrypt ? shiftAmount : -shiftAmount;
    return text
      .split('')
      .map(char => {
        if (char.match(/[a-z]/i)) {
          const code = char.charCodeAt(0);
          const base = code >= 65 && code <= 90 ? 65 : 97;
          return String.fromCharCode(((code - base + actualShift + 26) % 26) + base);
        }
        return char;
      })
      .join('');
  };

  const handleProcess = () => {
    const result = caesarCipher(inputText, shift, isEncrypt);
    setOutputText(result);
  };

  const handleSwap = () => {
    setIsEncrypt(!isEncrypt);
    setInputText(outputText);
    setOutputText(inputText);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  const handleFavorite = () => {
    if (!isFavorited) {
      const favorite = {
        id: Date.now(),
        type: 'caesar',
        input: inputText,
        output: outputText,
        shift: shift,
        isEncrypt: isEncrypt,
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
        Caesar Cipher
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Caesar cipher is one of the simplest and most widely known encryption techniques. 
        It shifts each letter by a fixed number of positions in the alphabet.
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
              placeholder="Enter text to encrypt/decrypt..."
              variant="outlined"
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Output Text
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
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Shift Value: {shift}
            </Typography>
            <Slider
              value={shift}
              onChange={(e, newValue) => setShift(newValue)}
              min={1}
              max={25}
              step={1}
              marks
              valueLabelDisplay="auto"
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
              {isEncrypt ? 'Encrypt' : 'Decrypt'}
            </Button>
            
            <Tooltip title="Swap input/output">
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

export default CaesarCipher;

