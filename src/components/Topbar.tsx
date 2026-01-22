import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Menu,
  MenuItem,
} from "@mui/material";
import { useState } from "react";

export type NavItem = {
  id: string;
  label: string;
  src?: string;
  children?: NavItem[];
};

type Props = {
  logoSrc: string;
  items: NavItem[];
  activeId: string;
  onChange: (id: string) => void;
};

const Topbar = ({ logoSrc, items, activeId, onChange }: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
      }}
    >
      <Toolbar sx={{ minHeight: 80, gap: 4 }}>
        {/* LOGO */}
        <Box component="img" src={logoSrc} alt="BH Grup" sx={{ height: 52 }} />

        {/* MENU */}
        <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
          {items.map((item) => {
            const isActive =
              item.id === activeId ||
              item.children?.some((c) => c.id === activeId);

            if (item.children) {
              return (
                <Box key={item.id}>
                  <Typography
                    onMouseEnter={(e) => setAnchorEl(e.currentTarget)}
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    sx={{
                      cursor: "pointer",
                      fontSize: 14,
                      fontWeight: isActive ? 600 : 400,
                      color: "#111",
                      letterSpacing: "0.04em",
                      position: "relative",
                      pb: "6px",
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        left: 0,
                        bottom: 0,
                        width: isActive ? "100%" : "0%",
                        height: "2px",
                        backgroundColor: "#111",
                        transition: "width .25s ease",
                      },
                    }}
                  >
                    {item.label}
                  </Typography>

                  <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={() => setAnchorEl(null)}
                    MenuListProps={{
                      onMouseLeave: () => setAnchorEl(null),
                    }}
                    elevation={3}
                  >
                    {item.children.map((child) => (
                      <MenuItem
                        key={child.id}
                        onClick={() => {
                          onChange(child.id);
                          setAnchorEl(null);
                        }}
                      >
                        {child.label}
                      </MenuItem>
                    ))}
                  </Menu>
                </Box>
              );
            }

            return (
              <Typography
                key={item.id}
                onClick={() => onChange(item.id)}
                sx={{
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 400,
                  color: "#111",
                  letterSpacing: "0.04em",
                  position: "relative",
                  pb: "6px",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    bottom: 0,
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
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
