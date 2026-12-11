import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

const navClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition ${
    isActive ? "bg-blue-800 text-white" : "text-slate-700 hover:bg-blue-50 hover:text-blue-800"
  }`;

export default function Header() {
  const { t } = useTranslation();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-blue-900 text-xl font-bold text-white" aria-hidden="true">श</div>
            <div>
              <p className="text-base font-bold text-blue-950 sm:text-lg">{t("brand")}</p>
              <p className="text-xs text-slate-500 sm:text-sm">{t("subtitle")}</p>
            </div>
          </div>
          <LanguageSwitcher />
        </div>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
          <NavLink to="/" end className={navClass}>{t("nav.dashboard")}</NavLink>
          <NavLink to="/apply" className={navClass}>{t("nav.apply")}</NavLink>
          <NavLink to="/status" className={navClass}>{t("nav.status")}</NavLink>
        </nav>
      </div>
    </header>
  );
}