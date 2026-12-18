import { useEffect, useState } from "react";
import "./Navbar.css";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import {
  Badge,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import type { Category, User } from "../../types/types";
import { useCategoriesQuery } from "../../Hooks/useCategoriesQuery";
import { Link, useNavigate } from "react-router-dom";
import AuthDialog from "../Dialogs/AuthDialog";
import useSignOut from "react-auth-kit/hooks/useSignOut";
import { useAuthStatus } from "../../Context/AuthStatusContext";
import Cart from "../Cart/Cart";
import { useShoppingCart } from "../../Context/ShoppingCartContext";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import SearchDrawer from "../Search/SearchDrawer";
import { toast } from "react-toastify";
import useAuthUser from "react-auth-kit/hooks/useAuthUser";

export const Navbar = () => {
  const [menu, setMenu] = useState("browse");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    isAuthenticated,
    setIsAuthenticated,
    isAuthOpen,
    closeAuthDialog,
    openAuthDialog,
  } = useAuthStatus();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { data: categories, isError, error, isLoading } = useCategoriesQuery();
  const { cartQuantity, openCart, closeCart, isOpenCart } = useShoppingCart();
  const [isOpenSearch, setIsOpenSearch] = useState<boolean>(false);
  const signOut = useSignOut();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [adminAnchorEl, setAdminAnchorEl] = useState<null | HTMLElement>(null);

  const openMenu = Boolean(anchorEl);
  const openAdminMenu = Boolean(adminAnchorEl);
  const navigate = useNavigate();
  const user:Pick<User,"email"|"role">|null = useAuthUser();

  useEffect(() => {
    if (!isAuthenticated) {
      setAnchorEl(null);
      setAdminAnchorEl(null);
    }
  }, [isAuthenticated]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAdminMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAdminAnchorEl(event.currentTarget);
  };

  const handleAdminMenuClose = () => {
    setAdminAnchorEl(null);
  };

  const handleMenuClick = (path: string) => {
    navigate(path);
    handleMenuClose();
  };

  const handleAdminMenuClick = (path: string) => {
    navigate(path);
    handleAdminMenuClose();
  };

  const toggleCart = (newOpen: boolean) => () => {
    if (newOpen) {
      if (!isAuthenticated) {
        toast.info("To view the cart you must first Sign in");
        openAuthDialog();
      } else {
        openCart();
      }
    } else {
      closeCart();
    }
  };

  const toggleSearch = (newOpen: boolean) => () => {
    setIsOpenSearch(newOpen);
  };

  const toggleMobileMenu = (newOpen: boolean) => () => {
    setMobileMenuOpen(newOpen);
  };

  const handleSignOut = () => {
    signOut();
    setIsAuthenticated(false);

    navigate("/");
  };

  const handleMobileMenuItemClick = (path: string, menuName: string) => {
    setMenu(menuName);
    navigate(path);
    setMobileMenuOpen(false);
  };

  if (isError) {
    console.error(error);
  }

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80px",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        Loading...
      </Box>
    );
  }

  return (
    <>
      <nav className="navbar sticky top-0 left-0">
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
          }}
        >
          <div className="nav-logo">
            <div className="site-title">STORIES</div>
          </div>

          {/* Desktop Menu */}
          {!isMobile && (
            <ul className="nav-menu">
              <li onClick={() => setMenu("browse")}>
                <Link to="/">Browse Books</Link>
                {menu === "browse" ? <hr /> : <></>}
              </li>

              {categories?.map((category: Category) => {
                return (
                  <li onClick={() => setMenu(category.name)} key={category.id}>
                    <Link
                      to={"/"
                        .concat(category.name.toLocaleLowerCase())
                        .replace(/ /g, "-")}
                    >
                      {category.name} {menu === category.name ? <hr /> : <></>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Box>

        <div className="nav-search-login-cart">
          {/* Desktop Auth Menu */}
          {!isMobile && isAuthenticated ? (
            <>
              <IconButton size="large" color="inherit" onClick={handleMenuOpen}>
                <AccountCircleOutlinedIcon sx={{ fontSize: "40px" }} />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={openMenu}
                onClose={handleMenuClose}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
              >
                <MenuItem
                  sx={{ fontFamily: "Poppins, sans-serif" }}
                  onClick={() => handleMenuClick("/profile")}
                  disabled
                >
                  Profile
                </MenuItem>
                <MenuItem
                  sx={{ fontFamily: "Poppins, sans-serif" }}
                  onClick={() => handleMenuClick("/orders")}
                >
                  My orders
                </MenuItem>
                <MenuItem
                  sx={{ fontFamily: "Poppins, sans-serif" }}
                  onClick={handleSignOut}
                >
                  Sign Out
                </MenuItem>
              </Menu>
            </>
          ) : !isMobile && !isAuthenticated ? (
            <button onClick={openAuthDialog}>Sign In</button>
          ) : null}

          {/* Admin Panel Menu - Desktop */}
          {!isMobile && isAuthenticated&& user!.role==="admin" && (
            <>
              <IconButton
                size="large"
                color="inherit"
                onClick={handleAdminMenuOpen}
              >
                <AdminPanelSettingsIcon sx={{ fontSize: "40px" }} />
              </IconButton>
              <Menu
                anchorEl={adminAnchorEl}
                open={openAdminMenu}
                onClose={handleAdminMenuClose}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
              >
                <MenuItem
                  sx={{ fontFamily: "Poppins, sans-serif" }}
                  onClick={() =>
                    handleAdminMenuClick("/admin/products-managment")
                  }
                >
                  Products Management
                </MenuItem>
                <MenuItem
                  sx={{ fontFamily: "Poppins, sans-serif" }}
                  onClick={() =>
                    handleAdminMenuClick("/admin/orders-managment")
                  }
                >
                  Orders Management
                </MenuItem>
              </Menu>
            </>
          )}

          {/* Search Icon */}
          <IconButton size="large" color="inherit" onClick={toggleSearch(true)}>
            <SearchIcon sx={{ fontSize: { xs: "30px", md: "40px" } }} />
          </IconButton>

          {/* Shopping Cart */}
          <IconButton onClick={toggleCart(true)} size="large" color="inherit">
            <Badge badgeContent={isAuthenticated? cartQuantity:0} color="error">
              <ShoppingCartIcon sx={{ fontSize: { xs: "30px", md: "40px" } }} />
            </Badge>
          </IconButton>

          {/* Mobile Menu Button */}
          {isMobile && (
            <IconButton
              size="large"
              color="inherit"
              onClick={toggleMobileMenu(true)}
              sx={{ ml: 1 }}
            >
              <MenuIcon sx={{ fontSize: "30px" }} />
            </IconButton>
          )}
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={toggleMobileMenu(false)}
        sx={{
          "& .MuiDrawer-paper": {
            width: 280,
            paddingTop: 2,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 2,
            mb: 2,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: "bold",
              color: "#2e4a3f",
            }}
          >
            Menu
          </Typography>
          <IconButton onClick={toggleMobileMenu(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List>
          {/* Auth Section for Mobile */}
          {isAuthenticated ? (
            <>
              <ListItem disablePadding>
                <ListItemButton
                  disabled
                  onClick={() =>
                    handleMobileMenuItemClick("/profile", "profile")
                  }
                >
                  <AccountCircleOutlinedIcon sx={{ mr: 2, color: "#2e4a3f" }} />
                  <ListItemText
                    primary="Profile"
                    primaryTypographyProps={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: "500",
                    }}
                  />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => handleMobileMenuItemClick("/orders", "orders")}
                >
                  <ListItemText
                    primary="My Orders"
                    primaryTypographyProps={{
                      fontFamily: "Poppins, sans-serif",
                      pl: 5,
                    }}
                  />
                </ListItemButton>
              </ListItem>

              {/* Admin Panel Section for Mobile */}
              {user?.role==="admin" && (
                <>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() =>
                        handleMobileMenuItemClick(
                          "/admin/products-managment",
                          "admin"
                        )
                      }
                    >
                      <AdminPanelSettingsIcon
                        sx={{ mr: 2, color: "#2e4a3f" }}
                      />
                      <ListItemText
                        primary="Admin Panel"
                        primaryTypographyProps={{
                          fontFamily: "Poppins, sans-serif",
                          fontWeight: "500",
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() =>
                        handleMobileMenuItemClick(
                          "/admin/products-managment",
                          "admin"
                        )
                      }
                    >
                      <ListItemText
                        primary="Products Management"
                        primaryTypographyProps={{
                          fontFamily: "Poppins, sans-serif",
                          pl: 5,
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() =>
                        handleMobileMenuItemClick(
                          "/admin/orders-managment",
                          "admin"
                        )
                      }
                    >
                      <ListItemText
                        primary="Orders Management"
                        primaryTypographyProps={{
                          fontFamily: "Poppins, sans-serif",
                          pl: 5,
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                </>
              )}

              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => {
                    handleSignOut();
                    setMobileMenuOpen(false);
                  }}
                >
                  <ListItemText
                    primary="Sign Out"
                    primaryTypographyProps={{
                      fontFamily: "Poppins, sans-serif",
                      pl: 5,
                      color: "#d32f2f",
                    }}
                  />
                </ListItemButton>
              </ListItem>
            </>
          ) : (
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  openAuthDialog();
                  setMobileMenuOpen(false);
                }}
              >
                <AccountCircleOutlinedIcon sx={{ mr: 2, color: "#2e4a3f" }} />
                <ListItemText
                  primary="Sign In"
                  primaryTypographyProps={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: "500",
                  }}
                />
              </ListItemButton>
            </ListItem>
          )}

          {/* Divider */}
          <Box sx={{ borderBottom: "1px solid #eee", my: 2 }} />

          {/* Navigation Items */}
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => handleMobileMenuItemClick("/", "browse")}
            >
              <ListItemText
                primary="Browse Books"
                primaryTypographyProps={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: menu === "browse" ? "600" : "400",
                  color: menu === "browse" ? "#2e4a3f" : "inherit",
                }}
              />
            </ListItemButton>
          </ListItem>

          {categories?.map((category: Category) => (
            <ListItem disablePadding key={category.id}>
              <ListItemButton
                onClick={() =>
                  handleMobileMenuItemClick(
                    "/" + category.name.toLocaleLowerCase().replace(/ /g, "-"),
                    category.name
                  )
                }
              >
                <ListItemText
                  primary={category.name}
                  primaryTypographyProps={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: menu === category.name ? "600" : "400",
                    color: menu === category.name ? "#2e4a3f" : "inherit",
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      <AuthDialog
        open={isAuthOpen}
        handleClose={closeAuthDialog}
        setIsAuthenticated={setIsAuthenticated}
      />
      <Cart open={isOpenCart} toggleDrawer={toggleCart} />
      <SearchDrawer open={isOpenSearch} toggleDrawer={toggleSearch} />
    </>
  );
};
