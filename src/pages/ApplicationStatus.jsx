import { useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router-dom";

export default function ApplicationStatus() {
  const { t, i18n } = useTranslation();
  const applications = useSelector((state) => state.applications.items);
  const [searchParams] = useSearchParams();
  const [reference, setReference] = useState(searchParams.get("reference") || "");
  const [searched, setSearched] = useState(Boolean(searchParams.get("reference")));
  const application = searched
    ? applications.find((item) => item.reference.toLowerCase() === reference.trim().toLowerCase())
    : null;

  const statusLabel = (status) => ({
    received: t("statusReceived"),
    review: t("statusReview"),
    approved: t("statusApproved"),
    rejected: t("statusRejected"),
  }[status] || t("statusPending"));

  const handleSearch = (event) => {
    event.preventDefault();
    setSearched(true);
  };

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{t("statusTitle")}</h1>
        <p className="mt-2 text-sm text-slate-600">{t("statusIntro")}</p>
      </div>
      <form onSubmit={handleSearch} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row">
        <label className="sr-only" htmlFor="reference">{t("reference")}</label>
        <input id="reference" value={reference} onChange={(event) => { setReference(event.target.value); setSearched(false); }} placeholder={t("reference")} className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100" />
        <button type="submit" className="rounded-lg bg-blue-800 px-6 py-3 text-sm font-bold text-white hover:bg-blue-900">{t("search")}</button>
      </form>

      {searched && !application && <p role="alert" className="mt-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">{t("notFound")}</p>}

      {application && (
        <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t("reference")}</p>
              <h2 className="mt-1 font-mono text-xl font-bold text-blue-900">{application.reference}</h2>
            </div>
            <span className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-800">{statusLabel(application.status)}</span>
          </div>
          <dl className="grid gap-4 py-5 sm:grid-cols-2">
            <div><dt className="text-xs text-slate-500">{t("applicant")}</dt><dd className="mt-1 font-semibold text-slate-900">{application.fullName}</dd></div>
            <div><dt className="text-xs text-slate-500">{t("service")}</dt><dd className="mt-1 font-semibold text-slate-900">{t(`servicesList.${application.service}`)}</dd></div>
            <div><dt className="text-xs text-slate-500">{t("submitted")}</dt><dd className="mt-1 font-semibold text-slate-900">{new Date(application.submittedAt).toLocaleDateString(i18n.language)}</dd></div>
            <div><dt className="text-xs text-slate-500">{t("district")}</dt><dd className="mt-1 font-semibold text-slate-900">{t(`districts.${application.district}`)}</dd></div>
          </dl>
          <h3 className="mb-4 font-bold text-slate-900">{t("currentStatus")}</h3>
          <ol className="space-y-4">
            {["received", "review", "decision"].map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                <span className={`grid h-8 w-8 place-items-center rounded-full text-sm font-bold ${index === 0 ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-500"}`}>{index === 0 ? "✓" : index + 1}</span>
                <span className={`text-sm ${index === 0 ? "font-semibold text-slate-900" : "text-slate-500"}`}>{t(`steps.${step}`)}</span>
              </li>
            ))}
          </ol>
        </article>
      )}

      <div className="mt-6 text-center">
        <Link to="/" className="text-sm font-semibold text-blue-800 hover:underline">← {t("backHome")}</Link>
      </div>
    </section>
  );
}