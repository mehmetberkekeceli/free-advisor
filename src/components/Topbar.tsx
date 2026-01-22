import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";

export type NavItem = {
  id: string;
  label: string;
};

type Props = {
  logoSrc: string;
  items: NavItem[];
  activeId: string;
  onChange: (id: string) => void;
};

const Topbar = ({ logoSrc, items, activeId, onChange }: Props) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleChange = (id: string) => {
    onChange(id);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "#fff",
          borderBottom: "1px solid rgba(0,0,0,0.08)",
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            minHeight: 80,
          }}
        >
          {/* WRAPPER */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              maxWidth: 1280,
              mx: "auto",
              px: { xs: 2, md: 4 },
              display: "flex",
              alignItems: "center",
            }}
          >
            {/* LOGO – SOL */}
            <Box
              component="img"
              src={logoSrc}
              alt="BH Grup"
              sx={{
                height: { xs: 44, md: 60 },
                cursor: "pointer",
                flexShrink: 0,
              }}
            />

            {/* DESKTOP MENU – TAM ORTA */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 4,
                alignItems: "center",
                whiteSpace: "nowrap",
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              {items.map((item) => {
                const isActive = item.id === activeId;

                return (
                  <Typography
                    key={item.id}
                    onClick={() => handleChange(item.id)}
                    sx={{
                      cursor: "pointer",
                      fontSize: 14,
                      fontWeight: isActive ? 600 : 400,
                      color: "#111",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      position: "relative",
                      pb: "8px",
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        left: "50%",
                        bottom: 0,
                        transform: "translateX(-50%)",
                        width: isActive ? "100%" : "0%",
                        height: "2px",
                        backgroundColor: "#111",
                        transition: "width .25s ease",
                      },
                      "&:hover::after": {
                        width: "100%",
                      },
                    }}
                  >
                    {item.label}
                  </Typography>
                );
              })}
            </Box>

            {/* MOBILE HAMBURGER – SAĞ */}
            <IconButton
              sx={{
                display: { xs: "flex", md: "none" },
                marginLeft: "auto",
              }}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 280, pt: 2 }}>
          <List>
            {items.map((item) => (
              <ListItemButton
                key={item.id}
                selected={item.id === activeId}
                onClick={() => handleChange(item.id)}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Topbar;
