import { type FC } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  Divider,
} from "@mui/material";
import type { Order } from "../../types/types"; // adjust path as needed

interface OrderCardProps {
  order: Order;
  handleOpenOrder: (order: Order) => void;
}

const getStatusGradient = (status: string | undefined) => {
  switch (status?.toLowerCase()) {
    case "delivered":
      return "linear-gradient(45deg, #66BB6A, #43A047)";
    case "shipped":
      return "linear-gradient(45deg, #42A5F5, #1E88E5)";
    case "processing":
      return "linear-gradient(45deg, #AB47BC, #8E24AA)";
    case "pending":
      return "linear-gradient(45deg, #FFA726, #FF7043)";
    case "cancelled":
    case "returned":
      return "linear-gradient(45deg, #EF5350, #E53935)";
    default:
      return "linear-gradient(45deg, #78909C, #546E7A)";
  }
};

const OrderCard: FC<OrderCardProps> = ({ order, handleOpenOrder }) => {
  const formattedDate = order.createdAt
    ? new Date(order.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "N/A";

  const formattedTime = order.createdAt
    ? new Date(order.createdAt).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  const totalItems =
    order.orderItems?.reduce((quantity, item) => item.quantity + quantity, 0) ||
    0;

  return (
    <Card
      sx={{
        fontFamily: "Poppins, sans-serif",
        borderRadius: 3,
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        border: "1px solid #f0f0f0",
        background: "linear-gradient(145deg, #ffffff, #fafafa)",
        transition: "all 0.3s ease-in-out",
        overflow: "hidden",
        position: "relative",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 2,
            mb: 3,
          }}
        >
          <Box sx={{ flex: 1, minWidth: "200px" }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 700,
                color: "#2c3e50",
                mb: 0.5,
              }}
            >
              Order #{order.id || "N/A"}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontFamily: "Poppins, sans-serif",
                color: "#7f8c8d",
                fontWeight: 500,
                mb: 1,
              }}
            >
              {formattedDate} {formattedTime && `at ${formattedTime}`}
            </Typography>
            {/* Customer Name */}
            <Typography
              variant="body2"
              sx={{
                fontFamily: "Poppins, sans-serif",
                color: "#34495e",
                fontWeight: 600,
                fontSize: "0.9rem",
              }}
            >
              Customer:{" "}
              {`${order.costumer?.firstName} ${order.costumer?.lastName}` ||
                "N/A"}
            </Typography>
          </Box>
          <Chip
            label={order.status || "Unknown"}
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
              background: getStatusGradient(order.status),
              color: "white",
              textTransform: "capitalize",
              fontSize: "0.8rem",
              height: "32px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          />
        </Box>

        <Divider sx={{ mb: 3, borderColor: "#ecf0f1" }} />

        {/* Order Details Section */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            mb: 3,
            justifyContent: "space-between",
          }}
        >
          {/* Total Amount */}
          <Box
            sx={{
              textAlign: "center",
              minWidth: "120px",
              flex: "1 1 120px",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontFamily: "Poppins, sans-serif",
                color: "#95a5a6",
                fontWeight: 500,
                mb: 1,
                textTransform: "uppercase",
                fontSize: "0.75rem",
                letterSpacing: "0.5px",
              }}
            >
              Total Amount
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 700,
                fontSize: "1.25rem",
                color: "#2c3e50",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ${(+order.total).toFixed(2)}
            </Typography>
          </Box>

          {/* Items */}
          <Box
            sx={{
              textAlign: "center",
              minWidth: "80px",
              flex: "1 1 80px",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontFamily: "Poppins, sans-serif",
                color: "#95a5a6",
                fontWeight: 500,
                mb: 1,
                textTransform: "uppercase",
                fontSize: "0.75rem",
                letterSpacing: "0.5px",
              }}
            >
              Items
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 600,
                fontSize: "1.1rem",
                color: "#34495e",
              }}
            >
              {totalItems}
            </Typography>
          </Box>

          {/* Delivery Method */}
          <Box
            sx={{
              textAlign: "center",
              minWidth: "100px",
              flex: "1 1 100px",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontFamily: "Poppins, sans-serif",
                color: "#95a5a6",
                fontWeight: 500,
                mb: 1,
                textTransform: "uppercase",
                fontSize: "0.75rem",
                letterSpacing: "0.5px",
              }}
            >
              Delivery
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 600,
                fontSize: "1.1rem",
                color: "#34495e",
                textTransform: "capitalize",
              }}
            >
              {order.deliveryMethod || "N/A"}
            </Typography>
          </Box>

          {/* Payment Method */}
          <Box
            sx={{
              textAlign: "center",
              minWidth: "100px",
              flex: "1 1 100px",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontFamily: "Poppins, sans-serif",
                color: "#95a5a6",
                fontWeight: 500,
                mb: 1,
                textTransform: "uppercase",
                fontSize: "0.75rem",
                letterSpacing: "0.5px",
              }}
            >
              Payment
            </Typography>
            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 600,
                fontSize: "1.1rem",
                color: "#34495e",
                textTransform: "capitalize",
              }}
            >
              {order.paymentMethod || "N/A"}
            </Typography>
          </Box>
        </Box>

        {/* Action Button */}
        <Box
          sx={{
            display: "flex",
            justifyContent: { xs: "center", sm: "flex-end" },
            mt: 2,
          }}
        >
          <Button
            variant="contained"
            onClick={() => handleOpenOrder(order)}
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
              background: "linear-gradient(135deg, #508C6A 0%, #2e4a3f 100%)",
              borderRadius: 2,
              px: 4,
              py: 1.5,
              textTransform: "none",
              fontSize: "0.95rem",
              boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
              transition: "all 0.3s ease",
              minWidth: "140px",
              "&:hover": {
                background: "linear-gradient(135deg, #508C6A 0%, #2e4a3f 100%)",
                boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                transform: "translateY(-2px)",
              },
            }}
          >
            View Details →
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default OrderCard;
