import React, { useState } from "react";
import OrderCard from "../Components/Order/OrderCard";
import {
  Box,
  CircularProgress,
  Typography,
  Container,
  Paper,
} from "@mui/material";
import { orderService } from "../Services/order.service";
import { useQuery } from "@tanstack/react-query";
import type { Order } from "../types/types";
import OrderDetailsDialog from "../Components/Dialogs/OrderDetailsDialog";
import { toast } from "react-toastify";
import { ShoppingBag as ShoppingBagIcon } from "@mui/icons-material";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";

const Orders = () => {
  const [openOrderDetailsDialog, setOpenOrderDetailsDialog] =
    useState<boolean>(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const {
    data: orders,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryFn: async () => await orderService.getUserOrders(),
    queryKey: ["orders"],
  });


  const handleClose = () => {
    setOpenOrderDetailsDialog(false);
  };

  const handleOpen = (order: Order) => {
    setSelectedOrder(order);
    setOpenOrderDetailsDialog(true);
  };

  if (isLoading) {
    return (
      <Container
        maxWidth="xl"
        sx={{ py: 4, fontFamily: "Poppins, sans-serif" }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "60vh",
          }}
        >
          <CircularProgress size={60} sx={{ color: "#2e4a3f" }} />
        </Box>
      </Container>
    );
  }

  if (isError) {
    toast.error("Problem while fetching orders");
    console.log(error);
  }


  return (
    <Container maxWidth="xl" sx={{ py: 4, fontFamily: "Poppins, sans-serif" }}>
      <Typography
        sx={{
          fontWeight: "500",
          marginBottom: 4,
          fontFamily: "Poppins, sans-serif",
          color: "#2e4a3f",
          textAlign: { xs: "center", sm: "center" },
        }}
        variant="h3"
      >
        My Orders
      </Typography>

      {/* Orders Count */}
      <Box
        sx={{
          display: "flex",
          justifyContent: { xs: "center", sm: "center" },
          mb: 3,
        }}
      >
        <Typography
          sx={{
            fontFamily: "Poppins, sans-serif",
            color: "#666",
            fontSize: "1.1rem",
          }}
        >
          {orders?.length || 0} {orders?.length !== 1 ? "orders" : "order"}{" "}
          found
        </Typography>
      </Box>

      {/* Orders Content */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: {
              xs: "100%",
              sm: "600px",
              md: "800px",
              lg: "1000px",
              xl: "1200px",
            },
          }}
        >
          {!orders || orders.length === 0 ? (
            <Paper
              elevation={1}
              sx={{
                p: 6,
                textAlign: "center",
                borderRadius: 2,
                backgroundColor: "#fafafa",
              }}
            >
              <ShoppingBagIcon
                sx={{
                  fontSize: 80,
                  color: "#ccc",
                  mb: 2,
                }}
              />
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  color: "#666",
                  mb: 1,
                  fontWeight: "500",
                }}
              >
                No Orders Yet
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  color: "#888",
                }}
              >
                You haven't placed any orders yet. Start shopping to see your
                orders here!
              </Typography>
            </Paper>
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                width: "100%",
              }}
            >
              {orders.map((order: Order) => (
                <Box
                  key={order.id}
                  sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <OrderCard order={order} handleOpenOrder={handleOpen} />
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Box>

      {selectedOrder && (
        <OrderDetailsDialog
          open={openOrderDetailsDialog}
          onClose={handleClose}
          order={selectedOrder}
        />
      )}
    </Container>
  );
};

export default Orders;
