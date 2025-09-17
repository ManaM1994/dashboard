import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Box,
  Breadcrumbs,
  Link,
  Button,
  Grid,
  CircularProgress,
  Alert,
} from "@mui/material";
import { ArrowBack, Home, People } from "@mui/icons-material";
import { UserInfoCard } from "../components/UserSummary/UserInfoCard";
import { StatisticsCards } from "../components/UserSummary/StatisticsCards";
import { RecentActivityTable } from "../components/UserSummary/RecentActivityTable";
import { UserSummaryResponse } from "../types/user";

// Mock data for demonstration
const mockUserSummaries: Record<string, UserSummaryResponse["data"]> = {
  "1": {
    user: {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      username: "john.doe@example.com",
      email: "john.doe@example.com",
      phoneNumber: "+1234567890",
      balance: 15000,
      createdAt: "2023-01-15T10:30:00.000Z",
      updatedAt: "2024-12-01T14:22:00.000Z",
    },
    activities: {
      deposits: {
        total: 25000,
        count: 8,
        recent: [
          {
            id: 1,
            amount: 5000,
            status: "successful",
            createdAt: "2024-11-28T10:00:00.000Z",
          },
          {
            id: 2,
            amount: 2500,
            status: "pending",
            createdAt: "2024-11-25T15:30:00.000Z",
          },
          {
            id: 3,
            amount: 1000,
            status: "successful",
            createdAt: "2024-11-20T09:15:00.000Z",
          },
        ],
        statistics: {
          successful: 6,
          pending: 1,
          failed: 1,
          totalAmount: 25000,
        },
      },
      orders: {
        total: 45000,
        count: 15,
        recent: [
          {
            id: 1,
            symbol: "BTC/USD",
            type: "buy",
            amount: 0.5,
            price: 45000,
            status: "complete",
            createdAt: "2024-11-29T11:00:00.000Z",
          },
          {
            id: 2,
            symbol: "ETH/USD",
            type: "sell",
            amount: 2.0,
            price: 3200,
            status: "pending",
            createdAt: "2024-11-28T16:45:00.000Z",
          },
          {
            id: 3,
            symbol: "BTC/USD",
            type: "buy",
            amount: 0.25,
            price: 44500,
            status: "complete",
            createdAt: "2024-11-27T13:20:00.000Z",
          },
        ],
        statistics: {
          complete: 12,
          pending: 2,
          failed: 1,
          successful: 12, 
          buy: 8,
          sell: 7,
          totalVolume: 45000,
          totalAmount: 45000, 
        },
      },
      withdraws: {
        total: 8000,
        count: 3,
        recent: [
          {
            id: 1,
            amount: 3000,
            status: "successful",
            createdAt: "2024-11-26T14:00:00.000Z",
          },
          {
            id: 2,
            amount: 5000,
            status: "successful",
            createdAt: "2024-11-15T10:30:00.000Z",
          },
        ],
        statistics: {
          successful: 2,
          pending: 0,
          failed: 1,
          totalAmount: 8000,
        },
      },
    },
    summary: {
      totalDeposits: 25000,
      totalWithdraws: 8000,
      totalOrders: 15,
      netDeposits: 17000,
      accountAge: 324,
      lastActivity: "2024-11-29T11:00:00.000Z",
    },
  },
  "2": {
    user: {
      id: 2,
      firstName: "Jane",
      lastName: "Smith",
      username: "jane.smith@example.com",
      email: "jane.smith@example.com",
      phoneNumber: "+1987654321",
      balance: 8500,
      createdAt: "2023-06-20T08:15:00.000Z",
      updatedAt: "2024-11-30T12:45:00.000Z",
    },
    activities: {
      deposits: {
        total: 12000,
        count: 4,
        recent: [
          {
            id: 4,
            amount: 3000,
            status: "successful",
            createdAt: "2024-11-27T09:00:00.000Z",
          },
          {
            id: 5,
            amount: 2000,
            status: "successful",
            createdAt: "2024-11-20T14:30:00.000Z",
          },
        ],
        statistics: {
          successful: 4,
          pending: 0,
          failed: 0,
          totalAmount: 12000,
        },
      },
      orders: {
        total: 18000,
        count: 6,
        recent: [
          {
            id: 4,
            symbol: "ETH/USD",
            type: "buy",
            amount: 1.5,
            price: 3100,
            status: "complete",
            createdAt: "2024-11-28T10:30:00.000Z",
          },
          {
            id: 5,
            symbol: "BTC/USD",
            type: "sell",
            amount: 0.1,
            price: 45500,
            status: "complete",
            createdAt: "2024-11-25T15:20:00.000Z",
          },
        ],
        statistics: {
          complete: 5,
          pending: 1,
          failed: 0,
          successful: 5, // Added missing property
          buy: 3,
          sell: 3,
          totalVolume: 18000,
          totalAmount: 18000, // Added missing property
        },
      },
      withdraws: {
        total: 3500,
        count: 2,
        recent: [
          {
            id: 3,
            amount: 1500,
            status: "successful",
            createdAt: "2024-11-22T11:00:00.000Z",
          },
          {
            id: 4,
            amount: 2000,
            status: "pending",
            createdAt: "2024-11-29T16:00:00.000Z",
          },
        ],
        statistics: {
          successful: 1,
          pending: 1,
          failed: 0,
          totalAmount: 3500,
        },
      },
    },
    summary: {
      totalDeposits: 12000,
      totalWithdraws: 3500,
      totalOrders: 6,
      netDeposits: 8500,
      accountAge: 163,
      lastActivity: "2024-11-29T16:00:00.000Z",
    },
  },
};

export const UserSummary: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<UserSummaryResponse["data"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserSummary = async () => {
      try {
        setLoading(true);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Get mock data based on ID
        const userData = mockUserSummaries[id || ""];
        if (!userData) {
          throw new Error("User not found");
        }

        setData(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching user summary:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUserSummary();
    }
  }, [id]);

  const handleBackClick = () => {
    navigate("/platform-users");
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="50vh"
        >
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  if (error || !data) {
    return (
      <Container maxWidth="lg">
        <Box mt={4}>
          <Alert severity="error">{error || "User not found"}</Alert>
          <Button
            startIcon={<ArrowBack />}
            onClick={handleBackClick}
            sx={{ mt: 2 }}
          >
            Back to Users
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box py={4}>
        {/* Header Section */}
        <Box mb={4}>
          <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
            <Link
              color="inherit"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
              sx={{ display: "flex", alignItems: "center" }}
            >
              <Home sx={{ mr: 0.5 }} fontSize="inherit" />
              Dashboard
            </Link>
            <Link
              color="inherit"
              href="/platform-users"
              onClick={(e) => {
                e.preventDefault();
                navigate("/platform-users");
              }}
              sx={{ display: "flex", alignItems: "center" }}
            >
              <People sx={{ mr: 0.5 }} fontSize="inherit" />
              Platform Users
            </Link>
            <Typography color="text.primary">
              {data.user.firstName} {data.user.lastName}
            </Typography>
          </Breadcrumbs>

          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="h3" component="h1">
              User Summary
            </Typography>
            <Button
              startIcon={<ArrowBack />}
              variant="outlined"
              onClick={handleBackClick}
            >
              Back to Users
            </Button>
          </Box>
        </Box>

        <Grid container spacing={4}>
          {/* User Info Card */}
          <Grid size={{ xs: 12 }}>
            <UserInfoCard user={data.user} />
          </Grid>

          {/* Statistics Cards */}
          <Grid size={{ xs: 12 }}>
            <StatisticsCards
              activities={data.activities}
              summary={data.summary}
            />
          </Grid>

          {/* Recent Activities */}
          <Grid size={{ xs: 12, md: 4 }}>
            <RecentActivityTable
              title="Recent Deposits"
              data={data.activities.deposits.recent}
              type="transaction"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <RecentActivityTable
              title="Recent Withdrawals"
              data={data.activities.withdraws.recent}
              type="transaction"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <RecentActivityTable
              title="Recent Orders"
              data={data.activities.orders.recent}
              type="order"
            />
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};
