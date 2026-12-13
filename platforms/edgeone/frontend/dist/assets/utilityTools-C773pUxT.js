const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/passwordGenerator-MpuKLJWX.js","assets/element-plus-BXkXtotA.js","assets/vue-core-DW8rIolU.js","assets/element-plus-CqJ-3YyC.css","assets/index-DNwoheaK.js","assets/pdf-utils-dRdNPLPO.js","assets/compression-utils-BzBbrBKd.js","assets/simplewebauthn-3qpiAaRi.js","assets/tanstack-query-CWdaVIeG.js","assets/index-iUO0KAcf.css","assets/timeSync-C-WIExMx.js","assets/qrParser-BeA0mKEA.js","assets/totpSecret-B9i0Ci8c.js","assets/common-C8Qpi9NR.js","assets/vaultService-oCNnIsWu.js","assets/resourceRegistry-sDyJb3qT.js","assets/qr-utils-DDUo68xP.js","assets/appsReview-BL7LuMX9.js","assets/iconProtonAuth-BJZRHaqr.js","assets/iconLastPassAuth-Dzq1WYNN.js"])))=>i.map(i=>d[i]);
import { _, __tla as __tla_0 } from "./pdf-utils-dRdNPLPO.js";
import { u as x, g as z, aD as O, ay as q, az as B, aV as N, a3 as $ } from "./element-plus-BXkXtotA.js";
import { I as g } from "./iconToolbox-BseMf491.js";
import { N as F, w as M, __tla as __tla_1 } from "./index-DNwoheaK.js";
import { a6 as t, l as r, i as e, F as T, r as m, aF as h, at as k, al as n, k as E, ac as j, j as f, ag as w, g as y, W as Q, S as d, t as p } from "./vue-core-DW8rIolU.js";
import "./compression-utils-BzBbrBKd.js";
import "./simplewebauthn-3qpiAaRi.js";
import "./tanstack-query-CWdaVIeG.js";
let fe;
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
    let W, G, H, J, K, U, X, Y, Z, ee, te, oe, se, ae, ce, re;
    W = {
        class: "tools-wrapper"
    };
    G = {
        class: "tab-card-wrapper"
    };
    H = {
        class: "page-header-container"
    };
    J = {
        class: "page-header-hero"
    };
    K = {
        class: "hero-icon-wrapper"
    };
    U = {
        key: 0
    };
    X = {
        class: "page-desc-text"
    };
    Y = {
        class: "page-header-hero"
    };
    Z = {
        class: "hero-icon-wrapper"
    };
    ee = {
        key: 0
    };
    te = {
        class: "page-desc-text"
    };
    oe = {
        key: 0,
        class: "tools-grid"
    };
    se = {
        class: "tool-card-content"
    };
    ae = {
        class: "icon-wrapper"
    };
    ce = {
        class: "text-info"
    };
    re = {
        key: 1,
        class: "tool-container"
    };
    fe = {
        __name: "utilityTools",
        setup (ie) {
            const u = F(), C = p(()=>_(()=>import("./passwordGenerator-MpuKLJWX.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))), D = p(()=>_(()=>import("./timeSync-C-WIExMx.js"), __vite__mapDeps([10,1,2,3,4,5,6,7,8,9]))), I = p(()=>_(()=>import("./qrParser-BeA0mKEA.js").then(async (m)=>{
                        await m.__tla;
                        return m;
                    }), __vite__mapDeps([11,5,6,1,2,3,4,7,8,9]))), V = p(()=>_(()=>import("./totpSecret-B9i0Ci8c.js").then(async (m)=>{
                        await m.__tla;
                        return m;
                    }), __vite__mapDeps([12,5,6,1,2,3,8,13,4,7,9,14,15,16]))), P = p(()=>_(()=>import("./appsReview-BL7LuMX9.js"), __vite__mapDeps([17,1,2,3,18,4,5,6,7,8,9,19]))), i = y({
                get: ()=>u.activeSubTool,
                set: (s)=>{
                    u.activeSubTool = s;
                }
            }), { t: o } = M.global, v = y(()=>[
                    {
                        id: "totp-secret",
                        title: o("tools.totp_secret_title"),
                        desc: o("tools.totp_secret_desc"),
                        icon: d(O)
                    },
                    {
                        id: "apps-review",
                        title: o("tools.apps_review_title"),
                        desc: o("tools.apps_review_desc"),
                        icon: d(q)
                    },
                    {
                        id: "password",
                        title: o("tools.password_gen_title"),
                        desc: o("tools.password_gen_desc"),
                        icon: d(B)
                    },
                    {
                        id: "time-sync",
                        title: o("tools.time_sync_title"),
                        desc: o("tools.time_sync_desc"),
                        icon: d(N)
                    },
                    {
                        id: "qr-parser",
                        title: o("tools.qr_parser_title"),
                        desc: o("tools.qr_parser_desc"),
                        icon: d($)
                    }
                ]), S = (s)=>{
                const a = v.value.find((c)=>c.id === s);
                return a ? a.title : "工具";
            }, b = (s)=>{
                const a = v.value.find((c)=>c.id === s);
                return a ? a.desc : "";
            }, A = (s)=>{
                const a = v.value.find((c)=>c.id === s);
                return a ? a.icon : g;
            }, L = y(()=>{
                switch(i.value){
                    case "password":
                        return C;
                    case "time-sync":
                        return D;
                    case "qr-parser":
                        return I;
                    case "totp-secret":
                        return V;
                    case "apps-review":
                        return P;
                    default:
                        return null;
                }
            });
            return (s, a)=>{
                const c = x, R = z;
                return t(), r("div", W, [
                    e("div", G, [
                        e("div", H, [
                            i.value ? (t(), r(T, {
                                key: 1
                            }, [
                                e("div", Y, [
                                    e("div", Z, [
                                        m(c, {
                                            size: 28
                                        }, {
                                            default: h(()=>[
                                                    (t(), f(w(A(i.value))))
                                                ]),
                                            _: 1
                                        })
                                    ]),
                                    k(u).isMobile ? E("", !0) : (t(), r("h2", ee, n(S(i.value)), 1))
                                ]),
                                e("p", te, n(b(i.value)), 1)
                            ], 64)) : (t(), r(T, {
                                key: 0
                            }, [
                                e("div", J, [
                                    e("div", K, [
                                        m(c, {
                                            size: 28
                                        }, {
                                            default: h(()=>[
                                                    m(g)
                                                ]),
                                            _: 1
                                        })
                                    ]),
                                    k(u).isMobile ? E("", !0) : (t(), r("h2", U, n(s.$t("tools.title")), 1))
                                ]),
                                e("p", X, n(s.$t("tools.desc")), 1)
                            ], 64))
                        ]),
                        i.value ? (t(), r("div", re, [
                            (t(), f(w(L.value)))
                        ])) : (t(), r("div", oe, [
                            (t(!0), r(T, null, j(v.value, (l)=>(t(), f(R, {
                                    key: l.id,
                                    shadow: "hover",
                                    class: Q([
                                        "tool-card",
                                        `tool-card-${l.id}`
                                    ]),
                                    onClick: (le)=>i.value = l.id
                                }, {
                                    default: h(()=>[
                                            e("div", se, [
                                                e("div", ae, [
                                                    m(c, {
                                                        size: 32
                                                    }, {
                                                        default: h(()=>[
                                                                (t(), f(w(l.icon)))
                                                            ]),
                                                        _: 2
                                                    }, 1024)
                                                ]),
                                                e("div", ce, [
                                                    e("h3", null, n(l.title), 1),
                                                    e("p", null, n(l.desc), 1)
                                                ])
                                            ])
                                        ]),
                                    _: 2
                                }, 1032, [
                                    "class",
                                    "onClick"
                                ]))), 128))
                        ]))
                    ])
                ]);
            };
        }
    };
});
export { fe as default, __tla };
