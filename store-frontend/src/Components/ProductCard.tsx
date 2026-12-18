import { type FC } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import { Link } from "react-router-dom";
import { Box, Chip, IconButton, Tooltip } from "@mui/material";
import type { Book, Genre } from "../types/types";
import { Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material";

interface ProductCardProps {
  book: Book;
  handleDelete: (id: number) => void;
  handleEdit: (book: Book) => void;
}

const ProductCard: FC<ProductCardProps> = ({
  book,
  handleDelete,
  handleEdit,
}) => {
  return (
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
          "& .action-buttons": {
            opacity: 1,
            transform: "translateY(0)",
          },
        },
      }}
    >
      <Box
        className="action-buttons"
        sx={{
          position: "absolute",
          top:10,
          left: "35%",
          transform: "translateX(-50%) translateY(10px)",
          display: "flex",
          gap: 1,
          opacity: 0,
          transition: "all 0.3s ease-in-out",
        }}
      >
        <Tooltip title="Edit Book" arrow>
          <IconButton
            onClick={() => handleEdit(book)}
            sx={{
              backgroundColor: "primary.main",
              color: "white",
              width: 40,
              height: 40,
              boxShadow: 2,
              "&:hover": {
                backgroundColor: "primary.dark",
                transform: "scale(1.1)",
                boxShadow: 4,
              },
              transition: "all 0.2s ease-in-out",
            }}
          >
            <EditIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>

        <Tooltip title="Delete Book" arrow>
          <IconButton
            onClick={() => {
              if (book.id) handleDelete(book.id);
            }}
            sx={{
              backgroundColor: "error.main",
              color: "white",
              width: 40,
              height: 40,
              boxShadow: 2,
              "&:hover": {
                backgroundColor: "error.dark",
                transform: "scale(1.1)",
                boxShadow: 4,
              },
              transition: "all 0.2s ease-in-out",
            }}
          >
            <DeleteIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      </Box>
      <CardMedia
        component="img"
        height="300"
        image={book.imageUrl}
        alt={book.title.toLowerCase()}
        sx={{
          objectFit: "contain",
        }}
      />
      <CardContent
        sx={{ position: "relative", paddingBottom: "16px !important" }}
      >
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
            marginBottom: "16px",
            fontFamily: "poppins",
          }}
        >
          ${book.price}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
