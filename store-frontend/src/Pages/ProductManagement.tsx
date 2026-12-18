import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Paper,
  InputAdornment,
  Fab,
  Container,
} from "@mui/material";
import {
  Add as AddIcon,
  Search as SearchIcon,
  PhotoCamera as PhotoCameraIcon,
  ShoppingCart as ShoppingCartIcon,
} from "@mui/icons-material";
import AddEditProductDialog from "../Components/Dialogs/AddEditProductDialog";
import type { Book, User } from "../types/types";
import { useCloudinaryUpload } from "../Hooks/useCloudinaryUpload";
import { useBooksQuery } from "../Hooks/useBooksQuery";
import ProductCard from "../Components/ProductCard";
import { bookService } from "../Services/book.service";
import { toast } from "react-toastify";
import { isAxiosError } from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStatus } from "../Context/AuthStatusContext";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";

// Mock data types
interface Category {
  id: number;
  name: string;
}

interface Genre {
  id: number;
  name: string;
}

const AdminProductsPage = () => {
  const [openProductDialog, setOpenProductDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Book | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const queryClient = useQueryClient();
  const { data: books } = useBooksQuery();
  const { isAuthenticated } = useAuthStatus();
  const user:Pick<User,"email"|"role"> |null = useAuthUser();

  const resetForm = () => {
    setFormData({
      title: "",
      author: "",
      description: "",
      price: 0,
      imageUrl: "",
      category: undefined,
      genres: [],
    });
    setFormErrors([]);
    setImageFile(null);
  };

  const [formData, setFormData] = useState<Partial<Book>>({
    title: "",
    author: "",
    description: "",
    price: 0,
    imageUrl: "",
    category: undefined,
    genres: [],
  });

  const { mutate: uploadImage, isPending: isUploading } = useCloudinaryUpload();

  const createNewBookMutation = useMutation({
    mutationFn: async (book: Book) => {
      return await bookService.addNewBook(book);
    },
    onSuccess: (data, book) => {
      toast.success("Book added successfully!");
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Error adding book:", message);
        if (!isAuthenticated) {
          toast.error("Error adding book. Please sign in and try again.");
        } else {
          toast.error("Error adding book. Please try again.");
        }
      } else {
        console.error("Unexpected error:", error);
      }
    },
  });

  const updateBookMutation = useMutation({
    mutationFn: async (book: Book) => {
      return await bookService.updateBook(book);
    },
    onSuccess: (data, book) => {
      toast.success("Book updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Error updating book:", message);
        if (!isAuthenticated) {
          toast.error("Error updating book. Please sign in and try again.");
        } else {
          toast.error("Error updating book. Please try again.");
        }
      } else {
        console.error("Unexpected error:", error);
      }
    },
  });

  const deleteBookMutation = useMutation({
    mutationFn: async (bookId: number) => {
      return await bookService.deleteBook(bookId);
    },
    onSuccess: (data, book) => {
      toast.success("Book deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Error deleting book:", message);
        toast.error("Error deleting book. Please try again.");
      } else {
        console.error("Unexpected error:", error);
      }
    },
  });

  const isLoading =
    updateBookMutation.isPending ||
    createNewBookMutation.isPending ||
    isUploading;

  const getBookFromForm = () => {
    return {
      title: formData.title!,
      author: formData.author!,
      description: formData.description!,
      price: formData.price!,
      category: formData.category,
      genres: formData.genres,
    };
  };

  const addNewProduct = (imageUrl: string) => {
    const newProduct: Book = { ...getBookFromForm(), imageUrl: imageUrl };
    createNewBookMutation.mutate(newProduct, {
      onSuccess: () => {
        handleCloseDialog();
      },
    });
  };

  const updateProduct = (imageUrl: string) => {
    const newProduct: Book = { ...getBookFromForm(), imageUrl: imageUrl };

    updateBookMutation.mutate(Object.assign(editingProduct!, newProduct), {
      onSuccess: () => {
        handleCloseDialog();
      },
    });
  };

  const handleSubmit = () => {
    if (imageFile) {
      uploadImage(imageFile, {
        onSuccess: (data) => {
          if (editingProduct) {
            updateProduct(data.url);
          } else {
            addNewProduct(data.url);
          }
        },
        onError: () => {
          toast.error("Image upload failed.");
        },
      });
    } else {
      const mergedBook = Object.assign(editingProduct!, getBookFromForm());
      updateBookMutation.mutate(mergedBook, {
        onSuccess: () => {
          handleCloseDialog();
        },
      });
    }
  };

  const handleEdit = (book: Book) => {
    setEditingProduct(book);
    setFormData(book);
    setOpenProductDialog(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteBookMutation.mutate(id);
    }
  };

  const handleOpenDialog = () => {
    setEditingProduct(null);
    resetForm();
    setOpenProductDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenProductDialog(false);
    setEditingProduct(null);
    resetForm();
  };

  const filteredProducts = books?.filter(
    (product: Book) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container maxWidth="xl" sx={{ py: 4, fontFamily: "Poppins, sans-serif" }}>
      { !isAuthenticated ? <Typography>Please sign in first</Typography>:( user!.role!=="admin"?<Typography>You don't have permission</Typography>:
        <>
          <Typography
            sx={{
              fontWeight: "500",
              marginTop: "6px",
              fontFamily: "Poppins, sans-serif",
              color: "#2e4a3f",
            }}
            variant="h3"
          >
            Products Management
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "center",
              alignItems: { xs: "stretch", md: "center" },
              gap: { xs: 2, md: 4 },
              mt: 3,
              mb: 4,
            }}
          >
            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                alignSelf: { xs: "center", md: "auto" },
                order: { xs: 3, md: 1 },
              }}
            >
              {filteredProducts?.length}{" "}
              {filteredProducts?.length !== 1 ? "items" : "item"}
            </Typography>

            <Button
              onClick={handleOpenDialog}
              variant="outlined"
              sx={{
                color: "white",
                background: "#2e4a3f",
                borderColor: "#2e4a3f",
                fontFamily: "Poppins, sans-serif",
                fontSize: 16,
                height: "48px",
                minWidth: "200px",
                order: { xs: 1, md: 2 },
                "&:hover": {
                  backgroundColor: "#1e3429",
                  borderColor: "#1e3429",
                },
              }}
              disabled={createNewBookMutation.isPending || isUploading}
            >
              {createNewBookMutation.isPending || isUploading ? (
                "Saving..."
              ) : (
                <>
                  <AddIcon sx={{ mr: 1 }} /> Add New Book
                </>
              )}
            </Button>

            <TextField
              sx={{
                minWidth: { xs: "100%", md: "400px" },
                order: { xs: 2, md: 3 },
                "& .MuiInputBase-input": {
                  fontFamily: "Poppins, sans-serif",
                },
                "& .MuiInputBase-input::placeholder": {
                  fontFamily: "Poppins, sans-serif",
                },
              }}
              variant="outlined"
              placeholder="Search products by title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Products Layout */}
          <Box mb={3}>
            {!filteredProducts || filteredProducts?.length === 0 ? (
              <Paper elevation={1} sx={{ p: 6, textAlign: "center" }}>
                <Typography
                  variant="h6"
                  color="text.secondary"
                  gutterBottom
                  sx={{ fontFamily: "Poppins, sans-serif" }}
                >
                  No products found
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 3, fontFamily: "Poppins, sans-serif" }}
                >
                  {searchTerm
                    ? "Try adjusting your search terms"
                    : "Get started by adding your first product"}
                </Typography>
                <Button
                  onClick={handleOpenDialog}
                  variant="outlined"
                  sx={{
                    color: "white",
                    background: "#2e4a3f",
                    borderColor: "#2e4a3f",
                    fontFamily: "Poppins, sans-serif",
                    fontSize: 16,
                    height: "48px",
                    "&:hover": {
                      backgroundColor: "#1e3429",
                      borderColor: "#1e3429",
                    },
                  }}
                  disabled={createNewBookMutation.isPending || isUploading}
                >
                  {createNewBookMutation.isPending || isUploading ? (
                    "Saving..."
                  ) : (
                    <>
                      <AddIcon sx={{ mr: 1 }} /> Add New Book
                    </>
                  )}
                </Button>
              </Paper>
            ) : (
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 3,
                  alignItems: "stretch",
                }}
              >
                {filteredProducts?.map((product: Book) => (
                  <Box
                    key={product.id}
                    sx={{
                      flex: {
                        xs: "1 1 100%", // Full width on mobile
                        sm: "1 1 calc(50% - 12px)", // 2 columns on small screens
                        md: "0 1 300px", // Fixed width on medium+ screens
                        lg: "0 1 300px", // Maintain fixed width
                      },
                      maxWidth: "300px",
                      minWidth: { xs: "280px", sm: "300px" },
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <ProductCard
                      book={product}
                      handleDelete={handleDelete}
                      handleEdit={handleEdit}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </Box>

          <AddEditProductDialog
            open={openProductDialog}
            handleCloseDialog={handleCloseDialog}
            editingProduct={editingProduct}
            formData={formData}
            setFormData={setFormData}
            handleSubmit={handleSubmit}
            formErrors={formErrors}
            setFormErrors={setFormErrors}
            setImageFile={setImageFile}
            isLoading={isLoading}
          />

          {/* Floating Action Button for Mobile */}
          <Fab
            color="primary"
            aria-label="add"
            onClick={handleOpenDialog}
            sx={{
              position: "fixed",
              bottom: 16,
              right: 16,
              display: { xs: "flex", md: "none" },
              background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
            }}
          >
            <AddIcon />
          </Fab>
        </>)
      }
    </Container>
  );
};

export default AdminProductsPage;
