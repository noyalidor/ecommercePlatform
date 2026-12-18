import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Card,
  CardMedia,
  CardContent,
  Button,
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useShoppingCart } from "../../Context/ShoppingCartContext";
import { useQuery } from "@tanstack/react-query";
import { bookService } from "../../Services/book.service";

interface CartItemProps {
  bookId: number;
  currQuantity: number;
}

const CartItem: React.FC<CartItemProps> = ({ bookId, currQuantity }) => {
  const { removeFromCart, updateCartItemQuantity } =
    useShoppingCart();

  const { data: book } = useQuery({
    queryFn: async () => await bookService.getBookById(+bookId),
    queryKey: ["book", bookId],
  });

  const handleQuantityIncrease = () => {
    updateCartItemQuantity(bookId, currQuantity + 1);
  };

  const handleQuantityDecrease = () => {
    if (currQuantity > 1) {
      updateCartItemQuantity(bookId, currQuantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(bookId);
  };

  return (
    <>
      {book && (
        <Card
          sx={{
            display: "flex",
            marginBottom: 2,
            padding: 2,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderRadius: 2,
            minHeight: 250,
            "&:hover": {
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            },
          }}
        >
          {/* Book Image */}
          <CardMedia
            component="img"
            sx={{
              width: 120,
              height: 180,
              objectFit: "cover",
              borderRadius: 1,
              marginRight: 2,
              paddingTop: "35px",
            }}
            image={book.imageUrl}
            alt={book.title}
          />

          {/* Content Section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              padding: "30px",
            }}
          >
            <CardContent
              sx={{ padding: 0, "&:last-child": { paddingBottom: 0 } }}
            >
              {/* Title and Author */}
              <Typography
                variant="h6"
                component="h3"
                sx={{
                  fontFamily: "poppins",
                  fontWeight: 600,
                  marginBottom: 0.5,
                  color: "#2e4a3f",
                }}
              >
                {book.title}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  fontFamily: "poppins",
                  marginBottom: 2,
                }}
              >
                by {book.author}
              </Typography>

              {/* Price per unit */}
              <Typography
                variant="body1"
                sx={{
                  fontFamily: "poppins",
                  fontWeight: 500,
                  color: "#2e4a3f",
                  marginBottom: 2,
                }}
              >
                ${(+book.price).toFixed(2)} each
              </Typography>

              {/* Quantity Controls */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: 2,
                  gap: 1,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "poppins",
                    marginRight: 1,
                    color: "text.secondary",
                  }}
                >
                  Quantity :
                </Typography>

                <IconButton
                  size="small"
                  onClick={handleQuantityDecrease}
                  disabled={currQuantity <= 1}
                  sx={{
                    backgroundColor: "#f5f5f5",
                    "&:hover": {
                      backgroundColor: "#e0e0e0",
                    },
                    "&:disabled": {
                      backgroundColor: "#f9f9f9",
                    },
                  }}
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>

                <Typography
                  variant="body1"
                  sx={{
                    minWidth: "40px",
                    textAlign: "center",
                    fontFamily: "poppins",
                    fontWeight: 500,
                    padding: "4px 8px",
                    backgroundColor: "#f8f8f8",
                    borderRadius: 1,
                  }}
                >
                  {currQuantity}
                </Typography>

                <IconButton
                  size="small"
                  onClick={handleQuantityIncrease}
                  sx={{
                    backgroundColor: "#f5f5f5",
                    "&:hover": {
                      backgroundColor: "#e0e0e0",
                    },
                  }}
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* Total Price */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "poppins",
                    fontWeight: 700,
                    color: "#2e4a3f",
                  }}
                >
                  ${((+book.price) * currQuantity).toFixed(2)}
                </Typography>
                {/* 
            Remove Button */}
                <Button
                  startIcon={<DeleteOutlineIcon />}
                  onClick={handleRemove}
                  variant="outlined"
                  color="error"
                  size="small"
                  sx={{
                    fontFamily: "poppins",
                    textTransform: "none",
                    borderRadius: 2,
                  }}
                >
                  Remove
                </Button>
              </Box>
            </CardContent>
          </Box>
        </Card>
      )}
    </>
  );
};

export default CartItem;
