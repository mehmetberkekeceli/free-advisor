import { Box } from "@mui/material";

type Props = {
  src: string;
  alt?: string;
};

const ImageStage = ({ src, alt }: Props) => {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: {
          xs: "auto",
          sm: "60vh",
          md: "calc(100vh - 80px)",
        },
        backgroundColor: "#A9BCC9", // 🎨 sunum arka plan rengi
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        py: { xs: 4, md: 0 }, // mobilde nefes
      }}
      role="img"
      aria-label={alt}
    >
      {/* WRAPPER */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "1600px",
          height: {
            xs: "auto",
            md: "100%",
          },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* IMAGE */}
        <Box
          component="img"
          src={src}
          alt={alt}
          sx={{
            width: "100%",
            height: {
              xs: "auto",
              md: "100%",
            },
            objectFit: {
              xs: "contain",
              md: "cover",
            },
            objectPosition: "center",
            display: "block",

            // ✨ ASIL ÇÖZÜM BURASI
            borderRadius: "10px",
            boxShadow: "0 24px 70px rgba(0,0,0,0.18)",
            backgroundColor: "#A9BCC9",
          }}
        />
      </Box>
    </Box>
  );
};

export default ImageStage;
