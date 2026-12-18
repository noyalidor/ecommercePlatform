import { Box, Button, Drawer, Typography } from '@mui/material'
import { type FC } from 'react'
import CartItem from './CartItem';
import { useShoppingCart } from '../../Context/ShoppingCartContext';
import { Navigate, useNavigate } from 'react-router-dom';

interface CartProps {
  open: boolean;
  toggleDrawer: (newOpen: boolean) => () => void;
}

const Cart:FC<CartProps> = ({open,toggleDrawer}) => {

    const navigate = useNavigate();
    const {cartItems,cartQuantity,cartTotal}=useShoppingCart();

    const handleCheckout=()=>{
        navigate("/checkout");
        toggleDrawer(false)();
    }
    

  return (
    <div>
      <Drawer
      
        open={open}
        onClose={toggleDrawer(false)}
        sx={{
          width: "30%",
          minWidth: "30%",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontFamily: "poppins",
            fontWeight: 600,
            color: "#2e4a3f",
            mb: 2,
            mt: 2,
            textAlign: "center",
          }}
        >
          Shopping Cart ({cartQuantity})
        </Typography>
        {cartQuantity === 0 ? (
          <Box
            sx={{
              p: 2,
              display: "flex",
              flexDirection: "column",
              height: "100%",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                textAlign: "center",
                mt: 4,
                color: "text.secondary",
                fontFamily: "poppins",
              }}
            >
              Cart is empty
            </Typography>
          </Box>
        ) : (
          <>
            {/* Scrollable Content Area */}
            <Box sx={{ flex: 1, overflow: "auto", p: 2 }}>
              {/* Cart Header */}

              {/* Cart Items */}
              {cartItems.map((item) => (
                <CartItem
                  key={item.bookId}
                  bookId={item.bookId}
                  currQuantity={item.quantity}
                />
              ))}
            </Box>

            {/* Fixed Bottom Section */}
            <Box
              sx={{
                p: 2,
                backgroundColor: "#fff",
                borderTop: "1px solid #e0e0e0",
              }}
            >
              {/* Total Price */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                  p: 2,
                  backgroundColor: "#f8f9fa",
                  borderRadius: 2,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "poppins",
                    fontWeight: 600,
                    color: "#2e4a3f",
                  }}
                >
                  Total:
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: "poppins",
                    fontWeight: 700,
                    color: "#2e4a3f",
                  }}
                >
                  ${cartTotal.toFixed(2)}
                </Typography>
              </Box>

              {/* Place Order Button */}
              <Button
                fullWidth
                variant="contained"
                size="large"
                disabled={!cartItems || cartItems.length === 0}
                onClick={handleCheckout}
                sx={{
                  fontFamily: "poppins",
                  fontWeight: 600,
                  textTransform: "none",
                  borderRadius: 2,
                  padding: "12px 24px",
                  fontSize: "1.1rem",
                  backgroundColor: "#2e4a3f",
                  "&:hover": {
                    backgroundColor: "#1e3429",
                  },
                  "&:disabled": {
                    backgroundColor: "#cccccc",
                    color: "#666666",
                  },
                }}
              >
                Checkout
              </Button>

              {/* Continue Shopping Button */}
              <Button
                fullWidth
                variant="outlined"
                size="medium"
                onClick={toggleDrawer(false)}
                sx={{
                  fontFamily: "poppins",
                  fontWeight: 500,
                  textTransform: "none",
                  borderRadius: 2,
                  padding: "8px 16px",
                  mt: 1,
                  color: "#2e4a3f",
                  borderColor: "#2e4a3f",
                  "&:hover": {
                    backgroundColor: "rgba(46, 74, 63, 0.04)",
                    borderColor: "#2e4a3f",
                  },
                }}
              >
                Continue Shopping
              </Button>
            </Box>
          </>
        )}
      </Drawer>
    </div>
  );
}

export default Cart