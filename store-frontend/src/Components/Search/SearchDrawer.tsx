import { alpha, Drawer, InputBase, styled, Box, Typography, CircularProgress } from "@mui/material";
import { useEffect, useState, type FC } from "react";
import SearchIcon from "@mui/icons-material/Search";
import { useBooksQuery } from "../../Hooks/useBooksQuery";
import type { Book } from "../../types/types";
import SearchItem from "./SearchItem";

interface SearchProps {
  open: boolean;
  toggleDrawer: (newOpen: boolean) => () => void;
}

const Search = styled("div")(({ theme }) => ({
  position: "sticky", 
  top: 0,
  zIndex: 1,
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  padding: theme.spacing(2, 0),
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const SearchBox = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.grey[300], 0.3),
  "&:hover": {
    backgroundColor: alpha(theme.palette.grey[300], 0.5),
  },
  width: "100%",
  maxWidth: "600px",
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    width: "100%",
  },
}));

const SearchDrawer: FC<SearchProps> = ({ open, toggleDrawer }) => {
  const [searchInput, setSearchInput] = useState<string>("");
  const [searchResult, setSearchResult] = useState<Book[]>([]);
  const { data: books, isLoading } = useBooksQuery();



  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(event.target.value.toLowerCase());
  };

  const closeDrawer =() =>{
    toggleDrawer(false)();
    setSearchInput("");
  }

  useEffect(() => {
    if (searchInput === "") {
      setSearchResult(books)
    } else {
      const filtered = books?.filter((book: Book) => {
        return (
          book.title.toLowerCase().includes(searchInput) ||
          book.author.toLowerCase().includes(searchInput)
        );
      });
      setSearchResult(filtered || []);
    }
  }, [searchInput, books]);

  return (
    <Drawer
      anchor="top"
      open={open}
      onClose={closeDrawer}
      PaperProps={{
        sx: {
          height: "auto",
          maxHeight: "70vh",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <Search>
        <SearchBox>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            value={searchInput}
            onChange={handleInputChange}
            placeholder="Search Book…"
            inputProps={{ "aria-label": "search" }}
            autoFocus
          />
        </SearchBox>
      </Search>

      <Box
        sx={{
          overflowY: "auto",
          px: 3,
          py: 2,
          flexGrow: 1,
        }}
      >
        {isLoading ? (
          <CircularProgress />
        ) : searchResult && searchResult.length <= 0 ? (
          <Typography>No result for "{searchInput}"</Typography>
        ) : (
          searchResult?.map((result) => (
            <SearchItem key={result.id} book={result} onClick={closeDrawer} />
          ))
        )}
      </Box>
    </Drawer>
  );
};

export default SearchDrawer;
