import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        borderTop: "1px solid rgba(0,0,0,0.08)",
        py: 3,
        textAlign: "center",
      }}
    >
      <Typography fontSize={13} color="text.secondary">
        © 2026 <strong>BH Group</strong> — Tüm Hakları Saklıdır
      </Typography>
    </Box>
  );
};

export default Footer;
