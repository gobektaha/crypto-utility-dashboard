import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Chip,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Delete,
  ContentCopy,
  Security,
  Code,
  Lock,
  CheckCircle,
} from '@mui/icons-material';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    const savedFavorites = JSON.parse(localStorage.getItem('cryptoFavorites') || '[]');
    setFavorites(savedFavorites);
  };

  const deleteFavorite = (id) => {
    const updatedFavorites = favorites.filter(fav => fav.id !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem('cryptoFavorites', JSON.stringify(updatedFavorites));
    setDeleteDialog({ open: false, id: null });
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'caesar':
        return <Lock />;
      case 'base64':
        return <Code />;
      case 'hash':
        return <Security />;
      default:
        return <CheckCircle />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'caesar':
        return 'primary';
      case 'base64':
        return 'secondary';
      case 'hash':
        return 'success';
      default:
        return 'default';
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const clearAllFavorites = () => {
    setFavorites([]);
    localStorage.setItem('cryptoFavorites', JSON.stringify([]));
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Favorites
        </Typography>
        {favorites.length > 0 && (
          <Button
            variant="outlined"
            color="error"
            onClick={clearAllFavorites}
          >
            Clear All
          </Button>
        )}
      </Box>

      <Typography variant="body1" color="text.secondary" paragraph>
        Your saved encryption results and hash values. Click on any item to copy the result to clipboard.
      </Typography>

      {favorites.length === 0 ? (
        <Alert severity="info">
          No favorites yet. Use the encryption tools above and click the heart icon to save your results.
        </Alert>
      ) : (
        <Grid container spacing={2}>
          {favorites.map((favorite) => (
            <Grid item xs={12} md={6} lg={4} key={favorite.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    {getTypeIcon(favorite.type)}
                    <Typography variant="h6" sx={{ ml: 1 }}>
                      {favorite.type === 'caesar' && 'Caesar Cipher'}
                      {favorite.type === 'base64' && 'Base64'}
                      {favorite.type === 'hash' && 'Hash Generator'}
                    </Typography>
                  </Box>

                  <Chip
                    label={favorite.type}
                    color={getTypeColor(favorite.type)}
                    size="small"
                    sx={{ mb: 2 }}
                  />

                  {favorite.type === 'caesar' && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Shift: {favorite.shift} | {favorite.isEncrypt ? 'Encrypted' : 'Decrypted'}
                    </Typography>
                  )}

                  {favorite.type === 'base64' && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {favorite.isEncode ? 'Encoded' : 'Decoded'}
                    </Typography>
                  )}

                  {favorite.type === 'hash' && (
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Algorithm: {favorite.hashType}
                    </Typography>
                  )}

                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Input:</strong> {favorite.input.substring(0, 50)}
                    {favorite.input.length > 50 && '...'}
                  </Typography>

                  <Typography variant="body2" sx={{ mb: 2 }}>
                    <strong>Output:</strong> {favorite.output.substring(0, 50)}
                    {favorite.output.length > 50 && '...'}
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    {formatDate(favorite.timestamp)}
                  </Typography>
                </CardContent>

                <CardActions>
                  <Button
                    size="small"
                    startIcon={<ContentCopy />}
                    onClick={() => copyToClipboard(favorite.output)}
                  >
                    Copy Result
                  </Button>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => setDeleteDialog({ open: true, id: favorite.id })}
                  >
                    <Delete />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, id: null })}
      >
        <DialogTitle>Delete Favorite</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this favorite? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, id: null })}>
            Cancel
          </Button>
          <Button
            onClick={() => deleteFavorite(deleteDialog.id)}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Favorites;

