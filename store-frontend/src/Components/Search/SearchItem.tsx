import { Card, Box, CardMedia, Typography } from '@mui/material';
import  { type FC } from 'react'
import type { Book } from '../../types/types';
import { Link } from "react-router-dom";

interface SearchItemProps {
    book:Book;
    onClick:()=>void;
}
const SearchItem:FC<SearchItemProps> = ({book,onClick}) => {

  return (
    <Link to={`/product?productId=${book.id}`} onClick={onClick}>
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
          <Box>
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 500,
                fontFamily: "Poppins",
                maxWidth: 200,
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
              }}
            >
              {book.author}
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
          ${(+book.price).toFixed(2)}
        </Typography>
      </Card>
    </Link>
  );
}

export default SearchItem