import { t as e } from "./jsx-runtime-B-hcVAMW.js";
import { t } from "./createLucideIcon-CLdWFMku.js";
import { c as n, d as r } from "./index-j8Eehyj1.js";
var i = t(`mail`, [
    [`path`, { d: `m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`, key: `132q7q` }],
    [
      `rect`,
      { x: `2`, y: `4`, width: `20`, height: `16`, rx: `2`, key: `izxlao` },
    ],
  ]),
  a = t(`message-circle`, [
    [
      `path`,
      {
        d: `M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,
        key: `1sd12s`,
      },
    ],
  ]),
  o = t(`phone`, [
    [
      `path`,
      {
        d: `M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,
        key: `9njp5v`,
      },
    ],
  ]),
  s = e();
function c({ message: e, light: t = !1 }) {
  return (0, s.jsxs)(`div`, {
    className: `mt-5 flex flex-wrap gap-3 ${t ? `text-ivory` : `text-midnight`}`,
    children: [
      (0, s.jsxs)(`a`, {
        href: n.additionalMobileHref,
        className: `inline-flex min-h-12 items-center gap-2 rounded-sm border border-current px-4 text-sm font-semibold transition hover:text-terracotta`,
        children: [
          (0, s.jsx)(o, {
            className: `size-4 shrink-0`,
            "aria-hidden": `true`,
          }),
          `Mobile `,
          n.additionalMobile,
        ],
      }),
      (0, s.jsxs)(`a`, {
        href: r(e, `919217141257`),
        target: `_blank`,
        rel: `noopener noreferrer`,
        className: `inline-flex min-h-12 items-center gap-2 rounded-sm border border-current px-4 text-sm font-semibold transition hover:text-terracotta`,
        children: [
          (0, s.jsx)(a, {
            className: `size-4 shrink-0`,
            "aria-hidden": `true`,
          }),
          `WhatsApp `,
          n.additionalMobile,
        ],
      }),
    ],
  });
}
export { i, o as n, a as r, c as t };
