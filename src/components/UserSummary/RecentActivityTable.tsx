import React from "react";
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
  Chip,
  Box,
} from "@mui/material";
import { Transaction, Order } from "../../types/user";

interface RecentActivityTableProps {
  title: string;
  data: Transaction[] | Order[];
  type: "transaction" | "order";
}

export const RecentActivityTable: React.FC<RecentActivityTableProps> = ({
  title,
  data,
  type,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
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

  const getOrderTypeColor = (orderType: string) => {
    return orderType === "buy" ? "success" : "error";
  };

  if (data.length === 0) {
    return (
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height={200}
          >
            <Typography variant="body2" color="text.secondary">
              No recent activities found
            </Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card elevation={2}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                {type === "order" && (
                  <>
                    <TableCell>Symbol</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Price</TableCell>
                  </>
                )}
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.slice(0, 5).map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.id}</TableCell>
                  {type === "order" && (
                    <>
                      <TableCell>{(item as Order).symbol}</TableCell>
                      <TableCell>
                        <Chip
                          label={(item as Order).type.toUpperCase()}
                          size="small"
                          color={getOrderTypeColor((item as Order).type) as any}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        {formatCurrency((item as Order).price)}
                      </TableCell>
                    </>
                  )}
                  <TableCell>{formatCurrency(item.amount)}</TableCell>
                  <TableCell>
                    <Chip
                      label={
                        item.status.charAt(0).toUpperCase() +
                        item.status.slice(1)
                      }
                      size="small"
                      color={getStatusColor(item.status) as any}
                    />
                  </TableCell>
                  <TableCell>{formatDate(item.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};
