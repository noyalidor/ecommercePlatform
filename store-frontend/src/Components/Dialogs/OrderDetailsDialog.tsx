import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Button,
  Paper,
  Chip,
  Stack,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Info as InfoIcon,
  Person as PersonIcon,
  LocationOn as LocationOnIcon,
  MenuBook as MenuBookIcon,
  Payment as PaymentIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { type FC } from "react";
import type { Order } from "../../types/types";
import OrderItem from "../Order/OrderItem";

interface OrderDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  order: Order;
}

const OrderDetailsDialog: FC<OrderDetailsDialogProps> = ({
  open,
  onClose,
  order,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  if (!order) return null;

  const { orderItems } = order;

  // Format the date from timestamp
  const formatDate = (timestamp?: number) => {
    if (!timestamp) return "N/A";
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Get status color
  const getStatusColor = (status?: string) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "linear-gradient(45deg, #FFA726, #FF7043)";
      case "processing":
        return "linear-gradient(45deg, #42A5F5, #1E88E5)";
      case "shipped":
        return "linear-gradient(45deg, #AB47BC, #8E24AA)";
      case "delivered":
        return "linear-gradient(45deg, #66BB6A, #43A047)";
      case "cancelled":
        return "linear-gradient(45deg, #EF5350, #E53935)";
      default:
        return "linear-gradient(45deg, #78909C, #546E7A)";
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          fontFamily: "Poppins, sans-serif",
          borderRadius: isMobile ? 0 : 3,
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          maxHeight: "95vh",
        },
      }}
    >
      <DialogTitle
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 600,
          fontSize: isMobile ? "1.2rem" : "1.4rem",
          backgroundColor: "#2e4a3f",
          color: "white",
          textAlign: "center",
          py: isMobile ? 2 : 2.5,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <InfoIcon />
            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontWeight: 600,
                fontSize: isMobile ? "1.1rem" : "1.3rem",
              }}
            >
              Order #{order.id || "N/A"}
            </Typography>
          </Box>
          <Chip
            label={order.status || "Unknown"}
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
              background: getStatusColor(order.status),
              color: "white",
              fontSize: "0.8rem",
              textTransform: "capitalize",
            }}
          />
        </Box>
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          fontFamily: "Poppins, sans-serif",
          p: isMobile ? 1.5 : 2.5,
          backgroundColor: "#fafafa",
        }}
      >
        <Stack spacing={2}>
          {/* Order Info Header */}
          <Paper
            elevation={2}
            sx={{
              p: isMobile ? 2 : 2.5,
              borderRadius: 2,
              backgroundColor: "#ffffff",
              border: "1px solid #e0e0e0",
            }}
          >
            <Box display="flex" alignItems="center" gap={1} mb={1.5}>
              <InfoIcon sx={{ color: "#2e4a3f" }} />
              <Typography
                variant={isMobile ? "subtitle1" : "h6"}
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  color: "#2c3e50",
                }}
              >
                Order Information
              </Typography>
            </Box>

            <Stack spacing={1}>
              <Box
                display="flex"
                justifyContent="space-between"
                flexWrap="wrap"
              >
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    color: "#7f8c8d",
                    fontSize: "0.85rem",
                  }}
                >
                  Order ID: <strong>#{order.id || "N/A"}</strong>
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    color: "#7f8c8d",
                    fontSize: "0.85rem",
                  }}
                >
                  Date: <strong>{formatDate(order.createdAt)}</strong>
                </Typography>
              </Box>
            </Stack>
          </Paper>

          {/* Customer Info & Address in flexible layout */}
          <Stack direction={isTablet ? "column" : "row"} spacing={2}>
            <Paper
              elevation={2}
              sx={{
                p: isMobile ? 2 : 2.5,
                borderRadius: 2,
                backgroundColor: "#ffffff",
                border: "1px solid #e0e0e0",
                flex: 1,
              }}
            >
              <Box display="flex" alignItems="center" gap={1} mb={1.5}>
                <PersonIcon sx={{ color: "#2e4a3f" }} />
                <Typography
                  variant={isMobile ? "subtitle1" : "h6"}
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 600,
                    color: "#2c3e50",
                  }}
                >
                  Customer
                </Typography>
              </Box>

              <Stack spacing={0.5}>
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    color: "#34495e",
                    fontSize: "0.9rem",
                  }}
                >
                  <strong>Name:</strong> {order?.costumer?.firstName}{" "}
                  {order?.costumer?.lastName}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    color: "#34495e",
                    fontSize: "0.9rem",
                  }}
                >
                  <strong>Email:</strong> {order?.costumer?.email || "N/A"}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    color: "#34495e",
                    fontSize: "0.9rem",
                  }}
                >
                  <strong>Phone:</strong> {order.phoneNumber}
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <Chip
                    label={`Delivery: ${order.deliveryMethod}`}
                    size="small"
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 500,
                      backgroundColor: "#e8f4f0",
                      color: "#2e4a3f",
                    }}
                  />
                </Box>
              </Stack>
            </Paper>

            {order.deliveryMethod === "home" && (
              <Paper
                elevation={2}
                sx={{
                  p: isMobile ? 2 : 2.5,
                  borderRadius: 2,
                  backgroundColor: "#ffffff",
                  border: "1px solid #e0e0e0",
                  flex: 1,
                }}
              >
                <Box display="flex" alignItems="center" gap={1} mb={1.5}>
                  <LocationOnIcon sx={{ color: "#2e4a3f" }} />
                  <Typography
                    variant={isMobile ? "subtitle1" : "h6"}
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 600,
                      color: "#2c3e50",
                    }}
                  >
                    Shipping Address
                  </Typography>
                </Box>

                <Stack spacing={0.5}>
                  <Typography
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      color: "#34495e",
                      fontSize: "0.9rem",
                    }}
                  >
                    {order.address?.street || "No street address"}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      color: "#34495e",
                      fontSize: "0.9rem",
                    }}
                  >
                    {order.address?.city || "N/A"},{" "}
                    {order.address?.zipCode || "N/A"}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      color: "#34495e",
                      fontSize: "0.9rem",
                    }}
                  >
                    {order.address?.country || "N/A"}
                  </Typography>
                </Stack>
              </Paper>
            )}
          </Stack>

          {/* Order Items */}
          <Paper
            elevation={2}
            sx={{
              p: isMobile ? 2 : 2.5,
              borderRadius: 2,
              backgroundColor: "#ffffff",
              border: "1px solid #e0e0e0",
            }}
          >
            <Box display="flex" alignItems="center" gap={1} mb={1.5}>
              <MenuBookIcon sx={{ color: "#2e4a3f" }} />
              <Typography
                variant={isMobile ? "subtitle1" : "h6"}
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  color: "#2c3e50",
                }}
              >
                Order Items
              </Typography>
            </Box>
            <List sx={{ pt: 0, overflow: "auto", maxHeight: "25vh" }}>
              {orderItems.map((item) => (
                <OrderItem
                  key={item.bookId}
                  book={item.book!}
                  quantity={item.quantity}
                  price={item.price}
                />
              ))}
            </List>
          </Paper>

          {/* Payment Summary */}
          <Paper
            elevation={2}
            sx={{
              p: isMobile ? 2 : 2.5,
              borderRadius: 2,
              backgroundColor: "#ffffff",
              border: "1px solid #e0e0e0",
            }}
          >
            <Box display="flex" alignItems="center" gap={1} mb={1.5}>
              <PaymentIcon sx={{ color: "#2e4a3f" }} />
              <Typography
                variant={isMobile ? "subtitle1" : "h6"}
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 600,
                  color: "#2c3e50",
                }}
              >
                Payment Summary
              </Typography>
            </Box>

            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                mb: 1.5,
                color: "#34495e",
                fontSize: "0.9rem",
              }}
            >
              <strong>Payment Method:</strong> {order.paymentMethod}
            </Typography>

            <Box
              sx={{
                backgroundColor: "#2e4a3f",
                color: "white",
                p: 1.5,
                borderRadius: 2,
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 700,
                  fontSize: isMobile ? "1.2rem" : "1.3rem",
                }}
              >
                Total: ${(+order.total).toFixed(2)}
              </Typography>
            </Box>
          </Paper>
        </Stack>
      </DialogContent>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          p: isMobile ? 2 : 2.5,
          backgroundColor: "#fafafa",
        }}
      >
        <Button
          variant="contained"
          onClick={onClose}
          startIcon={<CloseIcon />}
          sx={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 600,
            backgroundColor: "#2e4a3f",
            borderRadius: 2,
            px: 3,
            py: 1.2,
            textTransform: "none",
            fontSize: "0.95rem",
            "&:hover": {
              backgroundColor: "#1e3329",
            },
          }}
        >
          Close
        </Button>
      </Box>
    </Dialog>
  );
};

export default OrderDetailsDialog;
