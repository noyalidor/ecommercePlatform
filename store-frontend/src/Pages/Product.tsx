import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Card,
  CardMedia,
  Chip,
  Container,
  Grid,
  Divider,
  Paper,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import CategoryIcon from "@mui/icons-material/Category";
import { useQuery } from "@tanstack/react-query";
import { bookService } from "../Services/book.service";
import { useParams, useSearchParams } from "react-router-dom";
import type { Genre } from "../types/types";
import { useShoppingCart } from "../Context/ShoppingCartContext";

const Product = () => {
  const [quantity, setQuantity] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();
  const { getItemQuantity, increaseCartQuantity } = useShoppingCart();
  const productId = searchParams.get("productId");
  const { data: book, isFetching } = useQuery({
    queryFn: async () => await bookService.getBookById(+(productId ?? 0)),
    queryKey: [`book`, productId],
  });
  const handleQuantityIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleQuantityDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    increaseCartQuantity(book.id, book, quantity);
  };

  const totalPrice = book?.price * quantity;

  if (isFetching) {
    return (
      <Box
        sx={{
          padding:"35vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress size={100} sx={{ color: "#2e4a3f" }} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "50vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: { xs: 2, sm: 3, md: 4 },
        backgroundColor: "#fafafa",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {book && (
          <Grid container spacing={4}>
            {/* Book Image - Left Side */}
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                alignItems: { xs: "center", md: "flex-start" },
                justifyContent: "center",
                gap: { xs: 3, sm: 4, md: 6 },
                width: "100%",
                maxWidth: "1200px",
                backgroundColor: "white",
                borderRadius: 3,
                padding: { xs: 3, sm: 4, md: 5 },
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              }}
            >
              <CardMedia
                component="img"
                sx={{
                  width: "300px",
                  height: "auto",
                  objectFit: "contain",
                  borderRadius: 1,
                  margin: "0 auto",
                  display: "block",
                  marginRight: 10,
                }}
                image={book.imageUrl}
                alt={book.title}
              />

              {/* {book details} */}
              <Box
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Title */}
                <Typography
                  variant="h3"
                  component="h1"
                  sx={{
                    fontFamily: "poppins",
                    fontWeight: 700,
                    color: "#2e4a3f",
                    marginBottom: 1,
                    fontSize: { xs: "1.5rem", md: "2rem" },
                  }}
                >
                  {book.title.toUpperCase()}
                </Typography>

                {/* Author */}
                <Typography
                  variant="h5"
                  component="h2"
                  sx={{
                    fontFamily: "poppins",
                    fontWeight: 400,
                    color: "text.secondary",
                    marginBottom: 1,
                    fontSize: { xs: "1rem", md: "1.5rem" },
                  }}
                >
                  by {book.author}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "left",
                    gap: 5,
                  }}
                >
                  {/* Category */}
                  {book.category && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: 0,
                      }}
                    >
                      <CategoryIcon sx={{ marginRight: 1, color: "#2e4a3f" }} />
                      <Chip
                        label={book.category.name}
                        variant="outlined"
                        sx={{
                          fontFamily: "poppins",
                          fontWeight: 500,
                          borderColor: "#2e4a3f",
                          color: "#2e4a3f",
                        }}
                      />
                    </Box>
                  )}

                  {/* Genres */}
                  {book.genres && book.genres.length > 0 && (
                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          marginBottom: 1,
                        }}
                      >
                        <LocalOfferIcon
                          sx={{ marginRight: 1, color: "#2e4a3f" }}
                        />
                        <Typography
                          variant="body1"
                          sx={{
                            fontFamily: "poppins",
                            fontWeight: 500,
                            color: "#2e4a3f",
                          }}
                        >
                          Genres:
                        </Typography>
                      </Box>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {book.genres.map((genre: Genre) => (
                          <Chip
                            key={genre.id}
                            label={genre.name}
                            size="small"
                            sx={{
                              fontFamily: "poppins",
                              backgroundColor: "#e8f5e8",
                              color: "#2e4a3f",
                              "&:hover": {
                                backgroundColor: "#d4edda",
                              },
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>

                <Divider sx={{ marginY: 2 }} />

                {/* Description */}
                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: "poppins",
                    lineHeight: 1.7,
                    color: "text.primary",
                    marginBottom: 3,
                    textAlign: "justify",
                  }}
                >
                  {book.description}
                </Typography>

                <Box sx={{ flexGrow: 1 }} />

                {/* Price and Purchase Section */}
                <Paper
                  elevation={2}
                  sx={{
                    padding: 3,
                    borderRadius: 2,
                    backgroundColor: "#f8f9fa",
                    marginTop: "auto",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      gap: 15,
                    }}
                  >
                    {/* Price */}
                    <Typography
                      variant="h4"
                      sx={{
                        fontFamily: "poppins",
                        fontWeight: 700,
                        color: "#2e4a3f",
                        marginBottom: 3,
                      }}
                    >
                      ${+book.price}
                    </Typography>

                    {/* Quantity Selection */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: 2,
                        gap: 2,
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: "poppins",
                          fontWeight: 500,
                          color: "#2e4a3f",
                        }}
                      >
                        Quantity:
                      </Typography>

                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <IconButton
                          size="small"
                          onClick={handleQuantityDecrease}
                          disabled={quantity <= 1}
                          sx={{
                            backgroundColor: "white",
                            border: "1px solid #ddd",
                            "&:hover": {
                              backgroundColor: "#f0f0f0",
                            },
                            "&:disabled": {
                              backgroundColor: "#f9f9f9",
                            },
                          }}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>

                        <Typography
                          variant="h6"
                          sx={{
                            minWidth: "50px",
                            textAlign: "center",
                            fontFamily: "poppins",
                            fontWeight: 600,
                            padding: "8px 16px",
                            backgroundColor: "white",
                            border: "1px solid #ddd",
                            borderRadius: 1,
                          }}
                        >
                          {quantity}
                        </Typography>

                        <IconButton
                          size="small"
                          onClick={handleQuantityIncrease}
                          sx={{
                            backgroundColor: "white",
                            border: "1px solid #ddd",
                            "&:hover": {
                              backgroundColor: "#f0f0f0",
                            },
                          }}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: "poppins",
                          color: "text.secondary",
                        }}
                      >
                        Total: ${totalPrice.toFixed(2)}
                      </Typography>
                    </Box>
                  </Box>
                  {/* Add to Cart Button */}
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<ShoppingCartIcon />}
                    onClick={handleAddToCart}
                    fullWidth
                    sx={{
                      backgroundColor: "#2e4a3f",
                      color: "white",
                      fontFamily: "poppins",
                      fontWeight: 600,
                      fontSize: "1.1rem",
                      padding: "12px 24px",
                      borderRadius: 2,
                      textTransform: "none",
                      "&:hover": {
                        backgroundColor: "#1e2f25",
                      },
                    }}
                  >
                    Add to Cart
                  </Button>
                </Paper>
              </Box>
            </Box>

            {/* Book Details - Right Side */}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Product;
