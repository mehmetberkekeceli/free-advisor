import { Box } from "@mui/material";
import ImageStage from "../components/ImageStage";

import bordroHizmet from "../assets/images/bordro-hizmet.jpg";
import bordroDenetim from "../assets/images/bordro-denetim.jpg";
import analiz from "../assets/images/analiz.jpg";
import raporlama from "../assets/images/raporlama-entegrasyon.jpg";
import taahudumuz from "../assets/images/taahudumuz.jpg";
import gizlilik from "../assets/images/gizlilik.jpg";

const sections = [
  { src: bordroHizmet, alt: "Bordro Hizmetleri" },
  { src: bordroDenetim, alt: "Bordro Denetim" },
  { src: analiz, alt: "Teşvik Analizi" },
  { src: raporlama, alt: "Raporlama & Entegrasyon" },
  { src: taahudumuz, alt: "Taahhüdümüz" },
  { src: gizlilik, alt: "Gizlilik" },
];

const BordroHizmetleri = () => {
  return (
    <Box>
      {sections.map((s, i) => (
        <ImageStage key={i} src={s.src} alt={s.alt} />
      ))}
    </Box>
  );
};

export default BordroHizmetleri;
