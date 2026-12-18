import { useMemo, useState, type FC } from "react";
import "./ItemsDisplay.css";
import type { Book, Genre } from "../../types/types";
import Item from "../Item/item";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import { Box, Button, Grid, Typography } from "@mui/material";
import { genreService } from "../../Services/genre.service";
import { useQuery } from "@tanstack/react-query";
import FilterDialog from "../Dialogs/FilterDialog";
import TuneIcon from "@mui/icons-material/Tune";
import { Tune } from "@mui/icons-material";
import { useGeneresQuery } from "../../Hooks/useGeneresQuery";
interface ItemsDisplayProps {
  items: Book[];
}

const sortOptions = [
  { name: "Title", value: "title" },
  { name: "Author", value: "author" },
  { name: "Price: Low to High", value: "low-price" },
  { name: "Price: High to Low", value: "high-price" },
];
const ItemsDisplay: FC<ItemsDisplayProps> = ({ items = [] }) => {
  const [sort, setSort] = useState<string>("");
  const [openFilterDialog, setOpenFilterDialog] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);

  const { data: genres } = useGeneresQuery();

  const handleClickOpen = () => {
    setOpenFilterDialog(true);
  };
  const handleClose = () => {
    setOpenFilterDialog(false);
  };

  const handleChange = (event: SelectChangeEvent) => {
    setSort(event.target.value);
  };

  const filteredAndSortedItems = useMemo(() => {
    let filtered = [...items];

    if (selectedGenres.length > 0) {
      filtered = filtered.filter((item) =>
        item?.genres?.some((genre: Genre) => selectedGenres.includes(genre.id))
      );
    }

    if (sort === "") {
      return filtered;
    }

    switch (sort) {
      case "title":
        return filtered.sort((a, b) =>
          a.title.toLowerCase().localeCompare(b.title.toLowerCase())
        );

      case "author":
        return filtered.sort((a, b) =>
          a.author.toLowerCase().localeCompare(b.author.toLowerCase())
        );

      case "low-price":
        return filtered.sort((a, b) => a.price - b.price);

      case "high-price":
        return filtered.sort((a, b) => b.price - a.price);

      default:
        return items;
    }
  }, [sort, items, selectedGenres]);

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          gap: "30px",
        }}
      >
        <FormControl
          variant="standard"
          sx={{ m: 1, minWidth: 120, alignItems: "left", color: "#2e4a3f" }}
        >
          <InputLabel
            sx={{ fontFamily: "poppins" }}
            id="demo-simple-select-standard-label"
          >
            Sort by
          </InputLabel>
          <Select
            labelId="demo-simple-select-standard-label"
            id="demo-simple-select-standard"
            value={sort}
            sx={{ fontFamily: "poppins" }}
            onChange={handleChange}
            label="Sort By"
          >
            <MenuItem value="" sx={{ fontFamily: "poppins" }}>
              <em>None</em>
            </MenuItem>
            {sortOptions.map((option) => (
              <MenuItem sx={{ fontFamily: "poppins" }} value={option.value}>
                {option.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Typography sx={{ fontFamily: "poppins", marginTop: "28px" }}>
          {filteredAndSortedItems?.length}{" "}
          {filteredAndSortedItems?.length > 1 ? "items" : "item"}
        </Typography>
        <Button
          variant="outlined"
          sx={{
            color: "#2e4a3f",
            borderColor: "#2e4a3f",
            fontFamily: "poppins",
            fontSize: 16,
            height: "36px",
            marginTop: "20px",
            className: "open-filter-btn",
          }}
          onClick={handleClickOpen}
        >
          <Tune />
          &nbsp;&nbsp;filter
        </Button>
      </Box>
      <div className="items-display">
        <div className="items">
          {filteredAndSortedItems?.map((book: Book) => (
            <Item book={book} key={book.id} />
          ))}
        </div>
      </div>
      <FilterDialog
        open={openFilterDialog}
        handleClose={handleClose}
        genres={genres}
        onApplyFilters={(selectedGenres: number[]) =>
          setSelectedGenres(selectedGenres)
        }
      />
    </>
  );
};

export default ItemsDisplay;
