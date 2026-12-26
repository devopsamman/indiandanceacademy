import { a as e, n as t, t as n } from "./jsx-runtime-B-hcVAMW.js";
import { t as r } from "./link-BSAuHvgX.js";
import { t as a } from "./createLucideIcon-CLdWFMku.js";
import { t as o } from "./arrow-left-Bdt1PfM_.js";
import {
  i as s,
  n as c,
  r as l,
  t as u,
} from "./additional-contact-ClPa1Vax.js";
import {
  a as d,
  c as f,
  d as p,
  i as m,
  l as h,
  o as g,
  s as _,
  t as v,
  u as y,
} from "./index-j8Eehyj1.js";
import { n as b, r as x } from "./types-BvR4X8Ig.js";
var S = a(`circle-check`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
  ]),
  C = e(t()),
  w = n(),
  T = b({
    student_name: x().trim().min(1, `Please enter the student's name`).max(100),
    contact: x().trim().min(5, `Please enter a phone number or email`).max(255),
    email: x()
      .trim()
      .email(`Please enter a valid email address`)
      .max(255)
      .optional(),
    course: x().trim().min(1, `Please choose a course`).max(120),
    message: x().trim().max(1e3).optional(),
  }),
  E = `mt-2 block min-h-12 w-full rounded-sm border border-input bg-card px-4 text-base text-foreground focus-visible:outline-2 focus-visible:outline-gold`;
function D() {
  let { course: e } = v.useSearch(),
    [t, n] = (0, C.useState)(e ?? ``),
    [a, b] = (0, C.useState)(``),
    [x, D] = (0, C.useState)(`idle`),
    [O, k] = (0, C.useState)(null),
    A = `Hello, I would like to arrange a free trial class.\nCourse: ${t || `Not decided yet`}${a ? `\nMessage: ${a}` : ``}`;
  function j(e) {
    e.preventDefault();
    let n = new FormData(e.currentTarget),
      r = String(n.get(`email`) ?? ``).trim(),
      o = T.safeParse({
        student_name: n.get(`student_name`),
        contact: n.get(`contact`),
        email: r || void 0,
        course: t,
        message: a || void 0,
      });
    if (!o.success) {
      k(o.error.issues[0]?.message ?? `Please check the form`);
      return;
    }
    k(null);
    // Saved in the admin panel's Enquiries (CRM); WhatsApp is no longer used for the form.
    D(`sending`);
    fetch(`/api/leads`, {
      method: `POST`,
      headers: { "content-type": `application/json` },
      body: JSON.stringify({
        type: `trial`,
        name: o.data.student_name,
        contact: o.data.contact,
        email: o.data.email ?? ``,
        course: o.data.course,
        message: o.data.message ?? ``,
        page: location.pathname + location.search,
      }),
    })
      .then((r) => {
        if (!r.ok) throw Error(String(r.status));
        D(`sent`);
      })
      .catch((r) => {
        D(`idle`);
        k(
          r.message === `429`
            ? `Too many requests from this device. Please wait a few minutes and try again.`
            : `Sorry, your request could not be sent. Please check your internet connection and try again.`,
        );
      });
  }
  return (0, w.jsxs)(w.Fragment, {
    children: [
      (0, w.jsx)(g, {}),
      (0, w.jsxs)(`main`, {
        children: [
          (0, w.jsxs)(`section`, {
            className: `relative overflow-hidden bg-midnight pb-16 pt-32 text-ivory md:pb-20 md:pt-40`,
            children: [
              (0, w.jsx)(_, {
                className: `-right-32 top-10 size-[28rem] opacity-40`,
              }),
              (0, w.jsxs)(`div`, {
                className: `section-shell relative`,
                children: [
                  (0, w.jsxs)(r, {
                    to: `/`,
                    hash: `courses`,
                    className: `inline-flex min-h-11 items-center gap-2 text-sm text-ivory/80 hover:text-gold`,
                    children: [
                      (0, w.jsx)(o, {
                        className: `size-4`,
                        "aria-hidden": `true`,
                      }),
                      ` Back to courses`,
                    ],
                  }),
                  (0, w.jsx)(m, { light: !0, children: `Free trial class` }),
                  (0, w.jsxs)(`h1`, {
                    className: `text-balance font-display text-5xl leading-none md:text-7xl`,
                    children: [
                      `Experience your `,
                      (0, w.jsx)(`em`, {
                        className: `text-gold`,
                        children: `first class.`,
                      }),
                    ],
                  }),
                  (0, w.jsx)(`p`, {
                    className: `mt-6 max-w-2xl text-base leading-7 text-ivory/80 md:text-lg`,
                    children: `Discover YD Indian Music Academy through a free trial class. Connect with us to enquire about your preferred course and trial-class availability.`,
                  }),
                ],
              }),
            ],
          }),
          (0, w.jsx)(`section`, {
            className: `py-16 md:py-24`,
            children: (0, w.jsxs)(`div`, {
              className: `section-shell grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]`,
              children: [
                x === `sent`
                  ? (0, w.jsxs)(`div`, {
                      role: `status`,
                      className: `rounded-md bg-card p-8 shadow-soft`,
                      children: [
                        (0, w.jsx)(S, {
                          className: `size-10 text-peacock`,
                          "aria-hidden": `true`,
                        }),
                        (0, w.jsx)(`h2`, {
                          className: `mt-4 font-display text-4xl`,
                          children: `Thank you!`,
                        }),
                        (0, w.jsx)(`p`, {
                          className: `mt-3 text-base leading-7 text-muted-foreground`,
                          children: `Your request has reached the academy. We will contact you soon to arrange your free trial class.`,
                        }),
                      ],
                    })
                  : (0, w.jsxs)(`form`, {
                      onSubmit: j,
                      noValidate: !0,
                      className: `rounded-md bg-card p-6 shadow-soft sm:p-8`,
                      children: [
                        (0, w.jsxs)(`label`, {
                          className: `block text-sm font-semibold`,
                          children: [
                            `Student name`,
                            (0, w.jsx)(`input`, {
                              name: `student_name`,
                              required: !0,
                              maxLength: 100,
                              autoComplete: `name`,
                              className: E,
                            }),
                          ],
                        }),
                        (0, w.jsxs)(`label`, {
                          className: `mt-5 block text-sm font-semibold`,
                          children: [
                            `Phone number or email`,
                            (0, w.jsx)(`input`, {
                              name: `contact`,
                              required: !0,
                              maxLength: 255,
                              className: E,
                            }),
                          ],
                        }),
                        (0, w.jsxs)(`label`, {
                          className: `mt-5 block text-sm font-semibold`,
                          children: [
                            `Email `,
                            (0, w.jsx)(`span`, {
                              className: `font-normal text-muted-foreground`,
                              children: `(optional)`,
                            }),
                            (0, w.jsx)(`input`, {
                              name: `email`,
                              type: `email`,
                              maxLength: 255,
                              autoComplete: `email`,
                              className: E,
                            }),
                          ],
                        }),
                        (0, w.jsxs)(`label`, {
                          className: `mt-5 block text-sm font-semibold`,
                          children: [
                            `Preferred course`,
                            (0, w.jsxs)(`select`, {
                              value: t,
                              onChange: (e) => n(e.target.value),
                              required: !0,
                              className: E,
                              children: [
                                (0, w.jsx)(`option`, {
                                  value: ``,
                                  children: `Choose a course`,
                                }),
                                Object.entries(h).map(([e, t]) =>
                                  t.length
                                    ? (0, w.jsx)(
                                        `optgroup`,
                                        {
                                          label: e,
                                          children: t.map((e) =>
                                            (0, w.jsx)(
                                              `option`,
                                              { value: e, children: e },
                                              e,
                                            ),
                                          ),
                                        },
                                        e,
                                      )
                                    : (0, w.jsx)(
                                        `option`,
                                        { value: e, children: e },
                                        e,
                                      ),
                                ),
                              ],
                            }),
                          ],
                        }),
                        (0, w.jsxs)(`label`, {
                          className: `mt-5 block text-sm font-semibold`,
                          children: [
                            `Message `,
                            (0, w.jsx)(`span`, {
                              className: `font-normal text-muted-foreground`,
                              children: `(optional)`,
                            }),
                            (0, w.jsx)(`textarea`, {
                              value: a,
                              onChange: (e) => b(e.target.value),
                              maxLength: 1e3,
                              rows: 4,
                              className: `${E} py-3`,
                            }),
                          ],
                        }),
                        O &&
                          (0, w.jsx)(`p`, {
                            role: `alert`,
                            className: `mt-4 text-sm font-semibold text-terracotta`,
                            children: O,
                          }),
                        (0, w.jsx)(`button`, {
                          type: `submit`,
                          disabled: x === `sending`,
                          className: `mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-midnight px-6 text-sm font-bold uppercase tracking-[.12em] text-ivory transition hover:bg-peacock disabled:opacity-60 sm:w-auto`,
                          children: x === `sending` ? `Sending…` : `Send request`,
                        }),
                      ],
                    }),
                (0, w.jsxs)(`aside`, {
                  children: [
                    (0, w.jsx)(`h2`, {
                      className: `font-display text-3xl`,
                      children: `Prefer to talk?`,
                    }),
                    (0, w.jsx)(`p`, {
                      className: `mt-2 text-base text-muted-foreground`,
                      children: `Contact the academy directly to arrange your trial.`,
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `mt-6 grid gap-3`,
                      children: [
                        (0, w.jsxs)(`a`, {
                          href: f.mobileHref,
                          className: `flex min-h-14 items-center gap-3 rounded-sm bg-gold px-5 font-bold text-midnight transition hover:bg-midnight hover:text-ivory`,
                          children: [
                            (0, w.jsx)(c, {
                              className: `size-5 shrink-0`,
                              "aria-hidden": `true`,
                            }),
                            ` Call to arrange your free trial`,
                          ],
                        }),
                        (0, w.jsxs)(`a`, {
                          href: y(
                            `Free Trial Class Inquiry — YD Indian Music Academy`,
                            A,
                          ),
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          className: `flex min-h-14 items-center gap-3 rounded-sm border border-midnight px-5 font-semibold transition hover:bg-midnight hover:text-ivory`,
                          children: [
                            (0, w.jsx)(s, {
                              className: `size-5 shrink-0`,
                              "aria-hidden": `true`,
                            }),
                            ` Email about a free trial`,
                          ],
                        }),
                        (0, w.jsxs)(`a`, {
                          href: p(),
                          target: `_blank`,
                          rel: `noopener noreferrer`,
                          className: `flex min-h-14 items-center gap-3 rounded-sm border border-midnight px-5 font-semibold transition hover:bg-midnight hover:text-ivory`,
                          children: [
                            (0, w.jsx)(l, {
                              className: `size-5 shrink-0`,
                              "aria-hidden": `true`,
                            }),
                            ` WhatsApp `,
                            f.mobile,
                          ],
                        }),
                      ],
                    }),
                    (0, w.jsx)(u, {}),
                    (0, w.jsxs)(`dl`, {
                      className: `mt-6 space-y-2 text-base`,
                      children: [
                        (0, w.jsxs)(`div`, {
                          children: [
                            (0, w.jsx)(`dt`, {
                              className: `inline font-semibold`,
                              children: `Mobile: `,
                            }),
                            (0, w.jsx)(`dd`, {
                              className: `inline`,
                              children: (0, w.jsx)(`a`, {
                                href: f.mobileHref,
                                className: `underline-offset-4 hover:underline`,
                                children: f.mobile,
                              }),
                            }),
                          ],
                        }),
                        (0, w.jsxs)(`div`, {
                          children: [
                            (0, w.jsx)(`dt`, {
                              className: `inline font-semibold`,
                              children: `Telephone: `,
                            }),
                            (0, w.jsx)(`dd`, {
                              className: `inline`,
                              children: (0, w.jsx)(`a`, {
                                href: f.landlineHref,
                                className: `underline-offset-4 hover:underline`,
                                children: f.landline,
                              }),
                            }),
                          ],
                        }),
                        (0, w.jsxs)(`div`, {
                          children: [
                            (0, w.jsx)(`dt`, {
                              className: `inline font-semibold`,
                              children: `Email: `,
                            }),
                            (0, w.jsx)(`dd`, {
                              className: `inline break-all`,
                              children: (0, w.jsx)(`a`, {
                                href: y(`Inquiry — YD Indian Music Academy`),
                                target: `_blank`,
                                rel: `noopener noreferrer`,
                                className: `underline-offset-4 hover:underline`,
                                children: f.email,
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
      (0, w.jsx)(d, {}),
    ],
  });
}
export { D as component };
