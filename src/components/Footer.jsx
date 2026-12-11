import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs leading-5 text-slate-500 sm:px-6">
        © {new Date().getFullYear()} {t("brand")}. {t("footer")}
      </div>
    </footer>
  );
}