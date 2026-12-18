import {
  Alert,
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputAdornment,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useState, type Dispatch, type FC, type SetStateAction } from "react";
import {
  PhotoCamera as PhotoCameraIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  CloudUpload as CloudUploadIcon,
  Image as ImageIcon,
  Edit as EditIcon,
  Add as AddIcon,
  Description as DescriptionIcon,
  MenuBook as MenuBookIcon,
  Info as InfoIcon,
} from "@mui/icons-material";
import { useCategoriesQuery } from "../../Hooks/useCategoriesQuery";
import { useGeneresQuery } from "../../Hooks/useGeneresQuery";
import type { Book, Category, Genre } from "../../types/types";

interface AddEditProductDialogProps {
  open: boolean;
  handleCloseDialog: () => void;
  editingProduct: Book | null;
  formData: Partial<Book>;
  setFormData: Dispatch<SetStateAction<Partial<Book>>>;
  handleSubmit: () => void;
  formErrors: string[];
  setFormErrors: Dispatch<SetStateAction<string[]>>;
  setImageFile: Dispatch<SetStateAction<File | null>>;
  isLoading:boolean;
}

const AddEditProductDialog: FC<AddEditProductDialogProps> = ({
  open,
  handleCloseDialog,
  editingProduct,
  formData,
  setFormData,
  handleSubmit,
  formErrors,
  setFormErrors,
  setImageFile,
  isLoading,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));

  const { data: genres } = useGeneresQuery();
  const { data: categories } = useCategoriesQuery();

  const validateForm = (): boolean => {
    const errors: string[] = [];

    if (!formData.title?.trim()) errors.push("Title is required");
    if (!formData.author?.trim()) errors.push("Author is required");
    if (!formData.imageUrl?.trim()) errors.push("Image is required");
    if (!formData.price || formData.price <= 0)
      errors.push("Price must be greater than 0");

    setFormErrors(errors);
    return errors.length === 0;
  };

  const handleInputChange =
    (field: keyof Book) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value =
        field === "price"
          ? parseFloat(event.target.value) || 0
          : event.target.value;
      setFormData((prev) => ({ ...prev, [field]: value }));
    };

  const handleCategoryChange = (event: any) => {
    const categoryId = event.target.value;
    const category = categories?.find((c: Category) => c.id === categoryId);
    setFormData((prev) => ({ ...prev, category }));
  };

  const handleGenreChange = (event: any) => {
    const selectedGenreIds = event.target.value as number[];
    const selectedGenres = genres?.filter((genre: Genre) =>
      selectedGenreIds.includes(genre.id)
    );
    setFormData((prev) => ({ ...prev, genres: selectedGenres }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const imageUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, imageUrl }));
    }
  };

  const selectedGenreIds = formData.genres?.map((genre) => genre.id) || [];

  return (
    <Dialog
      open={open}
      onClose={handleCloseDialog}
      maxWidth="md"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          borderRadius: isMobile ? 0 : 3,
          fontFamily: "Poppins, sans-serif",
          maxHeight: "95vh",
        },
      }}
    >
      <DialogTitle
        sx={{
          backgroundColor: "#2e4a3f",
          color: "white",
          pb: 2,
          pt: 3,
          fontFamily: "Poppins, sans-serif",
        }}
      >
        <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
          {editingProduct ? (
            <EditIcon sx={{ fontSize: isMobile ? 24 : 28 }} />
          ) : (
            <AddIcon sx={{ fontSize: isMobile ? 24 : 28 }} />
          )}
          <Typography
            variant={isMobile ? "h6" : "h5"}
            sx={{
              fontWeight: "bold",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            {editingProduct ? "Edit Product" : "Add New Product"}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          p: isMobile ? 2 : 4,
          fontFamily: "Poppins, sans-serif",
          backgroundColor: "#f8f9ff",
        }}
      >
        {formErrors.length > 0 && (
          <Alert
            severity="error"
            sx={{
              mb: 3,
              borderRadius: 2,
              fontFamily: "Poppins, sans-serif",
            }}
          >
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {formErrors.map((error, index) => (
                <li key={index} style={{ fontFamily: "Poppins, sans-serif" }}>
                  {error}
                </li>
              ))}
            </ul>
          </Alert>
        )}

        <Stack spacing={3}>
          {/* Image Upload Section - Made Smaller */}
          <Card
            elevation={2}
            sx={{
              borderRadius: 3,
              backgroundColor: "#f5f7fa",
            }}
          >
            <CardContent sx={{ textAlign: "center", p: 2 }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={1}
                mb={2}
              >
                <PhotoCameraIcon sx={{ color: "#2e4a3f" }} />
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: "bold",
                    fontFamily: "Poppins, sans-serif",
                    color: "#333",
                  }}
                >
                  Product Image *
                </Typography>
              </Box>

              <input
                accept="image/*"
                style={{ display: "none" }}
                id="image-upload"
                type="file"
                onChange={handleImageUpload}
              />
              <label htmlFor="image-upload">
                <Button
                  variant="contained"
                  component="span"
                  startIcon={<CloudUploadIcon />}
                  sx={{
                    py: 1,
                    px: 3,
                    borderRadius: 25,
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: "bold",
                    backgroundColor: "#2e4a3f",
                    "&:hover": {
                      backgroundColor: "#1e3329",
                    },
                  }}
                >
                  {formData.imageUrl ? "Change Image" : "Upload Image"}
                </Button>
              </label>

              {formData.imageUrl && (
                <Box mt={2}>
                  <img
                    src={formData.imageUrl}
                    alt="Preview"
                    style={{
                      width: isMobile ? 80 : 100,
                      height: isMobile ? 100 : 120,
                      objectFit: "cover",
                      borderRadius: 12,
                      boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                      border: "2px solid white",
                    }}
                  />
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Basic Information */}
          <Card elevation={2} sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" gap={1} mb={3}>
                <MenuBookIcon sx={{ color: "#2e4a3f" }} />
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    fontFamily: "Poppins, sans-serif",
                    color: "#333",
                  }}
                >
                  Basic Information
                </Typography>
              </Box>

              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Title"
                  value={formData.title || ""}
                  onChange={handleInputChange("title")}
                  error={formErrors.some((e) => e.includes("Title"))}
                  required
                  inputProps={{
                    autoComplete: "off",
                    spellCheck: false,
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      fontFamily: "Poppins, sans-serif",
                    },
                    "& .MuiInputLabel-root": {
                      fontFamily: "Poppins, sans-serif",
                    },
                  }}
                />

                <TextField
                  fullWidth
                  label="Author"
                  value={formData.author || ""}
                  onChange={handleInputChange("author")}
                  error={formErrors.some((e) => e.includes("Author"))}
                  required
                  inputProps={{
                    autoComplete: "off",
                    spellCheck: false,
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      fontFamily: "Poppins, sans-serif",
                    },
                    "& .MuiInputLabel-root": {
                      fontFamily: "Poppins, sans-serif",
                    },
                  }}
                />

                <Box
                  display="flex"
                  flexDirection={isMobile ? "column" : "row"}
                  gap={2}
                >
                  <TextField
                    fullWidth
                    label="Price"
                    type="number"
                    inputProps={{
                      min: 0,
                      step: 0.01,
                      autoComplete: "off",
                    }}
                    value={formData.price || ""}
                    onChange={handleInputChange("price")}
                    error={formErrors.some((e) => e.includes("Price"))}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">$</InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        fontFamily: "Poppins, sans-serif",
                      },
                      "& .MuiInputLabel-root": {
                        fontFamily: "Poppins, sans-serif",
                      },
                    }}
                  />

                  <FormControl fullWidth>
                    <InputLabel sx={{ fontFamily: "Poppins, sans-serif" }}>
                      Category
                    </InputLabel>
                    <Select
                      value={formData.category?.id || ""}
                      onChange={handleCategoryChange}
                      label="Category"
                      sx={{
                        borderRadius: 2,
                        fontFamily: "Poppins, sans-serif",
                      }}
                    >
                      <MenuItem
                        value=""
                        sx={{ fontFamily: "Poppins, sans-serif" }}
                      >
                        <em>Select Category</em>
                      </MenuItem>
                      {categories?.map((category: Category) => (
                        <MenuItem
                          key={category.id}
                          value={category.id}
                          sx={{ fontFamily: "Poppins, sans-serif" }}
                        >
                          {category.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Description and Genres */}
          <Card elevation={2} sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" gap={1} mb={3}>
                <DescriptionIcon sx={{ color: "#2e4a3f" }} />
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    fontFamily: "Poppins, sans-serif",
                    color: "#333",
                  }}
                >
                  Additional Details
                </Typography>
              </Box>

              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Description (Optional)"
                  multiline
                  rows={4}
                  value={formData.description || ""}
                  onChange={handleInputChange("description")}
                  inputProps={{
                    autoComplete: "off",
                    spellCheck: true,
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      fontFamily: "Poppins, sans-serif",
                    },
                    "& .MuiInputLabel-root": {
                      fontFamily: "Poppins, sans-serif",
                    },
                  }}
                />

                <FormControl fullWidth>
                  <InputLabel sx={{ fontFamily: "Poppins, sans-serif" }}>
                    Genres
                  </InputLabel>
                  <Select
                    multiple
                    value={selectedGenreIds}
                    onChange={handleGenreChange}
                    input={<OutlinedInput label="Genres" />}
                    renderValue={(selected) => (
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                        {(selected as number[]).map((value) => {
                          const genre = genres?.find(
                            (g: Genre) => g.id === value
                          );
                          return (
                            <Chip
                              key={value}
                              label={genre?.name}
                              size="small"
                              sx={{
                                fontFamily: "Poppins, sans-serif",
                                backgroundColor: "#e8f4f0",
                                color: "#2e4a3f",
                              }}
                            />
                          );
                        })}
                      </Box>
                    )}
                    sx={{
                      borderRadius: 2,
                      fontFamily: "Poppins, sans-serif",
                    }}
                  >
                    {genres?.map((genre: Genre) => (
                      <MenuItem
                        key={genre.id}
                        value={genre.id}
                        sx={{ fontFamily: "Poppins, sans-serif" }}
                      >
                        <Checkbox
                          checked={selectedGenreIds.includes(genre.id)}
                          sx={{ mr: 1 }}
                        />
                        <ListItemText
                          primary={genre.name}
                          sx={{
                            "& .MuiTypography-root": {
                              fontFamily: "Poppins, sans-serif",
                            },
                          }}
                        />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </DialogContent>

      <DialogActions
        sx={{
          p: 3,
          backgroundColor: "#f8f9fa",
          borderTop: "1px solid #e9ecef",
        }}
      >
        <Box
          display="flex"
          flexDirection={isMobile ? "column" : "row"}
          gap={2}
          width="100%"
          justifyContent="flex-end"
        >
          <Button
            onClick={handleCloseDialog}
            startIcon={<CancelIcon />}
            variant="outlined"
            sx={{
              py: 1.5,
              px: 4,
              borderRadius: 25,
              fontFamily: "Poppins, sans-serif",
              fontWeight: "bold",
              borderColor: "#6c757d",
              color: "#6c757d",
              minWidth: isMobile ? "100%" : "auto",
              "&:hover": {
                borderColor: "#5a6268",
                backgroundColor: "#f8f9fa",
              },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (validateForm()) {
                handleSubmit();
              }
            }}
            startIcon={<SaveIcon />}
            variant="contained"
            sx={{
              py: 1.5,
              px: 4,
              borderRadius: 25,
              fontFamily: "Poppins, sans-serif",
              fontWeight: "bold",
              backgroundColor: "#2e4a3f",
              minWidth: isMobile ? "100%" : "auto",
              "&:hover": {
                backgroundColor: "#1e3329",
              },
            }}
          >
            {isLoading
              ? "Saving..."
              : (editingProduct
              ? "Update Product"
              : "Add Product")}
          </Button>
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default AddEditProductDialog;
