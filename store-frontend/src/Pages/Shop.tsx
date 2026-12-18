
import ItemsDisplay from "../Components/ItemsDisplay/ItemsDisplay";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useBooksQuery } from "../Hooks/useBooksQuery";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const Shop = () => {
  const { data, isFetching, isError } = useBooksQuery();

  return (
    <>
      <Typography
        sx={{
          fontWeight: "500",
          marginTop: "6px",
          fontFamily: "poppins",
          color: "#2e4a3f",
        }}
        variant="h3"
      >
        BROWSE BOOKS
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
          { isError ?(
          <ErrorOutlineIcon sx={{ fontSize: 100 }} />):
          <CircularProgress size={100} sx={{ color: "#2e4a3f" }} />}
        </Box>
      ) : (
        <ItemsDisplay items={data} />
      )}
    </>
  );
};

export default Shop;
