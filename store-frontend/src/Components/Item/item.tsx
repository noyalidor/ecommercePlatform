import React, { type FC } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import type { Book } from "../../types/types";
import { Link } from "react-router-dom";
import { useShoppingCart } from "../../Context/ShoppingCartContext";

interface ItemProps {
 book: Book;
};

const Item:FC<ItemProps> = ({book}) => {
  const {increaseCartQuantity}=useShoppingCart();

  const handleAddToCart = (event: React.MouseEvent) => {
    event.preventDefault(); // Prevent the default link behavior
    event.stopPropagation(); // Stop the event from bubbling up to the Link
    increaseCartQuantity(book.id!, book);
  };
  return (
    <Link to={`/product?productId=${book.id}`}>
      <Card
        sx={{
          maxWidth: 300,
          height: 550,
          width: 300,
          position: "relative",
          boxShadow: 3,
          borderRadius: "3%",
          "&:hover": {
            transform: "scale3d(1.05, 1.05, 1)",
            transition: "0.6s",
            "& .hover-button": {
              opacity: 1,
              visibility: "visible",
            },
          },
        }}
      >
        {/* Move CardActionArea to only wrap the clickable content */}
        <CardActionArea>
          <CardMedia
            component="img"
            height="300"
            image={book.imageUrl}
            alt="alchemist"
            sx={{
              objectFit: "contain",
            }}
          />
          <CardContent>
            <Typography
              className="product-name"
              sx={{
                fontWeight: "bold",
                marginTop: "6px",
                fontFamily: "poppins",
              }}
              variant="h5"
              component="div"
            >
              {book.title.toUpperCase()}
            </Typography>
            <Typography
              className="item-author"
              variant="body2"
              sx={{ fontFamily: "poppins" }}
            >
              {book.author.toUpperCase()}
            </Typography>
            <Typography
              className="item-price-current"
              variant="body1"
              sx={{
                fontWeight: "bold",
                marginTop: "10px",
                fontFamily: "poppins",
              }}
            >
              ${book.price}
            </Typography>
          </CardContent>
        </CardActionArea>

        {/* Button outside CardActionArea */}
        <Button
          className="hover-button"
          variant="contained"
          sx={{
            position: "absolute",
            backgroundColor: "#2e4a3f",
            top: "60%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            opacity: 0,
            visibility: "hidden",
            transition: "all 0.3s ease",
            fontWeight: "bold",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            minWidth: "50px",
            boxShadow: 3,
            zIndex: 2,
            "&:hover": {
              boxShadow: 6,
              transform: "translate(-50%, -50%) scale(1.05)",
            },
          }}
          onClick={
            handleAddToCart
          }
        >
          <AddShoppingCartIcon />
        </Button>
      </Card>
    </Link>
  );
};

export default Item;
