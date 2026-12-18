import React, { useEffect, useState, type ChangeEvent } from "react";
import { useAuthStatus } from "../Context/AuthStatusContext";
import {
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  TextField,
  Typography,
  Divider,
  FormControlLabel,
  Radio,
  RadioGroup,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useShoppingCart } from "../Context/ShoppingCartContext";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import LocalAtmOutlinedIcon from "@mui/icons-material/LocalAtmOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import { toast } from "react-toastify";
import OrderItem from "../Components/Order/OrderItem";
import { useUserQuery } from "../Hooks/useUserQuery";
import type { Order, User } from "../types/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { orderService } from "../Services/order.service";
import { isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  deliveryMethod: string;
  paymentMethod: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
};

type Errors = {
  [K in keyof FormData]?: string;
};

const Checkout = () => {
  const { isAuthenticated } = useAuthStatus();
  const { cartItems, cartTotal,clearCart } = useShoppingCart();
  const { data: user, isLoading } = useUserQuery();
  const navigate = useNavigate();
  // Form state
  const [formData, setFormData] = useState({
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    email: user?.email ?? "",
    phone: "",
    deliveryMethod: "",
    paymentMethod: "",
    street: "",
    city: "",
    zipCode: "",
    country: "",
  });
  

  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user && !isLoading) {
      setFormData((prev) => ({
        ...prev,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      }));
    }
  }, [user, isLoading]);

  const placeOrderMutation = useMutation({
    mutationFn: async (order: Order) => {
;
      return await orderService.placeOrder(order);
    },
    onSuccess: (data) => {
      console.log("Order submitted:", data);
      toast.success("Order placed successfully!");
      clearCart();
      navigate("/");
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Error submitting order:", message);
        toast.error("Error placing order. Please try again.");
      } else {
        console.error("Unexpected error:", error);
      }
    },
  });

  const handleInputChange =
    (field: string) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setFormData({
        ...formData,
        [field]: event.target.value,
      });
      // Clear error when user starts typing
      if (errors[field as keyof typeof errors]) {
        setErrors({
          ...errors,
          [field]: "",
        });
      }
    };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^(\+972|0)5([0-9])\d{7}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ""));
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    // Basic validations
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Phone
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    // Delivery method
    if (!formData.deliveryMethod) {
      newErrors.deliveryMethod = "Please select a delivery method";
    }

    // Payment method
    if (!formData.paymentMethod) {
      newErrors.paymentMethod = "Please select a payment method";
    }

    // Address (only if home delivery)
    if (formData.deliveryMethod === "home") {
      if (!formData.street.trim()) {
        newErrors.street = "Street address is required";
      }
      if (!formData.city.trim()) {
        newErrors.city = "City is required";
      }
      if (!formData.zipCode.trim()) {
        newErrors.zipCode = "ZIP code is required";
      }
      if (!formData.country.trim()) {
        newErrors.country = "Country is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    const orderData: Order = {
      orderItems: cartItems.map((item) => {
        return {
          bookId: item.bookId,
          quantity: item.quantity,
          price: item.book.price,
        };
      }),
      total: +cartTotal,
      phoneNumber: formData.phone,
      deliveryMethod: formData.deliveryMethod,
      ...(formData.deliveryMethod === "home" && {
        address: {
          street: formData.street,
          city: formData.city,
          zipCode: +formData.zipCode,
          country: formData.country,
        },
      }),
      paymentMethod: formData.paymentMethod,
    };



    placeOrderMutation.mutate(orderData);
    setIsSubmitting(false);
  };

  const deliveryFee = formData.deliveryMethod === "home" ? 5.99 : 0;
  const finalTotal = cartTotal + deliveryFee;

  return (
    <Box sx={{ fontFamily: "Poppins" }}>
      {!isAuthenticated ? (
        <Typography sx={{ fontFamily: "Poppins", textAlign: "center", p: 4 }}>
          Please Sign In first
        </Typography>
      ) : (
        <Box sx={{ display: "flex", height: "100vh" }}>
          {/* Order Summary - Left Half */}
          <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {/* Header */}
            <Box sx={{ p: 2, borderBottom: "1px solid #e0e0e0" }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 300,
                  color: "#2e4a3f",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <ShoppingCartOutlinedIcon sx={{ fontSize: 30 }} />
                Order Summary
              </Typography>
            </Box>

            {/* Items List */}
            <Box sx={{ flex: 1, overflow: "auto", p: 2 }}>
              {cartItems.map((item) => {
                const { quantity, book } = item;
                return (
                  <OrderItem key={book.id} quantity={quantity} book={book} price={book.price}/>
                );
              })}
            </Box>

            {/* Footer with totals */}
            <Box sx={{ p: 2, borderTop: "1px solid #e0e0e0" }}>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography sx={{ fontFamily: "Poppins" }}>
                  Subtotal:
                </Typography>
                <Typography sx={{ fontFamily: "Poppins" }}>
                  ${cartTotal.toFixed(2)}
                </Typography>
              </Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography sx={{ fontFamily: "Poppins" }}>
                  Delivery fee:
                </Typography>
                <Typography sx={{ fontFamily: "Poppins" }}>
                  ${deliveryFee.toFixed(2)}
                </Typography>
              </Box>
              <Divider sx={{ my: 1 }} />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  p: 1,
                  backgroundColor: "#f8f9fa",
                  borderRadius: 2,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 600,
                    color: "#2e4a3f",
                  }}
                >
                  Total:
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 700,
                    color: "#2e4a3f",
                  }}
                >
                  ${finalTotal.toFixed(2)}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Checkout Details - Right Half */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              borderLeft: "1px solid #e0e0e0",
            }}
          >
            {/* Header */}
            <Box sx={{ p: 2, borderBottom: "1px solid #e0e0e0" }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 300,
                  color: "#2e4a3f",
                }}
              >
                Checkout Details
              </Typography>
            </Box>

            {/* Form Content */}
            <Box sx={{ flex: 1, overflow: "auto", p: 2 }}>
              {/* Contact Information */}
              <Card
                sx={{
                  mb: 2,
                  p: 2,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  borderRadius: 2,
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: 500,
                      color: "#2e4a3f",
                      mb: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <PersonOutlineIcon />
                    Contact Information
                  </Typography>
                  <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                    <TextField
                      fullWidth
                      focused
                      label="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange("firstName")}
                      error={!!errors.firstName}
                      helperText={errors.firstName}
                      sx={{
                        "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                        "& .MuiOutlinedInput-root": { borderRadius: 2 },
                      }}
                    />
                    <TextField
                      fullWidth
                      focused
                      label="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange("lastName")}
                      error={!!errors.lastName}
                      helperText={errors.lastName}
                      sx={{
                        "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                        "& .MuiOutlinedInput-root": { borderRadius: 2 },
                      }}
                    />
                  </Box>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    focused
                    value={formData.email}
                    onChange={handleInputChange("email")}
                    error={!!errors.email}
                    helperText={errors.email}
                    sx={{
                      mb: 2,
                      "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange("phone")}
                    error={!!errors.phone}
                    helperText={errors.phone}
                    sx={{
                      "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    }}
                  />
                  {errors.phone && (
                    <Typography
                      sx={{
                        color: "error.main",
                        fontSize: 12,
                        mt: 1,
                        fontFamily: "Poppins",
                      }}
                    >
                      {errors.phone}
                    </Typography>
                  )}
                </CardContent>
              </Card>

              {/* Delivery Method */}
              <Card
                sx={{
                  mb: 2,
                  p: 2,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  borderRadius: 2,
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: 500,
                      color: "#2e4a3f",
                      mb: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <LocalShippingOutlinedIcon />
                    Delivery Method
                  </Typography>
                  <RadioGroup
                    value={formData.deliveryMethod}
                    onChange={handleInputChange("deliveryMethod")}
                  >
                    <FormControlLabel
                      value="home"
                      control={<Radio sx={{ color: "#2e4a3f" }} />}
                      label={
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <LocalShippingOutlinedIcon
                            sx={{ color: "#2e4a3f" }}
                          />
                          <Box>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontWeight: 500,
                                textAlign: "left",
                              }}
                            >
                              Home Delivery
                            </Typography>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontSize: 12,
                                color: "#666",
                                textAlign: "left",
                              }}
                            >
                              Delivered to your address ($5.99)
                            </Typography>
                          </Box>
                        </Box>
                      }
                    />
                    <FormControlLabel
                      value="pickup"
                      control={<Radio sx={{ color: "#2e4a3f" }} />}
                      label={
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <StorefrontOutlinedIcon sx={{ color: "#2e4a3f" }} />
                          <Box>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontWeight: 500,
                                textAlign: "left",
                              }}
                            >
                              Store Pickup
                            </Typography>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontSize: 12,
                                color: "#666",
                                textAlign: "left",
                              }}
                            >
                              Pick up from our store (Free)
                            </Typography>
                          </Box>
                        </Box>
                      }
                    />
                  </RadioGroup>
                  {errors.deliveryMethod && (
                    <Typography
                      sx={{
                        color: "error.main",
                        fontSize: 12,
                        mt: 1,
                        fontFamily: "Poppins",
                      }}
                    >
                      {errors.deliveryMethod}
                    </Typography>
                  )}
                </CardContent>
              </Card>

              {/* Address Form - Show only when home delivery is selected */}
              {formData.deliveryMethod === "home" && (
                <Card
                  sx={{
                    mb: 2,
                    p: 2,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    borderRadius: 2,
                  }}
                >
                  <CardContent>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: 500,
                        color: "#2e4a3f",
                        mb: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <HomeOutlinedIcon />
                      Delivery Address
                    </Typography>
                    <TextField
                      fullWidth
                      label="Street Address"
                      value={formData.street}
                      onChange={handleInputChange("street")}
                      error={!!errors.street}
                      helperText={errors.street}
                      sx={{
                        mb: 2,
                        "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                        "& .MuiOutlinedInput-root": { borderRadius: 2 },
                      }}
                    />
                    <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                      <TextField
                        fullWidth
                        label="City"
                        value={formData.city}
                        onChange={handleInputChange("city")}
                        error={!!errors.city}
                        helperText={errors.city}
                        sx={{
                          "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                          "& .MuiOutlinedInput-root": { borderRadius: 2 },
                        }}
                      />
                    </Box>
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <TextField
                        fullWidth
                        label="ZIP Code"
                        value={formData.zipCode}
                        onChange={handleInputChange("zipCode")}
                        error={!!errors.zipCode}
                        helperText={errors.zipCode}
                        sx={{
                          "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                          "& .MuiOutlinedInput-root": { borderRadius: 2 },
                        }}
                      />
                      <TextField
                        fullWidth
                        label="Country"
                        value={formData.country}
                        onChange={handleInputChange("country")}
                        error={!!errors.country}
                        helperText={errors.country}
                        sx={{
                          "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                          "& .MuiOutlinedInput-root": { borderRadius: 2 },
                        }}
                      />
                    </Box>
                  </CardContent>
                </Card>
              )}

              {/* Payment Method */}
              <Card
                sx={{
                  mb: 2,
                  p: 2,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  borderRadius: 2,
                }}
              >
                <CardContent>
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: 500,
                      color: "#2e4a3f",
                      mb: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <CreditCardOutlinedIcon />
                    Payment Method
                  </Typography>
                  <RadioGroup
                    value={formData.paymentMethod}
                    onChange={handleInputChange("paymentMethod")}
                  >
                    <FormControlLabel
                      value="credit"
                      control={<Radio sx={{ color: "#2e4a3f" }} />}
                      label={
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <CreditCardOutlinedIcon sx={{ color: "#2e4a3f" }} />
                          <Box>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontWeight: 500,
                                textAlign: "left",
                              }}
                            >
                              Credit Card
                            </Typography>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontSize: 12,
                                color: "#666",
                                textAlign: "left",
                              }}
                            >
                              Pay with credit/debit card
                            </Typography>
                          </Box>
                        </Box>
                      }
                    />
                    <FormControlLabel
                      value="cash"
                      control={<Radio sx={{ color: "#2e4a3f" }} />}
                      label={
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <LocalAtmOutlinedIcon sx={{ color: "#2e4a3f" }} />
                          <Box>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontWeight: 500,
                                textAlign: "left",
                              }}
                            >
                              Cash on Delivery
                            </Typography>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontSize: 12,
                                color: "#666",
                                textAlign: "left",
                              }}
                            >
                              Pay when you receive
                            </Typography>
                          </Box>
                        </Box>
                      }
                    />
                  </RadioGroup>
                  {errors.paymentMethod && (
                    <Typography
                      sx={{
                        color: "error.main",
                        fontSize: 12,
                        mt: 1,
                        fontFamily: "Poppins",
                      }}
                    >
                      {errors.paymentMethod}
                    </Typography>
                  )}
                </CardContent>
              </Card>

              {/* Credit Card Form - Show only when credit card is selected */}
              {formData.paymentMethod === "credit" && (
                <Card
                  sx={{
                    mb: 2,
                    p: 2,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    borderRadius: 2,
                  }}
                >
                  <CardContent>
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontWeight: 500,
                        color: "#2e4a3f",
                        mb: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <CreditCardOutlinedIcon />
                      Card Details
                    </Typography>
                    <TextField
                      disabled
                      fullWidth
                      label="Card Number"
                      sx={{
                        mb: 2,
                        "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                        "& .MuiOutlinedInput-root": { borderRadius: 2 },
                      }}
                    />
                    <TextField
                      disabled
                      fullWidth
                      label="Cardholder Name"
                      sx={{
                        mb: 2,
                        "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                        "& .MuiOutlinedInput-root": { borderRadius: 2 },
                      }}
                    />
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <TextField
                        disabled
                        fullWidth
                        label="Expiry Date (MM/YY)"
                        sx={{
                          "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                          "& .MuiOutlinedInput-root": { borderRadius: 2 },
                        }}
                      />
                      <TextField
                        fullWidth
                        disabled
                        label="CVV"
                        sx={{
                          "& .MuiInputLabel-root": { fontFamily: "Poppins" },
                          "& .MuiOutlinedInput-root": { borderRadius: 2 },
                        }}
                      />
                    </Box>
                  </CardContent>
                </Card>
              )}
            </Box>

            {/* Submit Button */}
            <Box sx={{ p: 2, borderTop: "1px solid #e0e0e0" }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleSubmit}
                disabled={!cartItems || cartItems.length === 0 || isSubmitting}
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 600,
                  textTransform: "none",
                  borderRadius: 2,
                  padding: "12px 24px",
                  fontSize: "1.1rem",
                  backgroundColor: "#2e4a3f",
                  "&:hover": {
                    backgroundColor: "#1e3429",
                  },
                  "&:disabled": {
                    backgroundColor: "#cccccc",
                    color: "#666666",
                  },
                }}
              >
                {isSubmitting ? "Processing..." : "Place Order"}
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Checkout;
