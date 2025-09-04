import React, { useState } from 'react';
import {
  Box,
  TextField,
  Typography,
  Grid,
  Paper,
  LinearProgress,
  Chip,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  Security,
  Warning,
} from '@mui/icons-material';

const PasswordChecker = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const checkPasswordStrength = (pwd) => {
    const checks = {
      length: pwd.length >= 8,
      uppercase: /[A-Z]/.test(pwd),
      lowercase: /[a-z]/.test(pwd),
      numbers: /\d/.test(pwd),
      symbols: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
      noCommon: !['password', '123456', 'qwerty', 'abc123'].includes(pwd.toLowerCase()),
    };

    const score = Object.values(checks).filter(Boolean).length;
    let strength = 'Very Weak';
    let color = 'error';
    let percentage = 20;

    if (score >= 6) {
      strength = 'Very Strong';
      color = 'success';
      percentage = 100;
    } else if (score >= 5) {
      strength = 'Strong';
      color = 'success';
      percentage = 80;
    } else if (score >= 4) {
      strength = 'Medium';
      color = 'warning';
      percentage = 60;
    } else if (score >= 3) {
      strength = 'Weak';
      color = 'warning';
      percentage = 40;
    }

    return { checks, strength, color, percentage, score };
  };

  const getPasswordSuggestions = (pwd) => {
    const suggestions = [];
    
    if (pwd.length < 8) {
      suggestions.push('Use at least 8 characters');
    }
    if (!/[A-Z]/.test(pwd)) {
      suggestions.push('Include uppercase letters');
    }
    if (!/[a-z]/.test(pwd)) {
      suggestions.push('Include lowercase letters');
    }
    if (!/\d/.test(pwd)) {
      suggestions.push('Include numbers');
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) {
      suggestions.push('Include special characters');
    }
    if (['password', '123456', 'qwerty', 'abc123'].includes(pwd.toLowerCase())) {
      suggestions.push('Avoid common passwords');
    }

    return suggestions;
  };

  const passwordData = checkPasswordStrength(password);
  const suggestions = getPasswordSuggestions(password);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Password Security Checker
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Check the strength of your password and get suggestions to make it more secure. 
        A strong password is your first line of defense against cyber threats.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Enter Password
            </Typography>
            <TextField
              fullWidth
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password to check..."
              variant="outlined"
              helperText="Password is not stored or transmitted"
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Password Strength
            </Typography>
            <Box sx={{ mb: 2 }}>
              <LinearProgress
                variant="determinate"
                value={passwordData.percentage}
                color={passwordData.color}
                sx={{ height: 10, borderRadius: 5 }}
              />
              <Typography variant="body2" sx={{ mt: 1 }}>
                Strength: <strong>{passwordData.strength}</strong> ({passwordData.score}/6)
              </Typography>
            </Box>
            
            {password && (
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip
                  icon={passwordData.checks.length ? <CheckCircle /> : <Cancel />}
                  label="8+ chars"
                  color={passwordData.checks.length ? 'success' : 'error'}
                  size="small"
                />
                <Chip
                  icon={passwordData.checks.uppercase ? <CheckCircle /> : <Cancel />}
                  label="Uppercase"
                  color={passwordData.checks.uppercase ? 'success' : 'error'}
                  size="small"
                />
                <Chip
                  icon={passwordData.checks.lowercase ? <CheckCircle /> : <Cancel />}
                  label="Lowercase"
                  color={passwordData.checks.lowercase ? 'success' : 'error'}
                  size="small"
                />
                <Chip
                  icon={passwordData.checks.numbers ? <CheckCircle /> : <Cancel />}
                  label="Numbers"
                  color={passwordData.checks.numbers ? 'success' : 'error'}
                  size="small"
                />
                <Chip
                  icon={passwordData.checks.symbols ? <CheckCircle /> : <Cancel />}
                  label="Symbols"
                  color={passwordData.checks.symbols ? 'success' : 'error'}
                  size="small"
                />
                <Chip
                  icon={passwordData.checks.noCommon ? <CheckCircle /> : <Cancel />}
                  label="Not Common"
                  color={passwordData.checks.noCommon ? 'success' : 'error'}
                  size="small"
                />
              </Box>
            )}
          </Paper>
        </Grid>

        {password && suggestions.length > 0 && (
          <Grid item xs={12}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                <Warning sx={{ mr: 1, verticalAlign: 'middle' }} />
                Suggestions for Improvement
              </Typography>
              <List dense>
                {suggestions.map((suggestion, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <Security color="warning" />
                    </ListItemIcon>
                    <ListItemText primary={suggestion} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        )}

        {password && passwordData.score >= 5 && (
          <Grid item xs={12}>
            <Alert severity="success" icon={<CheckCircle />}>
              Great! Your password meets most security requirements. Keep it safe and don't share it with anyone.
            </Alert>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default PasswordChecker;

