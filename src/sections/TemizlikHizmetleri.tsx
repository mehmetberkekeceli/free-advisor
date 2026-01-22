import { Box } from "@mui/material";
import ImageStage from "../components/ImageStage";

import t1 from "../assets/images/temizlik1.jpg";
import t2 from "../assets/images/temizlik2jpg.jpg";
import t3 from "../assets/images/temizlik3.jpg";
import t4 from "../assets/images/temizlik4.jpg";
import t5 from "../assets/images/temizlik5.jpg";

const images = [t1, t2, t3, t4, t5];

const TemizlikHizmetleri = () => {
  return (
    <Box>
      {images.map((src, i) => (
        <ImageStage key={i} src={src} alt={`Temizlik Hizmeti ${i + 1}`} />
      ))}
    </Box>
  );
};

export default TemizlikHizmetleri;
