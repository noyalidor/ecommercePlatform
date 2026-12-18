import { type FC, useState } from "react";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { Checkbox, FormControlLabel, FormGroup } from "@mui/material";

import type { Genre } from "../../types/types";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

interface FilterDialogProps {
  open: boolean;
  handleClose: () => void;
  genres: Genre[];
  onApplyFilters?: (selectedGenreIds: number[]) => void;
}

const FilterDialog: FC<FilterDialogProps> = ({
  open,
  handleClose,
  genres,
  onApplyFilters,
}) => {
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);

  const handleCheckboxChange = (genreId: number) => {
    setSelectedGenres((prev) =>
      prev.includes(genreId)
        ? prev.filter((id) => id !== genreId)
        : [...prev, genreId]
    );
  };

  const handleSave = () => {
    if (onApplyFilters) {
      onApplyFilters(selectedGenres);
    }

    handleClose();
  };

  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
    >
      <DialogTitle
        sx={{ m: 0, p: 2, fontFamily: "poppins" }}
        id="customized-dialog-title"
      >
        Filter Books
      </DialogTitle>
      <IconButton
        aria-label="close"
        onClick={handleClose}
        sx={(theme) => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
        })}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent dividers>
        <FormGroup>
          {genres?.map((genre) => (
            <FormControlLabel
              sx={{
                "& .MuiTypography-root": {
                  fontFamily: "poppins",
                },
              }}
              key={genre.id}
              control={
                <Checkbox
                  checked={selectedGenres.includes(genre.id)}
                  onChange={() => handleCheckboxChange(genre.id)}
                />
              }
              label={genre.name}
            />
          ))}
        </FormGroup>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleSave}
          sx={{
            backgroundColor: "#2e4a3f",
            color: "white",
            fontFamily: "poppins",
            fontSize: 16,
          }}
        >
          Save changes
        </Button>
      </DialogActions>
    </BootstrapDialog>
  );
};

export default FilterDialog;
