import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { setLanguage } from "../features/language/languageSlice";

const languages = [
  { code: "en", label: "English" },
  { code: "mr", label: "मराठी" },
  { code: "hi", label: "हिन्दी" },
];

export default function LanguageSwitcher() {
  const dispatch = useDispatch();
  const selectedLanguage = useSelector((state) => state.language.currentLanguage);
  const { t, i18n } = useTranslation();

  const handleChange = (event) => {
    const language = event.target.value;
    dispatch(setLanguage(language));
    i18n.changeLanguage(language);
    document.documentElement.lang = language;
  };

  return (
    <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
      <span className="hidden sm:inline">{t("language")}:</span>
      <select
        aria-label={t("language")}
        value={selectedLanguage}
        onChange={handleChange}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-700"
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code}>{language.label}</option>
        ))}
      </select>
    </label>
  );
}