import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Book, CartItem, User } from "../types/types";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cartItemService } from "../Services/cart-item.service";
import { toast } from "react-toastify";
import { useAuthStatus } from "./AuthStatusContext";
import { isAxiosError } from "axios";

type ShoppingCartContext = {
  openCart: () => void;
  closeCart: () => void;
  isOpenCart: boolean;
  cartQuantity: number;
  cartTotal: number;
  getItemQuantity: (productId: number) => number;
  increaseCartQuantity: (
    productId: number,
    book: Book,
    quantity?: number
  ) => boolean;
  updateCartItemQuantity: (productId: number, quantity: number) => boolean;
  removeFromCart: (productId: number) => boolean;
  clearCart:()=>boolean;
  cartItems: CartItem[];
};

const ShoppingCartContext = createContext({} as ShoppingCartContext);

export const useShoppingCart = () => {
  return useContext(ShoppingCartContext);
};

export const ShoppingCartProvider = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated, openAuthDialog } = useAuthStatus();
  const queryClient = useQueryClient();
  const { data: cartItems = [] } = useQuery<CartItem[]>({
    queryFn: async () => await cartItemService.getUserCart(),
    queryKey: ["cart"],
    enabled: isAuthenticated,
  });

  const [isOpenCart, setIsOpenCart] = useState<boolean>(false);

  const addToCartMutation = useMutation({
    mutationFn: async (item: CartItem) => {
      return await cartItemService.addToCart(item);
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });

      toast.success("Item added successfully to cart");
      setIsOpenCart(true);
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Adding failed:", message);
        toast.error(message);
      } else {
        console.error("Unexpected error:", error);
        toast.error("Failed to add item to cart");
      }
    },
  });

  const removeFromCartMutation = useMutation({
    mutationFn: async (bookId: number) => {
      return await cartItemService.removeFromCart(bookId);
    },
    onSuccess: (data, bookId) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Removing failed:", message);
        toast.error(message);
      } else {
        console.error("Unexpected error:", error);
        toast.error("Failed to remove item from cart");
      }
    },
  });

  const updateCartItemMutation = useMutation({
    mutationFn: async ({
      productId,
      quantity,
    }: {
      productId: number;
      quantity: number;
    }) => {
      return await cartItemService.updateCartItem(productId, quantity);
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Update failed:", message);
        toast.error(message);
      } else {
        console.error("Unexpected error:", error);
        toast.error("Failed to update cart item");
      }
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      return await cartItemService.clearCart();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error) => {
      if (isAxiosError(error) && error.response) {
        const message = error.response.data.message;
        console.error("Clearing cart failed:", message);
        toast.error(message);
      } else {
        console.error("Unexpected error:", error);
        toast.error("Failed to clear cart");
      }
    },
  });


  const cartQuantity =
    cartItems?.reduce((quantity, item) => item.quantity + quantity, 0) || 0;
  const cartTotal =
    cartItems?.reduce(
      (total, item) => item.quantity * item.book.price + total,
      0
    ) || 0;

    

  const findItem = (productId: number) =>
    cartItems?.find((item: CartItem) => item.bookId === productId);

  const getItemQuantity = (productId: number) => {
    return findItem(productId)?.quantity || 0;
  };

  const openCart = () => setIsOpenCart(true);

  const closeCart = () => setIsOpenCart(false);

  const increaseCartQuantity = (
    productId: number,
    book: Book,
    quantity: number = 1
  ) => {
    if (!isAuthenticated) {
      toast.info("Please sign in to add item to cart");
      openAuthDialog();
      return false;
    }

    addToCartMutation.mutate({ bookId: productId, quantity, book });
    return addToCartMutation.isSuccess;
  };

  const updateCartItemQuantity = (productId: number, quantity: number) => {
    if (!isAuthenticated) {
      toast.error("Please sign in to update cart");
      return false;
    }

    updateCartItemMutation.mutate({ productId, quantity });
    return updateCartItemMutation.isSuccess;
  };

  const removeFromCart = (productId: number) => {
    if (!isAuthenticated) {
      toast.error("Please sign in to remove item from cart");
      return false;
    }

    removeFromCartMutation.mutate(productId);
    return removeFromCartMutation.isSuccess;
  };

  const clearCart = () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to clear the cart");
      return false;
    }

    clearCartMutation.mutate();
    return clearCartMutation.isSuccess;
  };

  return (
    <ShoppingCartContext.Provider
      value={{
        openCart,
        closeCart,
        isOpenCart,
        cartQuantity,
        cartTotal,
        getItemQuantity,
        increaseCartQuantity,
        updateCartItemQuantity,
        removeFromCart,
        cartItems,
        clearCart
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
};
