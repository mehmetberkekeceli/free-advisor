import { useState } from "react";
import { Box } from "@mui/material";
import Topbar from "../components/Topbar";

import logo from "../assets/images/logo.jpg";

import AnaSayfa from "../sections/AnaSayfa";
import Hakkimizda from "../sections/Hakkimizda";
import BordroHizmetleri from "../sections/BordroHizmetleri";
import TemizlikHizmetleri from "../sections/TemizlikHizmetleri";
import Iletisim from "../sections/Iletisim";

const Danismanlik = () => {
  const [activeId, setActiveId] = useState("anasayfa");

  return (
    <Box>
      <Topbar
        logoSrc={logo}
        items={[
          { id: "anasayfa", label: "Ana Sayfa" },
          { id: "hakkimizda", label: "Hakkımızda" },
          { id: "bordro", label: "Bordro Hizmetleri" },
          { id: "temizlik", label: "Temizlik Personeli Hizmeti" },
          { id: "iletisim", label: "İletişim" },
        ]}
        activeId={activeId}
        onChange={setActiveId}
      />

      {/* SAYFA İÇERİĞİ */}
      {activeId === "anasayfa" && <AnaSayfa />}
      {activeId === "hakkimizda" && <Hakkimizda />}
      {activeId === "bordro" && <BordroHizmetleri />}
      {activeId === "temizlik" && <TemizlikHizmetleri />}
      {activeId === "iletisim" && <Iletisim />}
    </Box>
  );
};

export default Danismanlik;
