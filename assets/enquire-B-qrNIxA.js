import { t as e } from "./jsx-runtime-B-hcVAMW.js";
import { t } from "./link-BSAuHvgX.js";
import { t as n } from "./arrow-left-Bdt1PfM_.js";
import {
  i as r,
  n as i,
  r as a,
  t as o,
} from "./additional-contact-ClPa1Vax.js";
import {
  S as s,
  a as c,
  c as l,
  d as u,
  g as d,
  i as f,
  l as p,
  o as m,
  s as h,
  u as g,
} from "./index-j8Eehyj1.js";
var _ = e();
function v() {
  let e = d.useSearch(),
    v = e.category && p[e.category] ? e.category : void 0,
    y = v && e.course && p[v]?.includes(e.course) ? e.course : void 0,
    b = `Course Inquiry – ${y ?? v ?? `General`} — YD Indian Music Academy`,
    x = `Hello, I would like to know more about ${y ?? v ?? `your courses`}${v && y ? ` (${v})` : ``} and book a free trial class.`;
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsx)(m, {}),
      (0, _.jsxs)(`main`, {
        children: [
          (0, _.jsxs)(`section`, {
            className: `relative overflow-hidden bg-midnight pb-16 pt-32 text-ivory md:pb-24 md:pt-40`,
            children: [
              (0, _.jsx)(h, {
                className: `-right-32 top-10 size-[28rem] opacity-40`,
              }),
              (0, _.jsxs)(`div`, {
                className: `section-shell relative`,
                children: [
                  (0, _.jsxs)(t, {
                    to: `/`,
                    hash: `courses`,
                    className: `inline-flex min-h-11 items-center gap-2 text-sm text-ivory/80 hover:text-gold`,
                    children: [
                      (0, _.jsx)(n, {
                        className: `size-4`,
                        "aria-hidden": `true`,
                      }),
                      ` All courses`,
                    ],
                  }),
                  (0, _.jsx)(f, { light: !0, children: v ?? `Course enquiry` }),
                  (0, _.jsx)(`h1`, {
                    className: `text-balance font-display text-5xl leading-none md:text-7xl`,
                    children: y ?? v ?? `Find your course`,
                  }),
                  (0, _.jsx)(`p`, {
                    className: `mt-6 max-w-xl text-base leading-7 text-ivory/80 md:text-lg`,
                    children: `Request a free trial class or ask the academy any question about this course. Call, WhatsApp or email — the academy will reply with timings and details.`,
                  }),
                  (0, _.jsxs)(`div`, {
                    className: `mt-9 grid max-w-3xl gap-3 sm:grid-cols-3`,
                    children: [
                      (0, _.jsxs)(`a`, {
                        href: l.mobileHref,
                        className: `flex min-h-14 items-center gap-3 rounded-sm bg-gold px-5 font-bold text-midnight transition hover:bg-ivory`,
                        children: [
                          (0, _.jsx)(i, {
                            className: `size-5 shrink-0`,
                            "aria-hidden": `true`,
                          }),
                          ` Call `,
                          l.mobile,
                        ],
                      }),
                      (0, _.jsxs)(`a`, {
                        href: u(x),
                        target: `_blank`,
                        rel: `noopener noreferrer`,
                        className: `flex min-h-14 items-center gap-3 rounded-sm border border-ivory/40 px-5 font-semibold transition hover:border-gold hover:text-gold`,
                        children: [
                          (0, _.jsx)(a, {
                            className: `size-5 shrink-0`,
                            "aria-hidden": `true`,
                          }),
                          ` WhatsApp`,
                        ],
                      }),
                      (0, _.jsxs)(`a`, {
                        href: g(b, x),
                        target: `_blank`,
                        rel: `noopener noreferrer`,
                        className: `flex min-h-14 items-center gap-3 rounded-sm border border-ivory/40 px-5 font-semibold transition hover:border-gold hover:text-gold`,
                        children: [
                          (0, _.jsx)(r, {
                            className: `size-5 shrink-0`,
                            "aria-hidden": `true`,
                          }),
                          ` Email`,
                        ],
                      }),
                    ],
                  }),
                  (0, _.jsx)(o, { message: x, light: !0 }),
                  (0, _.jsxs)(`p`, {
                    className: `mt-5 text-base text-ivory/80`,
                    children: [
                      `Telephone: `,
                      (0, _.jsx)(`a`, {
                        href: l.landlineHref,
                        className: `font-semibold text-gold hover:text-ivory`,
                        children: l.landline,
                      }),
                    ],
                  }),
                  (0, _.jsxs)(t, {
                    to: `/free-trial`,
                    search: {
                      course: y ?? (v === `Acting` ? `Acting` : void 0),
                    },
                    className: `mt-6 inline-flex min-h-12 items-center gap-2 rounded-sm bg-ivory px-6 text-sm font-bold uppercase tracking-[.12em] text-midnight transition hover:bg-gold`,
                    children: [
                      `Book a free trial `,
                      (0, _.jsx)(s, {
                        className: `size-4`,
                        "aria-hidden": `true`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, _.jsx)(`section`, {
            className: `py-16 md:py-24`,
            children: (0, _.jsxs)(`div`, {
              className: `section-shell`,
              children: [
                (0, _.jsx)(f, { children: `Browse other courses` }),
                (0, _.jsx)(`div`, {
                  className: `mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6`,
                  children: Object.entries(p).map(([e, n]) =>
                    (0, _.jsxs)(
                      `div`,
                      {
                        children: [
                          (0, _.jsx)(`h2`, {
                            className: `font-display text-2xl`,
                            children: (0, _.jsx)(t, {
                              to: `/enquire`,
                              search: { category: e },
                              children: e,
                            }),
                          }),
                          (0, _.jsx)(`ul`, {
                            className: `mt-3 border-t`,
                            children: n.map((n) =>
                              (0, _.jsx)(
                                `li`,
                                {
                                  className: `border-b`,
                                  children: (0, _.jsx)(t, {
                                    to: `/enquire`,
                                    search: { category: e, course: n },
                                    className: `flex min-h-11 items-center text-base transition hover:text-terracotta ${n === y && e === v ? `font-bold text-terracotta` : ``}`,
                                    children: n,
                                  }),
                                },
                                n,
                              ),
                            ),
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                }),
              ],
            }),
          }),
        ],
      }),
      (0, _.jsx)(c, {}),
    ],
  });
}
export { v as component };
