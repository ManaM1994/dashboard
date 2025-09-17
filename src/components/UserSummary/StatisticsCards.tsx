import React from "react";
import { Card, CardContent, Typography, Box, Grid, Chip } from "@mui/material";
import {
  TrendingUp,
  TrendingDown,
  SwapHoriz,
  AccountBalanceWallet,
} from "@mui/icons-material";
import { Activities, Summary } from "../../types/user";

interface StatisticsCardsProps {
  activities: Activities;
  summary: Summary;
}

export const StatisticsCards: React.FC<StatisticsCardsProps> = ({
  activities,
  summary,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "successful":
      case "complete":
        return "success";
      case "pending":
        return "warning";
      case "failed":
        return "error";
      default:
        return "default";
    }
  };

  const statisticsData = [
    {
      title: "Deposits",
      icon: <TrendingUp />,
      total: formatCurrency(activities.deposits.statistics.totalAmount),
      count: activities.deposits.count,
      stats: activities.deposits.statistics,
      color: "success.main",
    },
    {
      title: "Withdrawals",
      icon: <TrendingDown />,
      total: formatCurrency(activities.withdraws.statistics.totalAmount),
      count: activities.withdraws.count,
      stats: activities.withdraws.statistics,
      color: "error.main",
    },
    {
      title: "Orders",
      icon: <SwapHoriz />,
      total: formatCurrency(activities.orders.statistics.totalVolume),
      count: activities.orders.count,
      stats: activities.orders.statistics,
      color: "info.main",
    },
    {
      title: "Account Summary",
      icon: <AccountBalanceWallet />,
      total: formatCurrency(summary.netDeposits),
      count: summary.accountAge,
      color: "primary.main",
    },
  ];

  return (
    <Grid container spacing={3}>
      {statisticsData.map((item, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
          <Card elevation={2}>
            <CardContent>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                mb={2}
              >
                <Box sx={{ color: item.color }}>{item.icon}</Box>
                <Typography variant="h6" color={item.color}>
                  {item.total}
                </Typography>
              </Box>

              <Typography variant="body2" color="text.secondary" gutterBottom>
                {item.title}
              </Typography>

              <Typography variant="h4" gutterBottom>
                {index === 3 ? `${item.count} days` : item.count}
              </Typography>

              {item.stats && (
                <Box display="flex" gap={1} flexWrap="wrap" mt={2}>
                  {Object.entries(item.stats).map(([key, value]) => {
                    if (key === "totalAmount" || key === "totalVolume")
                      return null;
                    return (
                      <Chip
                        key={key}
                        label={`${key}: ${value}`}
                        size="small"
                        color={getStatusColor(key) as any}
                        variant="outlined"
                      />
                    );
                  })}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};
