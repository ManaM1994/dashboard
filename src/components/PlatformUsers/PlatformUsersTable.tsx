import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  Box,
  TextField,
  InputAdornment,
  CircularProgress,
} from '@mui/material';
import {
  Visibility,
  Search,
  Person,
} from '@mui/icons-material';
import { User } from '../../types/user';

interface PlatformUsersTableProps {
  users?: User[];
}

export const PlatformUsersTable: React.FC<PlatformUsersTableProps> = ({ 
  users: propUsers 
}) => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(!propUsers);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for demonstration if no users prop provided
  const mockUsers: User[] = [
    {
      id: 1,
      firstName: 'Intelligent',
      lastName: 'Broker',
      username: 'admin@intelligentbroker.com',
      email: 'admin@intelligentbroker.com',
      phoneNumber: '+1234567890',
      balance: 1250.50,
      createdAt: '2022-04-14T10:21:30.000Z',
      updatedAt: '2024-08-24T23:00:22.000Z',
    },
    {
      id: 2,
      firstName: 'John',
      lastName: 'Doe',
      username: 'john.doe@example.com',
      email: 'john.doe@example.com',
      phoneNumber: '+1987654321',
      balance: 875.25,
      createdAt: '2023-01-15T09:30:45.000Z',
      updatedAt: '2024-12-01T14:20:10.000Z',
    },
    {
      id: 3,
      firstName: 'Jane',
      lastName: 'Smith',
      username: 'jane.smith@example.com',
      email: 'jane.smith@example.com',
      phoneNumber: '+1122334455',
      balance: 2100.00,
      createdAt: '2023-05-20T16:45:30.000Z',
      updatedAt: '2024-11-28T11:15:25.000Z',
    },
  ];

  useEffect(() => {
    if (propUsers) {
      setUsers(propUsers);
      setLoading(false);
    } else {
      // Simulate API call
      setTimeout(() => {
        setUsers(mockUsers);
        setLoading(false);
      }, 1000);
    }
  }, [propUsers]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getBalanceChipColor = (balance: number) => {
    if (balance > 1000) return 'success';
    if (balance > 500) return 'warning';
    return 'error';
  };

  const filteredUsers = users.filter(user =>
    user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRowClick = (userId: number) => {
    navigate(`/platform-users/${userId}/summary`);
  };

  const handleViewSummary = (userId: number, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent row click
    navigate(`/platform-users/${userId}/summary`);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (loading) {
    return (
      <Card elevation={2}>
        <CardContent>
          <Box display="flex" justifyContent="center" alignItems="center" height={400}>
            <CircularProgress size={60} />
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card elevation={2}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5" component="h2">
            Platform Users
          </Typography>
          <TextField
            placeholder="Search users..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={{ minWidth: 300 }}
          />
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Username</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Balance</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((user) => (
                  <TableRow
                    key={user.id}
                    hover
                    sx={{ 
                      cursor: 'pointer',
                      '&:hover': { backgroundColor: 'action.hover' }
                    }}
                    onClick={() => handleRowClick(user.id)}
                  >
                    <TableCell>{user.id}</TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Person sx={{ mr: 1, color: 'text.secondary' }} />
                        {user.firstName} {user.lastName}
                      </Box>
                    </TableCell>
                    <TableCell>{user.username}</TableCell>
                    <TableCell>{user.email || 'Not provided'}</TableCell>
                    <TableCell>
                      <Chip
                        label={formatCurrency(user.balance)}
                        color={getBalanceChipColor(user.balance) as any}
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>{formatDate(user.createdAt)}</TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={(e) => handleViewSummary(user.id, e)}
                        title="View User Summary"
                      >
                        <Visibility />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredUsers.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </CardContent>
    </Card>
  );
};