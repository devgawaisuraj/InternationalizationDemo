import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

const services = [
  { title: "service1", description: "service1Desc", icon: "⌂", type: "residence" },
  { title: "service2", description: "service2Desc", icon: "₹", type: "income" },
  { title: "service3", description: "service3Desc", icon: "▤", type: "caste" },
];

export default function Dashboard() {
  const { t } = useTranslation();
  const applications = useSelector((state) => state.applications.items);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 to-blue-700 px-6 py-10 text-white shadow-lg sm:px-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-200">{t("brand")}</p>
        <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">{t("welcome")}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">{t("welcomeText")}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/apply" className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-blue-900 hover:bg-blue-50">{t("applyNow")}</Link>
          <Link to="/status" className="rounded-lg border border-blue-200 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800">{t("track")}</Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900">{t("services")}</h2>
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">{services.length} services</span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.type} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-2xl font-bold text-blue-800" aria-hidden="true">{service.icon}</div>
              <h3 className="text-lg font-bold text-slate-900">{t(service.title)}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{t(service.description)}</p>
              <Link to={`/apply?service=${service.type}`} className="mt-4 inline-flex font-semibold text-blue-800 hover:underline">{t("applyNow")} →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold text-slate-900">{t("trackTitle")}</h2>
          <p className="mt-2 text-sm text-slate-600">{t("trackText")}</p>
          <Link to="/status" className="mt-4 inline-block rounded-lg bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900">{t("track")}</Link>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold text-slate-900">{t("quickLinks")}</h2>
          <p className="mt-2 text-sm text-slate-600">{applications.length} {applications.length === 1 ? "application" : "applications"} saved in this browser.</p>
          <Link to="/apply" className="mt-4 inline-block font-semibold text-blue-800 hover:underline">{t("nav.apply")} →</Link>
        </div>
      </section>
    </div>
  );
}