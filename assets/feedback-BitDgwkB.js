import { a as e, n as t, t as n } from "./jsx-runtime-B-hcVAMW.js";
import { t as r } from "./link-BSAuHvgX.js";
import { t as l } from "./createLucideIcon-CLdWFMku.js";
import {
  a as u,
  d as wa,
  i as p,
  l as m,
  o as h,
  x as g,
} from "./index-j8Eehyj1.js";
import { n as _, r as v, t as y } from "./types-BvR4X8Ig.js";
import { t as b } from "./ima-community-BfVTbGcV.js";
var S = l(`circle-check-big`, [
    [`path`, { d: `M21.801 10A10 10 0 1 1 17 3.335`, key: `yps3ct` }],
    [`path`, { d: `m9 11 3 3L22 4`, key: `1pflzl` }],
  ]),
  C = l(`send`, [
    [
      `path`,
      {
        d: `M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z`,
        key: `1ffxy3`,
      },
    ],
    [`path`, { d: `m21.854 2.147-10.94 10.939`, key: `12cjpa` }],
  ]),
  w = l(`star`, [
    [
      `path`,
      {
        d: `M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,
        key: `r04s7s`,
      },
    ],
  ]),
  T = e(t()),
  E = _({
    name: v()
      .trim()
      .max(100, `Name must be 100 characters or fewer.`)
      .default(``),
    rating: y()
      .int()
      .min(1, `Choose a rating from 1 to 5 stars.`)
      .max(5, `Choose a rating from 1 to 5 stars.`),
    message: v()
      .trim()
      .min(1, `Please share your feedback.`)
      .max(2e3, `Feedback must be 2,000 characters or fewer.`),
    category: v()
      .refine(
        (e) => e === `` || Object.hasOwn(m, e),
        `Choose an available category.`,
      )
      .default(``),
  }),
  D = n();
function O() {
  let [o, s] = (0, T.useState)(0),
    [l, _] = (0, T.useState)(!1),
    [v, y] = (0, T.useState)(!1),
    [O, k] = (0, T.useState)({}),
    [A, j] = (0, T.useState)(``);
  function M(e) {
    if ((e.preventDefault(), l)) return;
    let n = new FormData(e.currentTarget),
      r = E.safeParse({
        name: n.get(`name`),
        rating: o,
        message: n.get(`message`),
        category: n.get(`category`),
      });
    if ((j(``), !r.success)) {
      let e = {};
      for (let t of r.error.issues) e[String(t.path[0])] = t.message;
      k(e);
      return;
    }
    k({});
    // Saved in the admin panel's Enquiries (CRM); WhatsApp is no longer used for the form.
    _(!0);
    fetch(`/api/leads`, {
      method: `POST`,
      headers: { "content-type": `application/json` },
      body: JSON.stringify({
        type: `feedback`,
        name: r.data.name,
        rating: r.data.rating,
        category: r.data.category,
        message: r.data.message,
        page: location.pathname,
      }),
    })
      .then((t) => {
        if (!t.ok) throw Error(String(t.status));
        y(!0);
      })
      .catch((t) => {
        j(
          t.message === `429`
            ? `Too many messages from this device. Please wait a few minutes and try again.`
            : `Sorry, your feedback could not be sent. Please check your internet connection and try again.`,
        );
      })
      .finally(() => _(!1));
  }
  let N = `mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 text-foreground`;
  return (0, D.jsxs)(D.Fragment, {
    children: [
      (0, D.jsx)(h, {}),
      (0, D.jsxs)(`main`, {
        className: `pb-24 pt-32 md:pt-40`,
        children: [
          (0, D.jsxs)(`div`, {
            className: `section-shell grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20`,
            children: [
              (0, D.jsxs)(`div`, {
                children: [
                  (0, D.jsx)(p, { children: `Feedback & Ratings` }),
                  (0, D.jsxs)(`h1`, {
                    className: `font-display text-5xl leading-none md:text-7xl`,
                    children: [
                      `Share Your`,
                      (0, D.jsx)(`br`, {}),
                      (0, D.jsx)(`em`, {
                        className: `text-terracotta`,
                        children: `Feedback`,
                      }),
                    ],
                  }),
                  (0, D.jsx)(`p`, {
                    className: `mt-6 max-w-lg leading-7 text-muted-foreground`,
                    children: `Students and visitors, we'd love to hear about your experience. Your thoughts help our academy grow.`,
                  }),
                  (0, D.jsx)(`img`, {
                    src: b,
                    width: 1600,
                    height: 1104,
                    alt: `Musicians sharing a rehearsal`,
                    className: `mt-8 hidden aspect-[4/3] w-full object-cover lg:block`,
                  }),
                ],
              }),
              (0, D.jsx)(`div`, {
                className: `min-w-0`,
                children: v
                  ? (0, D.jsxs)(`div`, {
                      role: `status`,
                      className: `border-t border-peacock py-10`,
                      children: [
                        (0, D.jsx)(S, { className: `size-10 text-peacock` }),
                        (0, D.jsx)(`h2`, {
                          className: `mt-5 font-display text-4xl`,
                          children: `Thank you for sharing.`,
                        }),
                        (0, D.jsx)(`p`, {
                          className: `mt-4 leading-7 text-muted-foreground`,
                          children: `Your feedback has reached the academy. Thank you for helping us grow.`,
                        }),
                        (0, D.jsx)(g, {
                          className: `mt-6`,
                          onClick: () => {
                            (y(!1), s(0));
                          },
                          children: `Share more feedback`,
                        }),
                      ],
                    })
                  : (0, D.jsxs)(`form`, {
                      noValidate: !0,
                      onSubmit: M,
                      className: `space-y-6`,
                      children: [
                        (0, D.jsxs)(`fieldset`, {
                          "aria-describedby": O.rating
                            ? `rating-error`
                            : void 0,
                          children: [
                            (0, D.jsxs)(`legend`, {
                              className: `font-semibold`,
                              children: [
                                `Your rating `,
                                (0, D.jsx)(`span`, {
                                  className: `text-terracotta`,
                                  children: `*`,
                                }),
                              ],
                            }),
                            (0, D.jsx)(`div`, {
                              role: `radiogroup`,
                              "aria-label": `Your rating`,
                              className: `mt-3 flex gap-2`,
                              children: [1, 2, 3, 4, 5].map((e) =>
                                (0, D.jsx)(
                                  g,
                                  {
                                    type: `button`,
                                    role: `radio`,
                                    "aria-checked": o === e,
                                    "aria-label": `${e} ${e === 1 ? `star` : `stars`}`,
                                    title: `${e} ${e === 1 ? `star` : `stars`}`,
                                    variant: `ghost`,
                                    size: `icon`,
                                    className: `size-12 ${e <= o ? `text-terracotta` : `text-muted-foreground`}`,
                                    onClick: () => {
                                      (s(e), k((e) => ({ ...e, rating: `` })));
                                    },
                                    onKeyDown: (t) => {
                                      if (
                                        [
                                          `ArrowRight`,
                                          `ArrowUp`,
                                          `ArrowLeft`,
                                          `ArrowDown`,
                                        ].includes(t.key)
                                      ) {
                                        t.preventDefault();
                                        let n = Math.min(
                                          5,
                                          Math.max(
                                            1,
                                            e +
                                              ([
                                                `ArrowRight`,
                                                `ArrowUp`,
                                              ].includes(t.key)
                                                ? 1
                                                : -1),
                                          ),
                                        );
                                        s(n);
                                        let r =
                                          t.currentTarget.parentElement?.children.item(
                                            n - 1,
                                          );
                                        r instanceof HTMLElement && r.focus();
                                      }
                                    },
                                    children: (0, D.jsx)(w, {
                                      className: e <= o ? `fill-current` : ``,
                                    }),
                                  },
                                  e,
                                ),
                              ),
                            }),
                            o > 0 &&
                              (0, D.jsxs)(`p`, {
                                className: `mt-2 text-sm text-muted-foreground`,
                                children: [o, ` out of 5 stars`],
                              }),
                            O.rating &&
                              (0, D.jsx)(`p`, {
                                id: `rating-error`,
                                role: `alert`,
                                className: `mt-2 text-sm text-terracotta`,
                                children: O.rating,
                              }),
                          ],
                        }),
                        (0, D.jsxs)(`div`, {
                          children: [
                            (0, D.jsxs)(`label`, {
                              htmlFor: `feedback-name`,
                              className: `font-semibold`,
                              children: [
                                `Name `,
                                (0, D.jsx)(`span`, {
                                  className: `font-normal text-muted-foreground`,
                                  children: `(optional)`,
                                }),
                              ],
                            }),
                            (0, D.jsx)(`input`, {
                              id: `feedback-name`,
                              name: `name`,
                              autoComplete: `name`,
                              maxLength: 100,
                              className: N,
                              "aria-invalid": !!O.name,
                            }),
                            O.name &&
                              (0, D.jsx)(`p`, {
                                role: `alert`,
                                className: `mt-2 text-terracotta`,
                                children: O.name,
                              }),
                          ],
                        }),
                        (0, D.jsxs)(`div`, {
                          children: [
                            (0, D.jsxs)(`label`, {
                              htmlFor: `feedback-category`,
                              className: `font-semibold`,
                              children: [
                                `Course / category `,
                                (0, D.jsx)(`span`, {
                                  className: `font-normal text-muted-foreground`,
                                  children: `(optional)`,
                                }),
                              ],
                            }),
                            (0, D.jsxs)(`select`, {
                              id: `feedback-category`,
                              name: `category`,
                              className: N,
                              children: [
                                (0, D.jsx)(`option`, {
                                  value: ``,
                                  children: `Select a category`,
                                }),
                                Object.keys(m).map((e) =>
                                  (0, D.jsx)(`option`, { children: e }, e),
                                ),
                              ],
                            }),
                          ],
                        }),
                        (0, D.jsxs)(`div`, {
                          children: [
                            (0, D.jsxs)(`label`, {
                              htmlFor: `feedback-message`,
                              className: `font-semibold`,
                              children: [
                                `Feedback `,
                                (0, D.jsx)(`span`, {
                                  className: `text-terracotta`,
                                  children: `*`,
                                }),
                              ],
                            }),
                            (0, D.jsx)(`textarea`, {
                              id: `feedback-message`,
                              name: `message`,
                              rows: 6,
                              maxLength: 2e3,
                              required: !0,
                              className: N,
                              "aria-invalid": !!O.message,
                              "aria-describedby": O.message
                                ? `message-error`
                                : void 0,
                            }),
                            O.message &&
                              (0, D.jsx)(`p`, {
                                id: `message-error`,
                                role: `alert`,
                                className: `mt-2 text-sm text-terracotta`,
                                children: O.message,
                              }),
                            (0, D.jsx)(`p`, {
                              className: `mt-2 text-sm text-muted-foreground`,
                              children: `Your feedback goes straight to the academy team.`,
                            }),
                          ],
                        }),
                        A &&
                          (0, D.jsx)(`p`, {
                            role: `alert`,
                            className: `border-l-2 border-terracotta pl-4 text-terracotta`,
                            children: A,
                          }),
                        (0, D.jsxs)(g, {
                          type: `submit`,
                          size: `lg`,
                          disabled: l,
                          className: `min-h-12`,
                          children: [
                            (0, D.jsx)(C, { "aria-hidden": `true` }),
                            l ? `Sending…` : `Send feedback`,
                          ],
                        }),
                      ],
                    }),
              }),
            ],
          }),
        ],
      }),
      (0, D.jsx)(u, {}),
    ],
  });
}
export { O as component };
