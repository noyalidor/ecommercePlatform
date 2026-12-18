import React, { type FC } from "react";
import type { Category } from "../types/types";
import { useQuery } from "@tanstack/react-query";
import { bookService } from "../Services/book.service";
import { Box, CircularProgress, Typography } from "@mui/material";
import ItemsDisplay from "../Components/ItemsDisplay/ItemsDisplay";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
interface ShopCategoryProps {
  category: Category;
}

const ShopCategory: FC<ShopCategoryProps> = ({ category }) => {
  const { data ,isFetching, isError} = useQuery({
    queryFn: async () => await bookService.getBooksByCategory(category.id),
    queryKey: [`${category.name.toLowerCase()}-books`],
  });
  return (
    <div>
      {" "}
      <Typography
        sx={{
          fontWeight: "500",
          marginTop: "6px",
          color: "#2e4a3f",
          fontFamily: "poppins",
        }}
        variant="h3"
      >
        {category.name.toUpperCase()}
      </Typography>
      {isFetching || isError ? (
        <Box
          sx={{
            padding: "20vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {isError ? (
            <ErrorOutlineIcon sx={{ fontSize: 100 }} />
          ) : (
            <CircularProgress size={100} sx={{ color: "#2e4a3f" }} />
          )}
        </Box>
      ) : (
        <ItemsDisplay items={data} />
      )}
    </div>
  );
};

export default ShopCategory;
