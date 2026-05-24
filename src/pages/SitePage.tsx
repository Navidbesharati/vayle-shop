import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { sitePages } from "../data/sitePages";

const SitePage = () => {
  const { type } = useParams();

  const page = useMemo(() => {
    if (!type) return null;
    return sitePages[type];
  }, [type]);

  if (!page) {
    return (
      <div className="min-h-screen bg-linear-to-b from-gray-50 to-gray-100 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-4xl border border-white/60 bg-white/90 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.06)] backdrop-blur-sm sm:p-8">
            <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              صفحه موردنظر پیدا نشد
            </div>

            <h1 className="mt-5 text-2xl font-extrabold text-gray-800 sm:text-3xl">
              صفحه پیدا نشد
            </h1>

            <p className="mt-3 leading-8 text-gray-600">
              محتوایی برای این صفحه ثبت نشده است.
            </p>

            <Link
              to="/"
              className="mt-8 inline-flex items-center rounded-2xl bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              بازگشت به خانه
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 via-white to-gray-100 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-4xl border border-white/70 bg-white/90 shadow-[0_10px_40px_rgba(0,0,0,0.06)] backdrop-blur-sm">
          <div className="bg-linear-to-l from-green-50 via-white to-amber-50 px-6 py-8 sm:px-8 sm:py-10">
            <p className="mb-3 inline-flex rounded-full border border-green-100 bg-white/80 px-3 py-1 text-xs font-medium text-green-700 shadow-sm sm:text-sm">
              وایله / {page.title}
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-gray-800 sm:text-4xl">
              {page.title}
            </h1>

            <p className="mt-4 max-w-2xl leading-8 text-gray-600">
              {page.description}
            </p>
          </div>

          <div className="p-6 sm:p-8">
            <div className="space-y-5">
              {page.sections.map((section, index) => (
                <section
                  key={index}
                  className="group rounded-3xl border border-gray-200 bg-linear-to-b from-white to-gray-50 p-5 transition hover:-translate-y-0.5 hover:border-green-200 hover:shadow-md sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-sm font-bold text-green-700">
                      {index + 1}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="text-lg font-extrabold text-gray-800 sm:text-xl">
                        {section.heading}
                      </h2>
                      <p className="mt-3 leading-8 text-gray-600">
                        {section.text}
                      </p>
                    </div>
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-8 border-t border-gray-100 pt-6">
              <Link
                to="/"
                className="inline-flex items-center rounded-2xl bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
              >
                بازگشت به خانه
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SitePage;
