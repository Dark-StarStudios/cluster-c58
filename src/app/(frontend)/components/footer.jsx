"use client";

import { useTranslations } from "next-intl";

function Footer() {
    const t = useTranslations("Footer");
  return (
    <footer className="p-4 border-t border-white text-center">
      <p><b>Cluster C58</b> {t("disclaimer")}</p>
    </footer>
  );
}
export default Footer;