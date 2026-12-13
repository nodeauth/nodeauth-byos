const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/qrScanner-P4h73AUJ.js","assets/element-plus-BXkXtotA.js","assets/vue-core-DW8rIolU.js","assets/element-plus-CqJ-3YyC.css","assets/qr-utils-DDUo68xP.js","assets/index-DNwoheaK.js","assets/pdf-utils-dRdNPLPO.js","assets/compression-utils-BzBbrBKd.js","assets/simplewebauthn-3qpiAaRi.js","assets/tanstack-query-CWdaVIeG.js","assets/index-iUO0KAcf.css"])))=>i.map(i=>d[i]);
import { _ as V, __tla as __tla_0 } from "./pdf-utils-dRdNPLPO.js";
import { n as h, w as S, u as k, ah as q, e as C, C as l } from "./element-plus-BXkXtotA.js";
import { w as g, __tla as __tla_1 } from "./index-DNwoheaK.js";
import { a6 as c, l as r, i as x, r as t, at as i, aF as s, q as u, al as _, k as B, t as N, aa as b } from "./vue-core-DW8rIolU.js";
import "./compression-utils-BzBbrBKd.js";
import "./simplewebauthn-3qpiAaRi.js";
import "./tanstack-query-CWdaVIeG.js";
let O;
let __tla = Promise.all([
    (()=>{
        try {
            return __tla_0;
        } catch  {}
    })(),
    (()=>{
        try {
            return __tla_1;
        } catch  {}
    })()
]).then(async ()=>{
    let D, I, P;
    D = {
        class: "tool-pane"
    };
    I = {
        class: "qr-parser-container"
    };
    P = {
        key: 0,
        class: "result-section mt-20"
    };
    O = {
        __name: "qrParser",
        setup (R) {
            const p = N(()=>V(()=>import("./qrScanner-P4h73AUJ.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]))), e = b(""), { t: a } = g.global, d = (o)=>{
                e.value = o, l.success(a("tools.qr_parsed"));
            }, m = async ()=>{
                if (e.value) try {
                    await navigator.clipboard.writeText(e.value), l.success(a("tools.password_copied"));
                } catch  {}
            };
            return (o, n)=>{
                const f = h, v = S, y = k, w = C;
                return c(), r("div", D, [
                    x("div", I, [
                        t(i(p), {
                            onScanSuccess: d
                        }),
                        e.value ? (c(), r("div", P, [
                            t(f, {
                                "content-position": "left"
                            }, {
                                default: s(()=>[
                                        u(_(o.$t("tools.qr_result")), 1)
                                    ]),
                                _: 1
                            }),
                            t(v, {
                                modelValue: e.value,
                                "onUpdate:modelValue": n[0] || (n[0] = (E)=>e.value = E),
                                type: "textarea",
                                rows: 3,
                                readonly: "",
                                resize: "none"
                            }, null, 8, [
                                "modelValue"
                            ]),
                            t(w, {
                                type: "success",
                                plain: "",
                                class: "w-full mt-10",
                                onClick: m
                            }, {
                                default: s(()=>[
                                        t(y, null, {
                                            default: s(()=>[
                                                    t(i(q))
                                                ]),
                                            _: 1
                                        }),
                                        u(" " + _(o.$t("common.copy")), 1)
                                    ]),
                                _: 1
                            })
                        ])) : B("", !0)
                    ])
                ]);
            };
        }
    };
});
export { O as default, __tla };
