import { Badge, Box, Card, CardMedia, Typography } from '@mui/material';
import React, { type FC } from 'react'
import type { Book } from '../../types/types';


interface OrderItemProps {
    quantity:number;
    book:Book;
    price:number
}
const OrderItem:FC<OrderItemProps> = ({quantity,book,price}) => {
  return (
    <Card
      key={book.id}
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 2,
        p: 2,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        borderRadius: 2,
        "&:hover": {
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Badge
          badgeContent={quantity}
          color="info"
          anchorOrigin={{ vertical: "top", horizontal: "left" }}
        >
          <CardMedia
            component="img"
            sx={{
              width: 60,
              height: 90,
              objectFit: "cover",
              borderRadius: 1,
              mr: 2,
            }}
            image={book.imageUrl}
            alt={book.title}
          />
        </Badge>
        <Box>
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 500,
              fontFamily: "Poppins",
              maxWidth: 200,
              textAlign: "left",
            }}
          >
            {book.title}
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 200,
              fontFamily: "Poppins",
              color: "#666",
              textAlign: "left",
            }}
          >
            ${(+price).toFixed(2)} each
          </Typography>
        </Box>
      </Box>
      <Typography
        variant="h6"
        sx={{
          fontFamily: "Poppins",
          fontWeight: 700,
          color: "#2e4a3f",
        }}
      >
        ${((+price) * quantity).toFixed(2)}
      </Typography>
    </Card>
  );
}

export default OrderItem