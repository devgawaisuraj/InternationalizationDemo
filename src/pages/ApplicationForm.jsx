import { useState } from "react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import { addApplication } from "../features/applications/applicationsSlice";

const initialForm = {
  fullName: "",
  mobile: "",
  email: "",
  service: "",
  address: "",
  district: "",
};

export default function ApplicationForm() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    ...initialForm,
    service: searchParams.get("service") || "",
  });
  const [error, setError] = useState("");
  const [createdReference, setCreatedReference] = useState("");

  const updateField = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.mobile.trim() ||
      !form.service ||
      !form.address.trim() ||
      !form.district
    ) {
      setError(t("required"));
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      setError(t("invalidMobile"));
      return;
    }

    const reference = `MH${Date.now().toString().slice(-8)}`;
    const application = {
      ...form,
      reference,
      submittedAt: new Date().toISOString(),
      status: "received",
    };
    dispatch(addApplication(application));
    setCreatedReference(reference);
    setForm(initialForm);
  };

  if (createdReference) {
    return (
      <section className="mx-auto max-w-2xl rounded-2xl border border-green-200 bg-white p-8 text-center shadow-sm">
        <div
          className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-2xl text-green-800"
          aria-hidden="true"
        >
          ✓
        </div>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          {t("success")}
        </h1>
        <p className="mt-3 text-sm text-slate-600">{t("referenceCreated")}</p>
        <p className="mt-2 rounded-lg bg-slate-100 px-4 py-3 font-mono text-xl font-bold tracking-wider text-blue-900">
          {createdReference}
        </p>
        <p className="mt-3 text-xs text-slate-500">
          Save this number to track your application.
        </p>
        <button
          onClick={() => navigate(`/status?reference=${createdReference}`)}
          className="mt-6 rounded-lg bg-blue-800 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900"
        >
          {t("track")}
        </button>
      </section>
    );
  }

  const fieldClass =
    "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100";

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{t("formTitle")}</h1>
        <p className="mt-2 text-sm text-slate-600">{t("formIntro")}</p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8}"
      >
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {error}
          </p>
        )}
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-slate-700">
            {t("fullName")} *
            <input
              className={fieldClass}
              name="fullName"
              value={form.fullName}
              onChange={updateField}
              autoComplete="name"
              required
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            {t("mobile")} *
            <input
              className={fieldClass}
              name="mobile"
              type="tel"
              inputMode="numeric"
              maxLength="10"
              value={form.mobile}
              onChange={updateField}
              autoComplete="tel"
              required
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            {t("email")}
            <input
              className={fieldClass}
              name="email"
              type="email"
              value={form.email}
              onChange={updateField}
              autoComplete="email"
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            {t("service")} *
            <select
              className={fieldClass}
              name="service"
              value={form.service}
              onChange={updateField}
              required
            >
              <option value="">{t("selectService")}</option>
              <option value="residence">{t("servicesList.residence")}</option>
              <option value="income">{t("servicesList.income")}</option>
              <option value="caste">{t("servicesList.caste")}</option>
            </select>
          </label>
          <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">
            {t("address")} *
            <textarea
              className={fieldClass}
              rows="3"
              name="address"
              value={form.address}
              onChange={updateField}
              required
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            {t("district")} *
            <select
              className={fieldClass}
              name="district"
              value={form.district}
              onChange={updateField}
              required
            >
              <option value="">{t("district")}</option>
              {["mumbai", "pune", "thane", "nashik", "nagpur", "other"].map(
                (district) => (
                  <option key={district} value={district}>
                    {t(`districts.${district}`)}
                  </option>
                ),
              )}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">
          <button
            type="submit"
            className="rounded-lg bg-blue-800 px-5 py-3 text-sm font-bold text-white hover:bg-blue-900"
          >
            {t("submit")}
          </button>
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setError("");
            }}
            className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t("reset")}
          </button>
        </div>
      </form>
    </section>
  );
}
