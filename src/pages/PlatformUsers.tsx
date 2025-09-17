import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { PlatformUsersTable } from '../components/PlatformUsers/PlatformUsersTable';

export const PlatformUsers: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Box py={4}>
        <Typography variant="h3" component="h1" gutterBottom>
          Platform Users
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Manage and view all platform users. Click on any user to view their detailed summary.
        </Typography>
        
        <PlatformUsersTable />
      </Box>
    </Container>
  );
};