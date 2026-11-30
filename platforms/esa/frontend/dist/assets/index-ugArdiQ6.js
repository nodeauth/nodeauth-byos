const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vaultService-BGQQc2Oq.js","assets/pdf-utils-BCRGp2im.js","assets/compression-utils-BzBbrBKd.js","assets/resourceRegistry-yHLVqQHM.js","assets/vue-core-DW8rIolU.js","assets/dataExport-IVPoVwGz.js","assets/element-plus-CCPnjKpy.js","assets/element-plus-CqJ-3YyC.css","assets/iconProtonAuth-Bdcy0ViR.js","assets/dataMigrationService-Se8KbM8H.js","assets/wa-sqlite-CPsif24c.js","assets/qr-utils-TyG6HmXP.js","assets/argon2-browser-At5OheAR.js","assets/hash-wasm-Dup_VHWH.js","assets/simplewebauthn-3qpiAaRi.js","assets/tanstack-query-CWdaVIeG.js","assets/common-DuHabcAp.js","assets/responsiveOverlay-BMNhZyrT.js","assets/responsiveOverlay-DXpm1mUF.css","assets/dataExport-BViWmYxM.css","assets/dataImport-Dr0V6bl3.js","assets/iconLastPassAuth-D7vsGV2z.js","assets/dataBackup-DaB1yyXk.js","assets/utilityTools-DgFuq5Bh.js","assets/iconToolbox--atol4av.js","assets/passkeySettings-DnC3C_5g.js","assets/webAuthnService-BO6IstGG.js","assets/emergency-CulsYGzG.js","assets/home-CDOrzepo.js","assets/home-wjBgacGz.css","assets/login-DWfbpGd1.js","assets/oauthCallback-D-7MdHAr.js","assets/healthCheck-qIq64cWj.js","assets/healthCheck-BE_DNSto.css"])))=>i.map(i=>d[i]);
import { _ as te, __tla as __tla_0 } from "./pdf-utils-BCRGp2im.js";
import { w as Hr, aD as Ie, O as Vr, aa as O, aj as qr, g as we, u as St, a3 as Un, x as Gr, G as Kr, y as Yr, a2 as Kt, A as Ce, r as V, a as zr, F as Wt, v as at, a8 as jr, a6 as F, l as re, i as B, av as Na, aw as Bn, V as Qr, at as C, j as Te, k as he, aI as Xr, aF as ce, q as Ge, al as ye, b as Wn, W as $t, Y as Ya, R as $n, a4 as Jr, ac as za, $ as Zr, ag as eo, t as to, n as ao, s as no, h as ro, m as oo } from "./vue-core-DW8rIolU.js";
import { C as De, _ as Hn, e as Ra, W as so, aR as io, aF as co, u as Yt, aA as ma, aN as ja, w as lo, aJ as uo, d as _o, aC as Vn, a0 as po, D as qn, F as fo, k as mo, b2 as go, am as ho, a as yo, r as bo } from "./element-plus-CCPnjKpy.js";
import { s as Qa, a as Xa, W as vo, b as Ja } from "./simplewebauthn-3qpiAaRi.js";
import { Q as wo, V as ko } from "./tanstack-query-CWdaVIeG.js";
import "./compression-utils-BzBbrBKd.js";
let Ql, Ue, de, Wc, qa, Nl, Jc, It, il, nt, Kl, pt, Pt, _t, Fr, wu, xr, nl, Xt, To, ku, hu, Qe, Pa, pu, bu, yu, fu, vu, gu, it, Tt, me, Ca, _u, Dr, xn, ne, Oa, mu, K, du, W, $c, ke;
let __tla = Promise.all([
    (()=>{
        try {
            return __tla_0;
        } catch  {}
    })()
]).then(async ()=>{
    (function() {
        const t = document.createElement("link").relList;
        if (t && t.supports && t.supports("modulepreload")) return;
        for (const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);
        new MutationObserver((r)=>{
            for (const o of r)if (o.type === "childList") for (const s of o.addedNodes)s.tagName === "LINK" && s.rel === "modulepreload" && n(s);
        }).observe(document, {
            childList: !0,
            subtree: !0
        });
        function a(r) {
            const o = {};
            return r.integrity && (o.integrity = r.integrity), r.referrerPolicy && (o.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? o.credentials = "include" : r.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin", o;
        }
        function n(r) {
            if (r.ep) return;
            r.ep = !0;
            const o = a(r);
            fetch(r.href, o);
        }
    })();
    const Be = {
        DEBUG: 0,
        INFO: 1,
        WARN: 2,
        ERROR: 3
    }, Za = {
        debug: Be.DEBUG,
        info: Be.INFO,
        warn: Be.WARN,
        error: Be.ERROR
    };
    class Eo {
        constructor(){
            this.level = Be.INFO, this.setLevel("warn");
        }
        setLevel(t) {
            if (typeof t == "string") {
                const a = t.toLowerCase();
                Za[a] !== void 0 && (this.level = Za[a]);
            } else typeof t == "number" && (this.level = t);
        }
        formatMessage(t, a) {
            return `[${new Date().toLocaleTimeString()}] [${t.toUpperCase()}] ${a}`;
        }
        debug(t, ...a) {
            this.level <= Be.DEBUG && console.log(this.formatMessage("debug", t), ...a);
        }
        info(t, ...a) {
            this.level <= Be.INFO && console.info(this.formatMessage("info", t), ...a);
        }
        warn(t, ...a) {
            this.level <= Be.WARN && console.warn(this.formatMessage("warn", t), ...a);
        }
        error(t, ...a) {
            this.level <= Be.ERROR && console.error(this.formatMessage("error", t), ...a);
        }
    }
    W = new Eo;
    function Ao(e = {}) {
        const { immediate: t = !1, onNeedReload: a, onNeedRefresh: n, onOfflineReady: r, onRegistered: o, onRegisteredSW: s, onRegisterError: i } = e;
        let c, u;
        const y = async (d = !0)=>{
            await u;
        };
        async function g() {
            if ("serviceWorker" in navigator) {
                if (c = await te(async ()=>{
                    const { Workbox: d } = await import("./workbox-window.prod.es5-BBnX5xw4.js");
                    return {
                        Workbox: d
                    };
                }, []).then(({ Workbox: d })=>new d("/sw.js", {
                        scope: "/",
                        type: "classic"
                    })).catch((d)=>{
                    i?.(d);
                }), !c) return;
                c.addEventListener("activated", (d)=>{
                    (d.isUpdate || d.isExternal) && (a ? a() : window.location.reload());
                }), c.addEventListener("installed", (d)=>{
                    d.isUpdate || r?.();
                }), c.register({
                    immediate: t
                }).then((d)=>{
                    s ? s("/sw.js", d) : o?.(d);
                }).catch((d)=>{
                    i?.(d);
                });
            }
        }
        return u = g(), y;
    }
    To = "/logo.svg";
    const Ht = typeof window < "u", Ye = (e, t = !1)=>t ? Symbol.for(e) : Symbol(e), So = (e, t, a)=>Po({
            l: e,
            k: t,
            s: a
        }), Po = (e)=>JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), le = (e)=>typeof e == "number" && isFinite(e), Gn = (e)=>xa(e) === "[object Date]", et = (e)=>xa(e) === "[object RegExp]", Da = (e)=>j(e) && Object.keys(e).length === 0, oe = Object.assign, Io = Object.create, Y = (e = null)=>Io(e);
    let en;
    const Ke = ()=>en || (en = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : Y()), Co = Object.prototype.hasOwnProperty;
    function Le(e, t) {
        return Co.call(e, t);
    }
    function _e(e, t) {
        const a = e[t];
        return Le(e, t) ? a : void 0;
    }
    function Kn(e) {
        return Le(Object.prototype, e);
    }
    const Z = Array.isArray, Q = (e)=>typeof e == "function", L = (e)=>typeof e == "string", z = (e)=>typeof e == "boolean", U = (e)=>e !== null && typeof e == "object", Lo = (e)=>U(e) && Q(e.then) && Q(e.catch), Yn = Object.prototype.toString, xa = (e)=>Yn.call(e), j = (e)=>xa(e) === "[object Object]", zn = (e)=>e == null ? "" : Z(e) || j(e) && e.toString === Yn ? JSON.stringify(e, null, 2) : String(e);
    function Ma(e, t = "") {
        return e.reduce((a, n, r)=>r === 0 ? a + n : a + t + n, "");
    }
    function Oo(e, t) {
        typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
    }
    function ga(e) {
        return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
    }
    function No(e) {
        return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    const Ro = /^javascript:/i, Do = /^(?:href|xlink:href|src|action|formaction)$/i, jn = /&#(?:x([0-9a-f]+)|(\d+));?/gi, xo = /&(?:Tab|NewLine);/g, Mo = /&colon;?/gi, Fo = /[\u0000-\u0020\u007f-\u009f]/g, Uo = /^on\w/i, Bo = /^srcdoc$/i, Wo = /^(?:base|animate|set|script|plaintext)$/i, $o = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, sa = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, ia = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Rt = /<!--(?:>|->|[\s\S]*?--!?>)/y;
    function Qn(e, t, a) {
        const n = t || a;
        if (!n) return e;
        const r = Number.parseInt(n, t ? 16 : 10);
        return r <= 127 ? String.fromCharCode(r) : e;
    }
    function Xn(e) {
        const t = e.replace(jn, Qn).replace(xo, "").replace(Mo, ":").replace(Fo, "");
        return Ro.test(t);
    }
    function Ho(e) {
        const t = /url\s*\(/gi;
        let a = "", n = 0, r;
        for(; (r = t.exec(e)) !== null;){
            const o = r.index, s = t.lastIndex - 1;
            let i = s + 1, c = 1, u = null;
            for(; i < e.length; i++){
                const d = e[i];
                if (u) {
                    d === u && (u = null);
                    continue;
                }
                if (d === '"' || d === "'") u = d;
                else if (d === "(") c++;
                else if (d === ")" && (c--, c === 0)) break;
            }
            if (c !== 0) break;
            const y = e.slice(s + 1, i).trim(), g = y.startsWith('"') && y.endsWith('"') || y.startsWith("'") && y.endsWith("'") ? y.slice(1, -1).trim() : y;
            a += e.slice(n, o), a += Xn(g) ? "url(about:blank)" : e.slice(o, i + 1), n = i + 1;
        }
        return a + e.slice(n);
    }
    function Vo(e, t) {
        if (Do.test(e) && Xn(t)) return "about:blank";
        const a = e.toLowerCase() === "style" ? Ho(t) : t;
        return No(a);
    }
    function Xe(e) {
        return e.replace(/</g, "&lt;");
    }
    function qo(e, t, a, n) {
        let r = e;
        if (Uo.test(e) ? (n.eventHandler = !0, r = `&#111;n${e.slice(2)}`) : Bo.test(e) && (n.srcdoc = !0, r = `&#115;${e.slice(1)}`), t === void 0) return r;
        const o = a || "";
        return `${r}=${o}${Vo(e, t)}${o}`;
    }
    const xe = 0, tn = 1, Go = 2, Ko = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, Yo = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, zo = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, jo = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, Qo = /^(?:foreignobject|desc|title)$/, Xo = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Jn = /^(?:mi|mo|mn|ms|mtext)$/, Jo = /^(?:text\/html|application\/xhtml\+xml)$/i;
    function ha(e) {
        return e.replace(/[A-Z]+/g, (t)=>t.toLowerCase());
    }
    function Zo(e, t) {
        return !!e && e.namespace !== xe && (!e.integration || Jn.test(e.name) && (t === "mglyph" || t === "malignmark")) && !(e.name === "annotation-xml" && t === "svg");
    }
    function es(e, t) {
        return Yo.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
    }
    function Fa(e, t, a) {
        let n = "";
        for(let r = e.length - 1; r >= t; r--){
            const o = e[r];
            o.namespace === xe && o.name === "form" ? a[o.part] = Xe(a[o.part]) : n += `</${o.name}>`;
        }
        return e.length = t, n;
    }
    function Zn(e, t) {
        let a = e.length;
        for(; a > 0 && e[a - 1].namespace !== xe && !e[a - 1].integration;)a--;
        return Fa(e, a, t);
    }
    function ts(e, t, a, n, r) {
        const o = t.length + 1;
        let s = "";
        const i = e[e.length - 1];
        if (Zo(i, a)) {
            if (!es(a, n)) return r || e.push({
                name: a,
                namespace: i.namespace,
                integration: i.namespace === tn ? Qo.test(a) : Jn.test(a) || a === "annotation-xml" && Jo.test((n.get("encoding") || "").replace(jn, Qn)),
                part: o
            }), s;
            s = Zn(e, t);
        }
        if (zo.test(a)) for(let c = e.length - 1; c >= 0; c--){
            const u = e[c];
            if (u.namespace === xe ? jo.test(u.name) : u.integration) break;
            if (u.namespace === xe && u.name === "p") {
                s += Fa(e, c, t);
                break;
            }
        }
        if (!Xo.test(a)) return a === "svg" || a === "math" ? r || e.push({
            name: a,
            namespace: a === "svg" ? tn : Go,
            integration: !1,
            part: o
        }) : Ko.test(a) || e.push({
            name: a,
            namespace: xe,
            integration: !1,
            part: o
        }), s;
    }
    function as(e, t, a) {
        let n = "";
        (a === "p" || a === "br") && (n = Zn(e, t));
        let r = e.length - 1;
        for(; r >= 0 && e[r].namespace !== xe && e[r].name !== a;)r--;
        if (!(r >= 0 && e[r].namespace !== xe)) for(; r >= 0 && !(e[r].namespace === xe && e[r].name === a);)r--;
        return r < 0 ? a === "br" || a === "p" ? n : void 0 : (n += Fa(e, r + 1, t), e.length = r, n);
    }
    function er(e, t, a) {
        sa.lastIndex = t;
        const n = sa.exec(e);
        if (!n) return;
        const [, r, o] = n;
        let s = n[0];
        const i = new Map;
        let c;
        for(ia.lastIndex = sa.lastIndex; c = ia.exec(e);){
            const [u, y, g, d, m, p, v, k] = c;
            if (g) {
                const f = ia.lastIndex;
                return [
                    r ? e.slice(t, f) : s + u,
                    o,
                    f,
                    !r && y.endsWith("/"),
                    i
                ];
            }
            if (m && !v) break;
            if (!r) {
                const f = m ? p : k, b = ha(d);
                i.has(b) || i.set(b, f || ""), s += y + qo(d, f, m, a);
            }
        }
        return [
            s,
            o,
            -1,
            !1,
            i
        ];
    }
    function ns(e, t, a) {
        for(let n = e.indexOf("</", t); n !== -1; n = e.indexOf("</", n + 2)){
            const r = er(e, n, {});
            if (r && r[1].toLowerCase() === a.toLowerCase()) return r[2] === -1 ? -1 : n;
        }
        return -1;
    }
    function rs(e) {
        const t = {}, a = [], n = [];
        let r = 0, o;
        for(; (o = e.indexOf("<", r)) !== -1;){
            a.push(e.slice(r, o)), r = o + 1;
            const s = er(e, o, t);
            if (s) {
                const [i, c, u, y, g] = s;
                if (u === -1) {
                    t.unclosed = !0, a.push(Xe(e.slice(o))), r = e.length;
                    break;
                }
                if (r = u, i[1] === "/") {
                    const d = as(n, a, ha(c));
                    d === void 0 ? t.closed = !0 : (d && (t.closed = !0), a.push(d + i));
                } else if (Wo.test(c)) t.element = !0, a.push(Xe(i));
                else {
                    let d = "";
                    if ($o.test(c)) {
                        const p = ns(e, u, c);
                        if (p === -1) {
                            t.unclosed = !0, a.push(Xe(i));
                            continue;
                        }
                        d = Xe(e.slice(u, p)), r = p;
                    }
                    const m = ts(n, a, ha(c), g, y);
                    m === void 0 ? (t.closed = !0, a.push(Xe(i) + d)) : a.push(m, i + d);
                }
                continue;
            }
            if (Rt.lastIndex = o, Rt.test(e)) {
                a.push(e.slice(o, Rt.lastIndex)), r = Rt.lastIndex;
                continue;
            }
            e.startsWith("<!--", o) && (t.unclosed = !0), a.push("&lt;");
        }
        a.push(e.slice(r));
        for(let s = n.length - 1; s >= 0; s--){
            const i = n[s];
            t.closed = !0, i.namespace === xe && i.name === "form" ? a[i.part] = Xe(a[i.part]) : a.push(`</${i.name}>`);
        }
        return a.join("");
    }
    const an = (e)=>!U(e) || Z(e);
    function Bt(e, t) {
        if (an(e) || an(t) || t === Object.prototype) throw new Error("Invalid value");
        const a = [
            {
                src: e,
                des: t
            }
        ];
        for(; a.length;){
            const { src: n, des: r } = a.pop();
            Object.keys(n).forEach((o)=>{
                if (o === "__proto__") return;
                const s = n[o];
                if (Z(s)) {
                    const i = [];
                    i.length = s.length, r[o] = i, a.push({
                        src: s,
                        des: i
                    });
                } else U(s) ? ((!U(r[o]) || Z(r[o])) && (r[o] = Y()), a.push({
                    src: s,
                    des: r[o]
                })) : r[o] = s;
            });
        }
    }
    function os(e, t, a) {
        return {
            line: e,
            column: t,
            offset: a
        };
    }
    function ya(e, t, a) {
        return {
            start: e,
            end: t
        };
    }
    const q = {
        EXPECTED_TOKEN: 1,
        INVALID_TOKEN_IN_PLACEHOLDER: 2,
        UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
        UNKNOWN_ESCAPE_SEQUENCE: 4,
        INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
        UNBALANCED_CLOSING_BRACE: 6,
        UNTERMINATED_CLOSING_BRACE: 7,
        EMPTY_PLACEHOLDER: 8,
        NOT_ALLOW_NEST_PLACEHOLDER: 9,
        INVALID_LINKED_FORMAT: 10,
        MUST_HAVE_MESSAGES_IN_PLURAL: 11,
        UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
        UNEXPECTED_EMPTY_LINKED_KEY: 13,
        UNEXPECTED_LEXICAL_ANALYSIS: 14
    }, ss = 17;
    function zt(e, t, a = {}) {
        const { domain: n, messages: r, args: o } = a, s = e, i = new SyntaxError(String(s));
        return i.code = e, t && (i.location = t), i.domain = n, i;
    }
    function is(e) {
        throw e;
    }
    const Ne = " ", cs = "\r", ge = `
`, ls = "\u2028", us = "\u2029";
    function ds(e) {
        const t = e;
        let a = 0, n = 1, r = 1, o = 0;
        const s = (A)=>t[A] === cs && t[A + 1] === ge, i = (A)=>t[A] === ge, c = (A)=>t[A] === us, u = (A)=>t[A] === ls, y = (A)=>s(A) || i(A) || c(A) || u(A), g = ()=>a, d = ()=>n, m = ()=>r, p = ()=>o, v = (A)=>s(A) || c(A) || u(A) ? ge : t[A], k = ()=>v(a), f = ()=>v(a + o);
        function b() {
            return o = 0, y(a) && (n++, r = 0), s(a) && a++, a++, r++, t[a];
        }
        function S() {
            return s(a + o) && o++, o++, t[a + o];
        }
        function h() {
            a = 0, n = 1, r = 1, o = 0;
        }
        function P(A = 0) {
            o = A;
        }
        function I() {
            const A = a + o;
            for(; A !== a;)b();
            o = 0;
        }
        return {
            index: g,
            line: d,
            column: m,
            peekOffset: p,
            charAt: v,
            currentChar: k,
            currentPeek: f,
            next: b,
            peek: S,
            reset: h,
            resetPeek: P,
            skipToPeek: I
        };
    }
    const Fe = void 0, nn = "	", rn = "'", _s = "tokenizer";
    function ps(e, t = {}) {
        const a = t.location !== !1, n = ds(e), r = ()=>n.index(), o = ()=>os(n.line(), n.column(), n.index()), s = o(), i = r(), c = {
            currentType: 13,
            offset: i,
            startLoc: s,
            endLoc: s,
            lastType: 13,
            lastOffset: i,
            lastStartLoc: s,
            lastEndLoc: s,
            braceNest: 0,
            inLinked: !1,
            text: ""
        }, u = ()=>c, { onError: y } = t;
        function g(l, _, E, ...R) {
            const ee = u();
            if (_.column += E, _.offset += E, y) {
                const se = a ? ya(ee.startLoc, _) : null, Ae = zt(l, se, {
                    domain: _s,
                    args: R
                });
                y(Ae);
            }
        }
        function d(l, _, E) {
            l.endLoc = o(), l.currentType = _;
            const R = {
                type: _
            };
            return a && (R.loc = ya(l.startLoc, l.endLoc)), E != null && (R.value = E), R;
        }
        const m = (l)=>d(l, 13);
        function p(l, _) {
            return l.currentChar() === _ ? (l.next(), _) : (g(q.EXPECTED_TOKEN, o(), 0, _), "");
        }
        function v(l) {
            let _ = "";
            for(; l.currentPeek() === Ne || l.currentPeek() === ge;)_ += l.currentPeek(), l.peek();
            return _;
        }
        function k(l) {
            const _ = v(l);
            return l.skipToPeek(), _;
        }
        function f(l) {
            if (l === Fe) return !1;
            const _ = l.charCodeAt(0);
            return _ >= 97 && _ <= 122 || _ >= 65 && _ <= 90 || _ === 95;
        }
        function b(l) {
            if (l === Fe) return !1;
            const _ = l.charCodeAt(0);
            return _ >= 48 && _ <= 57;
        }
        function S(l, _) {
            const { currentType: E } = _;
            if (E !== 2) return !1;
            v(l);
            const R = f(l.currentPeek());
            return l.resetPeek(), R;
        }
        function h(l, _) {
            const { currentType: E } = _;
            if (E !== 2) return !1;
            v(l);
            const R = l.currentPeek() === "-" ? l.peek() : l.currentPeek(), ee = b(R);
            return l.resetPeek(), ee;
        }
        function P(l, _) {
            const { currentType: E } = _;
            if (E !== 2) return !1;
            v(l);
            const R = l.currentPeek() === rn;
            return l.resetPeek(), R;
        }
        function I(l, _) {
            const { currentType: E } = _;
            if (E !== 7) return !1;
            v(l);
            const R = l.currentPeek() === ".";
            return l.resetPeek(), R;
        }
        function A(l, _) {
            const { currentType: E } = _;
            if (E !== 8) return !1;
            v(l);
            const R = f(l.currentPeek());
            return l.resetPeek(), R;
        }
        function M(l, _) {
            const { currentType: E } = _;
            if (!(E === 7 || E === 11)) return !1;
            v(l);
            const R = l.currentPeek() === ":";
            return l.resetPeek(), R;
        }
        function $(l, _) {
            const { currentType: E } = _;
            if (E !== 9) return !1;
            const R = ()=>{
                const se = l.currentPeek();
                return se === "{" ? f(l.peek()) : se === "@" || se === "|" || se === ":" || se === "." || se === Ne || !se ? !1 : se === ge ? (l.peek(), R()) : ae(l, !1);
            }, ee = R();
            return l.resetPeek(), ee;
        }
        function X(l) {
            v(l);
            const _ = l.currentPeek() === "|";
            return l.resetPeek(), _;
        }
        function ae(l, _ = !0) {
            const E = (ee = !1, se = "")=>{
                const Ae = l.currentPeek();
                return Ae === "{" || Ae === "@" || !Ae ? ee : Ae === "|" ? !(se === Ne || se === ge) : Ae === Ne ? (l.peek(), E(!0, Ne)) : Ae === ge ? (l.peek(), E(!0, ge)) : !0;
            }, R = E();
            return _ && l.resetPeek(), R;
        }
        function J(l, _) {
            const E = l.currentChar();
            return E === Fe ? Fe : _(E) ? (l.next(), E) : null;
        }
        function Oe(l) {
            const _ = l.charCodeAt(0);
            return _ >= 97 && _ <= 122 || _ >= 65 && _ <= 90 || _ >= 48 && _ <= 57 || _ === 95 || _ === 36;
        }
        function D(l) {
            return J(l, Oe);
        }
        function x(l) {
            const _ = l.charCodeAt(0);
            return _ >= 97 && _ <= 122 || _ >= 65 && _ <= 90 || _ >= 48 && _ <= 57 || _ === 95 || _ === 36 || _ === 45;
        }
        function N(l) {
            return J(l, x);
        }
        function H(l) {
            const _ = l.charCodeAt(0);
            return _ >= 48 && _ <= 57;
        }
        function G(l) {
            return J(l, H);
        }
        function ve(l) {
            const _ = l.charCodeAt(0);
            return _ >= 48 && _ <= 57 || _ >= 65 && _ <= 70 || _ >= 97 && _ <= 102;
        }
        function Se(l) {
            return J(l, ve);
        }
        function Pe(l) {
            let _ = "", E = "";
            for(; _ = G(l);)E += _;
            return E;
        }
        function Ct(l) {
            let _ = "";
            for(;;){
                const E = l.currentChar();
                if (E === "\\") {
                    const R = l.peek();
                    R === "{" || R === "}" || R === "@" || R === "|" || R === "\\" ? (_ += E + R, l.next(), l.next()) : (l.resetPeek(), _ += E, l.next());
                } else {
                    if (E === "{" || E === "}" || E === "@" || E === "|" || !E) break;
                    if (E === Ne || E === ge) if (ae(l)) _ += E, l.next();
                    else {
                        if (X(l)) break;
                        _ += E, l.next();
                    }
                    else _ += E, l.next();
                }
            }
            return _;
        }
        function Jt(l) {
            k(l);
            let _ = "", E = "";
            for(; _ = N(l);)E += _;
            const R = l.currentChar();
            if (R && R !== "}" && R !== Fe && R !== Ne && R !== ge && R !== "　") {
                const ee = Ot(l);
                return g(q.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, E + ee), E + ee;
            }
            return l.currentChar() === Fe && g(q.UNTERMINATED_CLOSING_BRACE, o(), 0), E;
        }
        function Zt(l) {
            k(l);
            let _ = "";
            return l.currentChar() === "-" ? (l.next(), _ += `-${Pe(l)}`) : _ += Pe(l), l.currentChar() === Fe && g(q.UNTERMINATED_CLOSING_BRACE, o(), 0), _;
        }
        function ea(l) {
            return l !== rn && l !== ge;
        }
        function ta(l) {
            k(l), p(l, "'");
            let _ = "", E = "";
            for(; _ = J(l, ea);)_ === "\\" ? E += Ka(l) : E += _;
            const R = l.currentChar();
            return R === ge || R === Fe ? (g(q.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, o(), 0), R === ge && (l.next(), p(l, "'")), E) : (p(l, "'"), E);
        }
        function Ka(l) {
            const _ = l.currentChar();
            switch(_){
                case "\\":
                case "'":
                    return l.next(), `\\${_}`;
                case "u":
                    return Lt(l, _, 4);
                case "U":
                    return Lt(l, _, 6);
                default:
                    return g(q.UNKNOWN_ESCAPE_SEQUENCE, o(), 0, _), "";
            }
        }
        function Lt(l, _, E) {
            p(l, _);
            let R = "";
            for(let ee = 0; ee < E; ee++){
                const se = Se(l);
                if (!se) {
                    g(q.INVALID_UNICODE_ESCAPE_SEQUENCE, o(), 0, `\\${_}${R}${l.currentChar()}`);
                    break;
                }
                R += se;
            }
            return `\\${_}${R}`;
        }
        function aa(l) {
            return l !== "{" && l !== "}" && l !== Ne && l !== ge;
        }
        function Ot(l) {
            k(l);
            let _ = "", E = "";
            for(; _ = J(l, aa);)E += _;
            return E;
        }
        function na(l) {
            let _ = "", E = "";
            for(; _ = D(l);)E += _;
            return E;
        }
        function ra(l) {
            return !(l === "{" || l === "@" || l === "|" || l === "(" || l === ")" || l === Ne || l === nn || l === ge);
        }
        function Nt(l) {
            for(; l.currentChar() === nn;)l.next();
            let _ = "", E;
            for(; (E = l.currentChar()) && ra(E);)_ += E, l.next();
            return _;
        }
        function ft(l) {
            k(l);
            const _ = p(l, "|");
            return k(l), _;
        }
        function mt(l, _) {
            let E = null;
            switch(l.currentChar()){
                case "{":
                    return _.braceNest >= 1 && g(q.NOT_ALLOW_NEST_PLACEHOLDER, o(), 0), l.next(), E = d(_, 2, "{"), k(l), _.braceNest++, E;
                case "}":
                    return _.braceNest > 0 && _.currentType === 2 && g(q.EMPTY_PLACEHOLDER, o(), 0), l.next(), E = d(_, 3, "}"), _.braceNest--, _.braceNest > 0 && k(l), _.inLinked && _.braceNest === 0 && (_.inLinked = !1), E;
                case "@":
                    return _.braceNest > 0 && g(q.UNTERMINATED_CLOSING_BRACE, o(), 0), E = rt(l, _) || m(_), _.braceNest = 0, E;
                default:
                    {
                        let ee = !0, se = !0, Ae = !0;
                        if (X(l)) return _.braceNest > 0 && g(q.UNTERMINATED_CLOSING_BRACE, o(), 0), E = d(_, 1, ft(l)), _.braceNest = 0, _.inLinked = !1, E;
                        if (_.braceNest > 0 && (_.currentType === 4 || _.currentType === 5 || _.currentType === 6)) return g(q.UNTERMINATED_CLOSING_BRACE, o(), 0), _.braceNest = 0, ot(l, _);
                        if (ee = S(l, _)) return E = d(_, 4, Jt(l)), k(l), E;
                        if (se = h(l, _)) return E = d(_, 5, Zt(l)), k(l), E;
                        if (Ae = P(l, _)) return E = d(_, 6, ta(l)), k(l), E;
                        if (!ee && !se && !Ae) return E = d(_, 12, Ot(l)), g(q.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, E.value), k(l), E;
                        break;
                    }
            }
            return E;
        }
        function rt(l, _) {
            const { currentType: E } = _;
            let R = null;
            const ee = l.currentChar();
            switch((E === 7 || E === 8 || E === 11 || E === 9) && (ee === ge || ee === Ne) && g(q.INVALID_LINKED_FORMAT, o(), 0), ee){
                case "@":
                    return l.next(), R = d(_, 7, "@"), _.inLinked = !0, R;
                case ".":
                    return k(l), l.next(), d(_, 8, ".");
                case ":":
                    return k(l), l.next(), d(_, 9, ":");
                default:
                    return X(l) ? (R = d(_, 1, ft(l)), _.braceNest = 0, _.inLinked = !1, R) : I(l, _) || M(l, _) ? (k(l), rt(l, _)) : A(l, _) ? (k(l), d(_, 11, na(l))) : $(l, _) ? (k(l), ee === "{" ? mt(l, _) || R : d(_, 10, Nt(l))) : (E === 7 && g(q.INVALID_LINKED_FORMAT, o(), 0), _.braceNest = 0, _.inLinked = !1, ot(l, _));
            }
        }
        function ot(l, _) {
            let E = {
                type: 13
            };
            if (_.braceNest > 0) return mt(l, _) || m(_);
            if (_.inLinked) return rt(l, _) || m(_);
            switch(l.currentChar()){
                case "{":
                    return mt(l, _) || m(_);
                case "}":
                    return g(q.UNBALANCED_CLOSING_BRACE, o(), 0), l.next(), d(_, 3, "}");
                case "@":
                    return rt(l, _) || m(_);
                default:
                    {
                        if (X(l)) return E = d(_, 1, ft(l)), _.braceNest = 0, _.inLinked = !1, E;
                        if (ae(l)) return d(_, 0, Ct(l));
                        break;
                    }
            }
            return E;
        }
        function oa() {
            const { currentType: l, offset: _, startLoc: E, endLoc: R } = c;
            return c.lastType = l, c.lastOffset = _, c.lastStartLoc = E, c.lastEndLoc = R, c.offset = r(), c.startLoc = o(), n.currentChar() === Fe ? d(c, 13) : ot(n, c);
        }
        return {
            nextToken: oa,
            currentOffset: r,
            currentPosition: o,
            context: u
        };
    }
    const fs = "parser", ms = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, gs = /\\([\\@{}|])/g;
    function hs(e, t) {
        return t;
    }
    function ys(e, t, a) {
        switch(e){
            case "\\\\":
                return "\\";
            case "\\'":
                return "'";
            default:
                {
                    const n = parseInt(t || a, 16);
                    return n <= 55295 || n >= 57344 ? String.fromCodePoint(n) : "�";
                }
        }
    }
    function bs(e = {}) {
        const t = e.location !== !1, { onError: a } = e;
        function n(f, b, S, h, ...P) {
            const I = f.currentPosition();
            if (I.offset += h, I.column += h, a) {
                const A = t ? ya(S, I) : null, M = zt(b, A, {
                    domain: fs,
                    args: P
                });
                a(M);
            }
        }
        function r(f, b, S) {
            const h = {
                type: f
            };
            return t && (h.start = b, h.end = b, h.loc = {
                start: S,
                end: S
            }), h;
        }
        function o(f, b, S, h) {
            t && (f.end = b, f.loc && (f.loc.end = S));
        }
        function s(f, b) {
            const S = f.context(), h = r(3, S.offset, S.startLoc);
            return h.value = b.replace(gs, hs), o(h, f.currentOffset(), f.currentPosition()), h;
        }
        function i(f, b) {
            const S = f.context(), { lastOffset: h, lastStartLoc: P } = S, I = r(5, h, P);
            return I.index = parseInt(b, 10), f.nextToken(), o(I, f.currentOffset(), f.currentPosition()), I;
        }
        function c(f, b) {
            const S = f.context(), { lastOffset: h, lastStartLoc: P } = S, I = r(4, h, P);
            return I.key = b, f.nextToken(), o(I, f.currentOffset(), f.currentPosition()), I;
        }
        function u(f, b) {
            const S = f.context(), { lastOffset: h, lastStartLoc: P } = S, I = r(9, h, P);
            return I.value = b.replace(ms, ys), f.nextToken(), o(I, f.currentOffset(), f.currentPosition()), I;
        }
        function y(f) {
            const b = f.nextToken(), S = f.context(), { lastOffset: h, lastStartLoc: P } = S, I = r(8, h, P);
            return b.type !== 11 ? (n(f, q.UNEXPECTED_EMPTY_LINKED_MODIFIER, S.lastStartLoc, 0), I.value = "", o(I, h, P), {
                nextConsumeToken: b,
                node: I
            }) : (b.value == null && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Re(b)), I.value = b.value || "", o(I, f.currentOffset(), f.currentPosition()), {
                node: I
            });
        }
        function g(f, b) {
            const S = f.context(), h = r(7, S.offset, S.startLoc);
            return h.value = b, o(h, f.currentOffset(), f.currentPosition()), h;
        }
        function d(f) {
            const b = f.context(), S = r(6, b.offset, b.startLoc);
            let h = f.nextToken();
            if (h.type === 8) {
                const P = y(f);
                S.modifier = P.node, h = P.nextConsumeToken || f.nextToken();
            }
            switch(h.type !== 9 && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Re(h)), h = f.nextToken(), h.type === 2 && (h = f.nextToken()), h.type){
                case 10:
                    h.value == null && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Re(h)), S.key = g(f, h.value || "");
                    break;
                case 4:
                    h.value == null && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Re(h)), S.key = c(f, h.value || "");
                    break;
                case 5:
                    h.value == null && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Re(h)), S.key = i(f, h.value || "");
                    break;
                case 6:
                    h.value == null && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Re(h)), S.key = u(f, h.value || "");
                    break;
                default:
                    {
                        n(f, q.UNEXPECTED_EMPTY_LINKED_KEY, b.lastStartLoc, 0);
                        const P = f.context(), I = r(7, P.offset, P.startLoc);
                        return I.value = "", o(I, P.offset, P.startLoc), S.key = I, o(S, P.offset, P.startLoc), {
                            nextConsumeToken: h,
                            node: S
                        };
                    }
            }
            return o(S, f.currentOffset(), f.currentPosition()), {
                node: S
            };
        }
        function m(f) {
            const b = f.context(), S = b.currentType === 1 ? f.currentOffset() : b.offset, h = b.currentType === 1 ? b.endLoc : b.startLoc, P = r(2, S, h);
            P.items = [];
            let I = null;
            do {
                const $ = I || f.nextToken();
                switch(I = null, $.type){
                    case 0:
                        $.value == null && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Re($)), P.items.push(s(f, $.value || ""));
                        break;
                    case 5:
                        $.value == null && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Re($)), P.items.push(i(f, $.value || ""));
                        break;
                    case 4:
                        $.value == null && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Re($)), P.items.push(c(f, $.value || ""));
                        break;
                    case 6:
                        $.value == null && n(f, q.UNEXPECTED_LEXICAL_ANALYSIS, b.lastStartLoc, 0, Re($)), P.items.push(u(f, $.value || ""));
                        break;
                    case 7:
                        {
                            const X = d(f);
                            P.items.push(X.node), I = X.nextConsumeToken || null;
                            break;
                        }
                }
            }while (b.currentType !== 13 && b.currentType !== 1);
            const A = b.currentType === 1 ? b.lastOffset : f.currentOffset(), M = b.currentType === 1 ? b.lastEndLoc : f.currentPosition();
            return o(P, A, M), P;
        }
        function p(f, b, S, h) {
            const P = f.context();
            let I = h.items.length === 0;
            const A = r(1, b, S);
            A.cases = [], A.cases.push(h);
            do {
                const M = m(f);
                I || (I = M.items.length === 0), A.cases.push(M);
            }while (P.currentType !== 13);
            return I && n(f, q.MUST_HAVE_MESSAGES_IN_PLURAL, S, 0), o(A, f.currentOffset(), f.currentPosition()), A;
        }
        function v(f) {
            const b = f.context(), { offset: S, startLoc: h } = b, P = m(f);
            return b.currentType === 13 ? P : p(f, S, h, P);
        }
        function k(f) {
            const b = ps(f, oe({}, e)), S = b.context(), h = r(0, S.offset, S.startLoc);
            return t && h.loc && (h.loc.source = f), h.body = v(b), e.onCacheKey && (h.cacheKey = e.onCacheKey(f)), S.currentType !== 13 && n(b, q.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, f[S.offset] || ""), o(h, b.currentOffset(), b.currentPosition()), h;
        }
        return {
            parse: k
        };
    }
    function Re(e) {
        if (e.type === 13) return "EOF";
        const t = (e.value || "").replace(/\r?\n/gu, "\\n");
        return t.length > 10 ? t.slice(0, 9) + "…" : t;
    }
    function vs(e, t = {}) {
        const a = {
            ast: e,
            helpers: new Set
        };
        return {
            context: ()=>a,
            helper: (o)=>(a.helpers.add(o), o)
        };
    }
    function on(e, t) {
        for(let a = 0; a < e.length; a++)Ua(e[a], t);
    }
    function Ua(e, t) {
        switch(e.type){
            case 1:
                on(e.cases, t), t.helper("plural");
                break;
            case 2:
                on(e.items, t);
                break;
            case 6:
                {
                    Ua(e.key, t), t.helper("linked"), t.helper("type");
                    break;
                }
            case 5:
                t.helper("interpolate"), t.helper("list");
                break;
            case 4:
                t.helper("interpolate"), t.helper("named");
                break;
        }
    }
    function ws(e, t = {}) {
        const a = vs(e);
        a.helper("normalize"), e.body && Ua(e.body, a);
        const n = a.context();
        e.helpers = Array.from(n.helpers);
    }
    function ks(e) {
        const t = e.body;
        return t.type === 2 ? sn(t) : t.cases.forEach((a)=>sn(a)), e;
    }
    function sn(e) {
        if (e.items.length === 1) {
            const t = e.items[0];
            (t.type === 3 || t.type === 9) && (e.static = t.value, delete t.value);
        } else {
            const t = [];
            for(let a = 0; a < e.items.length; a++){
                const n = e.items[a];
                if (!(n.type === 3 || n.type === 9) || n.value == null) break;
                t.push(n.value);
            }
            if (t.length === e.items.length) {
                e.static = Ma(t);
                for(let a = 0; a < e.items.length; a++){
                    const n = e.items[a];
                    (n.type === 3 || n.type === 9) && delete n.value;
                }
            }
        }
    }
    function ct(e) {
        switch(e.t = e.type, e.type){
            case 0:
                {
                    const t = e;
                    ct(t.body), t.b = t.body, delete t.body;
                    break;
                }
            case 1:
                {
                    const t = e, a = t.cases;
                    for(let n = 0; n < a.length; n++)ct(a[n]);
                    t.c = a, delete t.cases;
                    break;
                }
            case 2:
                {
                    const t = e, a = t.items;
                    for(let n = 0; n < a.length; n++)ct(a[n]);
                    t.i = a, delete t.items, t.static && (t.s = t.static, delete t.static);
                    break;
                }
            case 3:
            case 9:
            case 8:
            case 7:
                {
                    const t = e;
                    t.value && (t.v = t.value, delete t.value);
                    break;
                }
            case 6:
                {
                    const t = e;
                    ct(t.key), t.k = t.key, delete t.key, t.modifier && (ct(t.modifier), t.m = t.modifier, delete t.modifier);
                    break;
                }
            case 5:
                {
                    const t = e;
                    t.i = t.index, delete t.index;
                    break;
                }
            case 4:
                {
                    const t = e;
                    t.k = t.key, delete t.key;
                    break;
                }
        }
        delete e.type;
    }
    function Es(e, t) {
        const { filename: a, breakLineCode: n, needIndent: r } = t, o = t.location !== !1, s = {
            filename: a,
            code: "",
            column: 1,
            line: 1,
            offset: 0,
            map: void 0,
            breakLineCode: n,
            needIndent: r,
            indentLevel: 0
        };
        o && e.loc && (s.source = e.loc.source);
        const i = ()=>s;
        function c(v, k) {
            s.code += v;
        }
        function u(v, k = !0) {
            const f = k ? n : "";
            c(r ? f + "  ".repeat(v) : f);
        }
        function y(v = !0) {
            const k = ++s.indentLevel;
            v && u(k);
        }
        function g(v = !0) {
            const k = --s.indentLevel;
            v && u(k);
        }
        function d() {
            u(s.indentLevel);
        }
        return {
            context: i,
            push: c,
            indent: y,
            deindent: g,
            newline: d,
            helper: (v)=>`_${v}`,
            needIndent: ()=>s.needIndent
        };
    }
    function As(e, t) {
        const { helper: a } = e;
        e.push(`${a("linked")}(`), dt(e, t.key), t.modifier ? (e.push(", "), dt(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
    }
    function Ts(e, t) {
        const { helper: a, needIndent: n } = e;
        e.push(`${a("normalize")}([`), e.indent(n());
        const r = t.items.length;
        for(let o = 0; o < r && (dt(e, t.items[o]), o !== r - 1); o++)e.push(", ");
        e.deindent(n()), e.push("])");
    }
    function Ss(e, t) {
        const { helper: a, needIndent: n } = e;
        if (t.cases.length > 1) {
            e.push(`${a("plural")}([`), e.indent(n());
            const r = t.cases.length;
            for(let o = 0; o < r && (dt(e, t.cases[o]), o !== r - 1); o++)e.push(", ");
            e.deindent(n()), e.push("])");
        }
    }
    function Ps(e, t) {
        t.body ? dt(e, t.body) : e.push("null");
    }
    function dt(e, t) {
        const { helper: a } = e;
        switch(t.type){
            case 0:
                Ps(e, t);
                break;
            case 1:
                Ss(e, t);
                break;
            case 2:
                Ts(e, t);
                break;
            case 6:
                As(e, t);
                break;
            case 8:
                e.push(JSON.stringify(t.value), t);
                break;
            case 7:
                e.push(JSON.stringify(t.value), t);
                break;
            case 5:
                e.push(`${a("interpolate")}(${a("list")}(${t.index}))`, t);
                break;
            case 4:
                e.push(`${a("interpolate")}(${a("named")}(${JSON.stringify(t.key)}))`, t);
                break;
            case 9:
                e.push(JSON.stringify(t.value), t);
                break;
            case 3:
                e.push(JSON.stringify(t.value), t);
                break;
        }
    }
    const Is = (e, t = {})=>{
        const a = L(t.mode) ? t.mode : "normal", n = L(t.filename) ? t.filename : "message.intl";
        t.sourceMap;
        const r = t.breakLineCode != null ? t.breakLineCode : a === "arrow" ? ";" : `
`, o = t.needIndent ? t.needIndent : a !== "arrow", s = e.helpers || [], i = Es(e, {
            filename: n,
            breakLineCode: r,
            needIndent: o
        });
        i.push(a === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), i.indent(o), s.length > 0 && (i.push(`const { ${Ma(s.map((y)=>`${y}: _${y}`), ", ")} } = ctx`), i.newline()), i.push("return "), dt(i, e), i.deindent(o), i.push("}"), delete e.helpers;
        const { code: c, map: u } = i.context();
        return {
            ast: e,
            code: c,
            map: u ? u.toJSON() : void 0
        };
    };
    function Cs(e, t = {}) {
        const a = oe({}, t), n = !!a.jit, r = !!a.minify, o = a.optimize == null ? !0 : a.optimize, i = bs(a).parse(e);
        return n ? (o && ks(i), r && ct(i), {
            ast: i,
            code: ""
        }) : (ws(i, a), Is(i, a));
    }
    function Ls() {
        typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ke().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Ke().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
    }
    function tt(e) {
        return U(e) && Ba(e) === 0 && (Le(e, "b") || Le(e, "body"));
    }
    const tr = [
        "b",
        "body"
    ];
    function Os(e) {
        return ze(e, tr);
    }
    const ar = [
        "c",
        "cases"
    ];
    function Ns(e) {
        return ze(e, ar, []);
    }
    const nr = [
        "s",
        "static"
    ];
    function Rs(e) {
        return ze(e, nr);
    }
    const rr = [
        "i",
        "items"
    ];
    function Ds(e) {
        return ze(e, rr, []);
    }
    const or = [
        "t",
        "type"
    ];
    function Ba(e) {
        return ze(e, or);
    }
    const sr = [
        "v",
        "value"
    ];
    function Dt(e, t) {
        const a = ze(e, sr);
        if (a != null) return a;
        throw yt(t);
    }
    const ir = [
        "m",
        "modifier"
    ];
    function xs(e) {
        return ze(e, ir);
    }
    const cr = [
        "k",
        "key"
    ];
    function Ms(e) {
        const t = ze(e, cr);
        if (t) return t;
        throw yt(6);
    }
    function ze(e, t, a) {
        for(let n = 0; n < t.length; n++){
            const r = t[n];
            if (Le(e, r) && e[r] != null) return e[r];
        }
        return a;
    }
    const lr = [
        ...tr,
        ...ar,
        ...nr,
        ...rr,
        ...cr,
        ...ir,
        ...sr,
        ...or
    ];
    function yt(e) {
        return new Error(`unhandled node type: ${e}`);
    }
    function ca(e) {
        return (a)=>Fs(a, e);
    }
    function Fs(e, t) {
        const a = Os(t);
        if (a == null) throw yt(0);
        if (Ba(a) === 1) {
            const o = Ns(a);
            return e.plural(o.reduce((s, i)=>[
                    ...s,
                    cn(e, i)
                ], []));
        } else return cn(e, a);
    }
    function cn(e, t) {
        const a = Rs(t);
        if (a != null) return e.type === "text" ? a : e.normalize([
            a
        ]);
        {
            const n = Ds(t).reduce((r, o)=>[
                    ...r,
                    ba(e, o)
                ], []);
            return e.normalize(n);
        }
    }
    function ba(e, t) {
        const a = Ba(t);
        switch(a){
            case 3:
                return Dt(t, a);
            case 9:
                return Dt(t, a);
            case 4:
                {
                    const n = t;
                    if (Le(n, "k") && n.k) return e.interpolate(e.named(n.k));
                    if (Le(n, "key") && n.key) return e.interpolate(e.named(n.key));
                    throw yt(a);
                }
            case 5:
                {
                    const n = t;
                    if (Le(n, "i") && le(n.i)) return e.interpolate(e.list(n.i));
                    if (Le(n, "index") && le(n.index)) return e.interpolate(e.list(n.index));
                    throw yt(a);
                }
            case 6:
                {
                    const n = t, r = xs(n), o = Ms(n);
                    return e.linked(ba(e, o), r ? ba(e, r) : void 0, e.type);
                }
            case 7:
                return Dt(t, a);
            case 8:
                return Dt(t, a);
            default:
                throw new Error(`unhandled node on format message part: ${a}`);
        }
    }
    const Us = (e)=>e;
    let xt = Y();
    function Bs(e, t = {}) {
        let a = !1;
        const n = t.onError || is;
        return t.onError = (r)=>{
            a = !0, n(r);
        }, {
            ...Cs(e, t),
            detectError: a
        };
    }
    function Ws(e, t) {
        if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && L(e)) {
            z(t.warnHtmlMessage) && t.warnHtmlMessage;
            const n = (t.onCacheKey || Us)(e), r = xt[n];
            if (r) return r;
            const { ast: o, detectError: s } = Bs(e, {
                ...t,
                location: !1,
                jit: !0
            }), i = ca(o);
            return s ? i : xt[n] = i;
        } else {
            if (!tt(e)) return (()=>e);
            const a = e.cacheKey;
            if (a) {
                const n = xt[a];
                return n || (xt[a] = ca(e));
            } else return ca(e);
        }
    }
    let bt = null;
    function $s(e) {
        bt = e;
    }
    function Hs(e, t, a) {
        bt && bt.emit("i18n:init", {
            timestamp: Date.now(),
            i18n: e,
            version: t,
            meta: a
        });
    }
    const Vs = qs("function:translate");
    function qs(e) {
        return (t)=>bt && bt.emit(e, t);
    }
    const We = {
        INVALID_ARGUMENT: ss,
        INVALID_DATE_ARGUMENT: 18,
        INVALID_ISO_DATE_ARGUMENT: 19,
        NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
        NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
        NOT_SUPPORT_LOCALE_TYPE: 23
    }, Gs = 24;
    function $e(e) {
        return zt(e, null, void 0);
    }
    function Wa(e, t) {
        return t.locale != null ? ln(t.locale) : ln(e.locale);
    }
    let la;
    function ln(e) {
        if (L(e)) return e;
        if (Q(e)) {
            if (e.resolvedOnce && la != null) return la;
            if (e.constructor.name === "Function") {
                const t = e();
                if (Lo(t)) throw $e(We.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
                return la = t;
            } else throw $e(We.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
        } else throw $e(We.NOT_SUPPORT_LOCALE_TYPE);
    }
    function Ks(e, t, a) {
        return [
            ...new Set([
                a,
                ...Z(t) ? t : U(t) ? Object.keys(t).filter((n)=>n !== "default") : L(t) ? [
                    t
                ] : [
                    a
                ]
            ])
        ];
    }
    function Ys(e, t, a) {
        const n = L(a) ? a : vt, r = e;
        let o;
        U(t) ? (r.__localeChainObjectCache || (r.__localeChainObjectCache = new WeakMap), o = r.__localeChainObjectCache.get(t), o || (o = new Map, r.__localeChainObjectCache.set(t, o))) : (r.__localeChainCache || (r.__localeChainCache = new Map), o = r.__localeChainCache.get(t), o || (o = new Map, r.__localeChainCache.set(t, o)));
        const s = o.get(n);
        if (s) return s;
        const i = [];
        let c = [
            a
        ];
        for(; Z(c);)c = un(i, c, t);
        const u = Z(t) || !j(t) ? t : t.default ? t.default : null;
        return c = L(u) ? [
            u
        ] : u, Z(c) && un(i, c, !1), o.set(n, i), i;
    }
    function un(e, t, a) {
        let n = !0;
        for(let r = 0; r < t.length && z(n); r++){
            const o = t[r];
            L(o) && (n = zs(e, t[r], a));
        }
        return n;
    }
    function zs(e, t, a) {
        let n;
        const r = t.split("-");
        do {
            const o = r.join("-");
            n = js(e, o, a), r.splice(-1, 1);
        }while (r.length && n === !0);
        return n;
    }
    function js(e, t, a) {
        let n = !1;
        if (!e.includes(t) && (n = !0, t)) {
            n = t[t.length - 1] !== "!";
            const r = t.replace(/!/g, "");
            e.push(r), (Z(a) || j(a)) && a[r] && (n = a[r]);
        }
        return n;
    }
    const je = [];
    je[0] = {
        w: [
            0
        ],
        i: [
            3,
            0
        ],
        "[": [
            4
        ],
        o: [
            7
        ]
    };
    je[1] = {
        w: [
            1
        ],
        ".": [
            2
        ],
        "[": [
            4
        ],
        o: [
            7
        ]
    };
    je[2] = {
        w: [
            2
        ],
        i: [
            3,
            0
        ],
        0: [
            3,
            0
        ]
    };
    je[3] = {
        i: [
            3,
            0
        ],
        0: [
            3,
            0
        ],
        w: [
            1,
            1
        ],
        ".": [
            2,
            1
        ],
        "[": [
            4,
            1
        ],
        o: [
            7,
            1
        ]
    };
    je[4] = {
        "'": [
            5,
            0
        ],
        '"': [
            6,
            0
        ],
        "[": [
            4,
            2
        ],
        "]": [
            1,
            3
        ],
        o: 8,
        l: [
            4,
            0
        ]
    };
    je[5] = {
        "'": [
            4,
            0
        ],
        o: 8,
        l: [
            5,
            0
        ]
    };
    je[6] = {
        '"': [
            4,
            0
        ],
        o: 8,
        l: [
            6,
            0
        ]
    };
    const Qs = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
    function Xs(e) {
        return Qs.test(e);
    }
    function Js(e) {
        const t = e.charCodeAt(0), a = e.charCodeAt(e.length - 1);
        return t === a && (t === 34 || t === 39) ? e.slice(1, -1) : e;
    }
    function Zs(e) {
        if (e == null) return "o";
        switch(e.charCodeAt(0)){
            case 91:
            case 93:
            case 46:
            case 34:
            case 39:
                return e;
            case 95:
            case 36:
            case 45:
                return "i";
            case 9:
            case 10:
            case 13:
            case 160:
            case 65279:
            case 8232:
            case 8233:
                return "w";
        }
        return "i";
    }
    function ei(e) {
        const t = e.trim();
        return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : Xs(t) ? Js(t) : "*" + t;
    }
    function ti(e) {
        const t = [];
        let a = -1, n = 0, r = 0, o, s, i, c, u, y, g;
        const d = [];
        d[0] = ()=>{
            s === void 0 ? s = i : s += i;
        }, d[1] = ()=>{
            s !== void 0 && (t.push(s), s = void 0);
        }, d[2] = ()=>{
            d[0](), r++;
        }, d[3] = ()=>{
            if (r > 0) r--, n = 4, d[0]();
            else {
                if (r = 0, s === void 0 || (s = ei(s), s === !1)) return !1;
                d[1]();
            }
        };
        function m() {
            const p = e[a + 1];
            if (n === 5 && p === "'" || n === 6 && p === '"') return a++, i = "\\" + p, d[0](), !0;
        }
        for(; n !== null;)if (a++, o = e[a], !(o === "\\" && m())) {
            if (c = Zs(o), g = je[n], u = g[c] || g.l || 8, u === 8 || (n = u[0], u[1] !== void 0 && (y = d[u[1]], y && (i = o, y() === !1)))) return;
            if (n === 7) return t;
        }
    }
    const dn = new Map;
    function ai(e, t) {
        return U(e) ? _e(e, t) : null;
    }
    function ni(e, t) {
        if (!U(e)) return null;
        let a = dn.get(t);
        if (a || (a = ti(t), a && dn.set(t, a)), !a) return null;
        const n = a.length;
        let r = e, o = 0;
        for(; o < n;){
            const s = a[o];
            if (lr.includes(s) && tt(r) || !U(r)) return null;
            const i = _e(r, s);
            if (i === void 0 || Q(r)) return null;
            r = i, o++;
        }
        return r;
    }
    const ri = "11.4.24", jt = -1, vt = "en-US", Vt = "", _n = (e)=>`${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
    function oi() {
        return {
            upper: (e, t)=>t === "text" && L(e) ? e.toUpperCase() : t === "vnode" && U(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
            lower: (e, t)=>t === "text" && L(e) ? e.toLowerCase() : t === "vnode" && U(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
            capitalize: (e, t)=>t === "text" && L(e) ? _n(e) : t === "vnode" && U(e) && "__v_isVNode" in e ? _n(e.children) : e
        };
    }
    let ur;
    function si(e) {
        ur = e;
    }
    let dr;
    function ii(e) {
        dr = e;
    }
    let _r;
    function ci(e) {
        _r = e;
    }
    let pr = null;
    const li = (e)=>{
        pr = e;
    }, ui = ()=>pr;
    let fr = null;
    const pn = (e)=>{
        fr = e;
    }, di = ()=>fr;
    let fn = 0;
    function _i(e = {}) {
        const t = Q(e.onWarn) ? e.onWarn : Oo, a = L(e.version) ? e.version : ri, n = L(e.locale) || Q(e.locale) ? e.locale : vt, r = Q(n) ? vt : n, o = Z(e.fallbackLocale) || j(e.fallbackLocale) || L(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : r, s = j(e.messages) ? e.messages : ua(r), i = j(e.datetimeFormats) ? e.datetimeFormats : ua(r), c = j(e.numberFormats) ? e.numberFormats : ua(r), u = oe(Y(), e.modifiers, oi()), y = e.pluralRules || Y(), g = Q(e.missing) ? e.missing : null, d = z(e.missingWarn) || et(e.missingWarn) ? e.missingWarn : !0, m = z(e.fallbackWarn) || et(e.fallbackWarn) ? e.fallbackWarn : !0, p = !!e.fallbackFormat, v = !!e.unresolving, k = Q(e.postTranslation) ? e.postTranslation : null, f = j(e.processor) ? e.processor : null, b = z(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, S = !!e.escapeParameter, h = Q(e.messageCompiler) ? e.messageCompiler : ur, P = Q(e.messageResolver) ? e.messageResolver : dr || ai, I = Q(e.localeFallbacker) ? e.localeFallbacker : _r || Ks, A = U(e.fallbackContext) ? e.fallbackContext : void 0, M = e, $ = U(M.__datetimeFormatters) ? M.__datetimeFormatters : new Map, X = U(M.__numberFormatters) ? M.__numberFormatters : new Map, ae = U(M.__meta) ? M.__meta : {};
        fn++;
        const J = {
            version: a,
            cid: fn,
            locale: n,
            fallbackLocale: o,
            messages: s,
            modifiers: u,
            pluralRules: y,
            missing: g,
            missingWarn: d,
            fallbackWarn: m,
            fallbackFormat: p,
            unresolving: v,
            postTranslation: k,
            processor: f,
            warnHtmlMessage: b,
            escapeParameter: S,
            messageCompiler: h,
            messageResolver: P,
            localeFallbacker: I,
            fallbackContext: A,
            onWarn: t,
            __meta: ae
        };
        return J.datetimeFormats = i, J.numberFormats = c, J.__datetimeFormatters = $, J.__numberFormatters = X, __INTLIFY_PROD_DEVTOOLS__ && Hs(J, a, ae), J;
    }
    const ua = (e)=>({
            [e]: Y()
        });
    function mr(e, t, a, n, r) {
        const { missing: o, onWarn: s } = e;
        if (o !== null) {
            const i = o(e, a, t, r);
            return L(i) ? i : t;
        } else return t;
    }
    function mn(e, t) {
        const a = e;
        U(t) ? a.__localeChainObjectCache?.delete(t) : a.__localeChainCache?.delete(t);
    }
    function Mt(e, t, a) {
        mn(e, a), e.fallbackContext && mn(e.fallbackContext, a), e.localeFallbacker(e, a, t);
    }
    function pi(e, t) {
        return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
    }
    function fi(e, t) {
        const a = t.indexOf(e);
        if (a === -1) return !1;
        for(let n = a + 1; n < t.length; n++)if (pi(e, t[n])) return !0;
        return !1;
    }
    function gr(e, t, a, n, r, o, s) {
        const { fallbackLocale: i, localeFallbacker: c, onWarn: u } = e, y = c(e, i, a);
        for(let g = 0; g < y.length; g++){
            const d = y[g], m = _e(_e(n, d) || {}, t);
            if (j(m) && L(d)) return d;
            mr(e, t, d, r, s);
        }
        return null;
    }
    function hr(e, t, a) {
        let n = `${e}__${t}`;
        return j(a) && !Da(a) && (n = `${n}__${JSON.stringify(a)}`), n;
    }
    function yr(e, t, a) {
        for(const n in a){
            const r = `${t}__${n}`;
            for (const o of e.keys())(o === r || o.startsWith(`${r}__`)) && e.delete(o);
        }
    }
    function br(e, t, a, n) {
        const [, r, o, s] = e;
        let i = a;
        return L(r) ? t.key = r : j(r) && Object.keys(r).forEach((c)=>{
            n.includes(c) ? i[c] = r[c] : t[c] = r[c];
        }), L(o) ? t.locale = o : j(o) && (i = o), j(s) && (i = s), i;
    }
    function gn(e, ...t) {
        const { datetimeFormats: a, unresolving: n, onWarn: r } = e, { __datetimeFormatters: o } = e;
        if (!L(t[0]) && !Gn(t[0]) && !le(t[0])) return Vt;
        const [s, i, c, u] = va(...t), y = z(c.missingWarn) ? c.missingWarn : e.missingWarn, g = z(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, d = !!c.part, m = Wa(e, c);
        if (!L(s) || s === "") {
            const b = new Intl.DateTimeFormat(m.replace(/!/g, ""), u);
            return d ? b.formatToParts(i) : b.format(i);
        }
        const p = gr(e, s, m, a, y, g, "datetime format");
        if (!L(p)) return n ? jt : s;
        const v = a[p][s], k = hr(p, s, u);
        let f = o.get(k);
        return f || (f = new Intl.DateTimeFormat(p, oe({}, v, u)), o.set(k, f)), d ? f.formatToParts(i) : f.format(i);
    }
    const vr = [
        "localeMatcher",
        "weekday",
        "era",
        "year",
        "month",
        "day",
        "hour",
        "minute",
        "second",
        "timeZoneName",
        "formatMatcher",
        "hour12",
        "timeZone",
        "dateStyle",
        "timeStyle",
        "calendar",
        "dayPeriod",
        "numberingSystem",
        "hourCycle",
        "fractionalSecondDigits"
    ];
    function va(...e) {
        const [t] = e, a = Y(), n = Y();
        let r;
        if (L(t)) {
            const s = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
            if (!s) throw $e(We.INVALID_ISO_DATE_ARGUMENT);
            const i = s[3] ? s[3].trim().startsWith("T") ? `${s[1].trim()}${s[3].trim()}` : `${s[1].trim()}T${s[3].trim()}` : s[1].trim();
            r = new Date(i);
            try {
                r.toISOString();
            } catch  {
                throw $e(We.INVALID_ISO_DATE_ARGUMENT);
            }
        } else if (Gn(t)) {
            if (isNaN(t.getTime())) throw $e(We.INVALID_DATE_ARGUMENT);
            r = t;
        } else if (le(t)) r = t;
        else throw $e(We.INVALID_ARGUMENT);
        const o = br(e, a, n, vr);
        return [
            a.key || "",
            r,
            a,
            o
        ];
    }
    function hn(e, t, a) {
        yr(e.__datetimeFormatters, t, a);
    }
    function yn(e, ...t) {
        const { numberFormats: a, unresolving: n, onWarn: r } = e, { __numberFormatters: o } = e;
        if (!le(t[0])) return Vt;
        const [s, i, c, u] = wa(...t), y = z(c.missingWarn) ? c.missingWarn : e.missingWarn, g = z(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, d = !!c.part, m = Wa(e, c);
        if (!L(s) || s === "") {
            const b = new Intl.NumberFormat(m.replace(/!/g, ""), u);
            return d ? b.formatToParts(i) : b.format(i);
        }
        const p = gr(e, s, m, a, y, g, "number format");
        if (!L(p)) return n ? jt : s;
        const v = a[p][s], k = hr(p, s, u);
        let f = o.get(k);
        return f || (f = new Intl.NumberFormat(p, oe({}, v, u)), o.set(k, f)), d ? f.formatToParts(i) : f.format(i);
    }
    const wr = [
        "localeMatcher",
        "style",
        "currency",
        "currencyDisplay",
        "currencySign",
        "useGrouping",
        "minimumIntegerDigits",
        "minimumFractionDigits",
        "maximumFractionDigits",
        "minimumSignificantDigits",
        "maximumSignificantDigits",
        "compactDisplay",
        "notation",
        "signDisplay",
        "unit",
        "unitDisplay",
        "roundingMode",
        "roundingPriority",
        "roundingIncrement",
        "trailingZeroDisplay"
    ];
    function wa(...e) {
        const [t] = e, a = Y(), n = Y();
        if (!le(t)) throw $e(We.INVALID_ARGUMENT);
        const r = t, o = br(e, a, n, wr);
        return [
            a.key || "",
            r,
            a,
            o
        ];
    }
    function bn(e, t, a) {
        yr(e.__numberFormatters, t, a);
    }
    const mi = (e)=>e, gi = (e)=>"", hi = "text", yi = (e)=>e.length === 0 ? "" : Ma(e), bi = zn;
    function da(e, t) {
        return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
    }
    function vi(e) {
        const t = le(e.pluralIndex) ? e.pluralIndex : -1;
        return le(e.named?.count) ? e.named.count : le(e.named?.n) ? e.named.n : t;
    }
    function wi(e = {}) {
        const t = e.locale, a = vi(e), n = L(t) && e.pluralRules && Q(_e(e.pluralRules, t)) ? e.pluralRules[t] : da, r = n === da ? void 0 : da, o = (b)=>b[n(a, b.length, r)], s = e.list || [], i = (b)=>s[b], c = e.named || Y(), u = le(e.pluralIndex), y = (b)=>{
            const S = Kn(b) ? _e(c, b) : c[b];
            return u && !S && (b === "count" || b === "n") ? e.pluralIndex : S;
        };
        function g(b, S) {
            const h = Q(e.messages) ? e.messages(b, !!S) : U(e.messages) ? e.messages[b] : !1;
            return h || (e.parent ? e.parent.message(b) : gi);
        }
        const d = (b)=>e.modifiers ? _e(e.modifiers, b) : mi, m = Q(e.processor?.normalize) ? e.processor.normalize : yi, p = Q(e.processor?.interpolate) ? e.processor.interpolate : bi, v = L(e.processor?.type) ? e.processor.type : hi, f = {
            list: i,
            named: y,
            plural: o,
            linked: (b, ...S)=>{
                const [h, P] = S;
                let I = "text", A = "";
                S.length === 1 ? U(h) ? (A = h.modifier || A, I = h.type || I) : L(h) && (A = h || A) : S.length === 2 && (L(h) && (A = h || A), L(P) && (I = P || I));
                const M = g(b, !0)(f), $ = M === "" || M === void 0 ? b : M, X = I === "vnode" && Z($) && A ? $[0] : $;
                if (!A) return X;
                const ae = d(A);
                return Q(ae) ? ae(X, I) : X;
            },
            message: g,
            type: v,
            interpolate: p,
            normalize: m,
            values: oe(Y(), s, c, u ? {
                count: y("count"),
                n: y("n")
            } : {})
        };
        return f;
    }
    const vn = ()=>"", He = (e)=>Q(e), qt = (e)=>L(e) || tt(e) || He(e);
    function wn(e, ...t) {
        const { fallbackFormat: a, postTranslation: n, unresolving: r, messageCompiler: o, fallbackLocale: s, messages: i } = e, [c, u] = ka(...t), y = z(u.missingWarn) ? u.missingWarn : e.missingWarn, g = z(u.fallbackWarn) ? u.fallbackWarn : e.fallbackWarn, d = z(u.escapeParameter) ? u.escapeParameter : e.escapeParameter, m = !!u.resolvedMessage, p = L(u.default) || z(u.default) ? z(u.default) ? o ? c : ()=>c : u.default : a ? o ? c : ()=>c : null, v = a || p != null && (L(p) || Q(p)), k = Wa(e, u);
        d && ki(u);
        let [f, b, S] = m ? [
            c,
            k,
            _e(i, k) || Y()
        ] : kr(e, c, k, s, g, y), h = f, P = c;
        if (!m && !qt(h) && v && (h = p, P = h), !m && (!qt(h) || !L(b))) return r ? jt : c;
        let I = !1;
        const A = ()=>{
            I = !0;
        }, M = He(h) ? h : Er(e, c, b, h, P, A);
        if (I) return h;
        const $ = Pi(e, b, S, u, d), X = wi($), ae = Ti(e, M, X);
        let J = n ? n(ae, c) : ae;
        if (d && L(J) && (J = rs(J)), __INTLIFY_PROD_DEVTOOLS__) {
            const Oe = {
                timestamp: Date.now(),
                key: L(c) ? c : He(h) ? h.key : "",
                locale: b || (He(h) ? h.locale : ""),
                format: L(h) ? h : He(h) ? h.source : "",
                message: J
            };
            Oe.meta = oe({}, e.__meta, ui() || {}), Vs(Oe);
        }
        return J;
    }
    function ki(e) {
        if (Z(e.list) && (e.list = e.list.map((t)=>L(t) ? ga(t) : t)), U(e.named)) {
            const t = e.named, a = Y();
            for (const n of Object.keys(t)){
                const r = t[n];
                a[n] = L(r) ? ga(r) : r;
            }
            e.named = a;
        }
    }
    function Ei(e) {
        return L(e) ? e : ga(zn(e));
    }
    function Ai(e, t) {
        return !t || Q(e?.interpolate) ? e : oe({}, e, {
            interpolate: Ei
        });
    }
    function kr(e, t, a, n, r, o) {
        const { messages: s, onWarn: i, messageResolver: c, localeFallbacker: u } = e, y = u(e, n, a);
        let g = Y(), d, m = null;
        const p = "translate";
        for(let v = 0; v < y.length && (d = y[v], g = _e(s, d) || Y(), (m = c(g, t)) === null && (m = _e(g, t)), !qt(m)); v++)if (!fi(d, y)) {
            const k = mr(e, t, d, o, p);
            k !== t && (m = k);
        }
        return [
            m,
            d,
            g
        ];
    }
    function Er(e, t, a, n, r, o) {
        const { messageCompiler: s, warnHtmlMessage: i } = e;
        if (He(n)) {
            const u = n;
            return u.locale = u.locale || a, u.key = u.key || t, u;
        }
        if (s == null) {
            const u = (()=>n);
            return u.locale = a, u.key = t, u;
        }
        const c = s(n, Si(e, a, r, n, i, o));
        return c.locale = a, c.key = t, c.source = n, c;
    }
    function Ti(e, t, a) {
        return t(a);
    }
    function ka(...e) {
        const [t, a, n] = e, r = Y();
        if (!L(t) && !le(t) && !He(t) && !tt(t)) throw $e(We.INVALID_ARGUMENT);
        const o = le(t) ? String(t) : (He(t), t);
        return le(a) ? r.plural = a : L(a) ? r.default = a : j(a) && !Da(a) ? r.named = a : Z(a) && (r.list = a), le(n) ? r.plural = n : L(n) ? r.default = n : j(n) && oe(r, n), [
            o,
            r
        ];
    }
    function Si(e, t, a, n, r, o) {
        return {
            locale: t,
            key: a,
            warnHtmlMessage: r,
            onError: (s)=>{
                throw o && o(s), s;
            },
            onCacheKey: (s)=>So(t, a, s)
        };
    }
    function Pi(e, t, a, n, r) {
        const { modifiers: o, pluralRules: s, messageResolver: i, fallbackLocale: c, fallbackWarn: u, missingWarn: y, fallbackContext: g } = e, m = {
            locale: t,
            modifiers: o,
            pluralRules: s,
            messages: (v, k)=>{
                let f = i(a, v);
                if (f == null && (g || k)) {
                    const [b, , S] = kr(g || e, v, t, c, u, y);
                    f = b ?? i(S, v);
                }
                if (L(f) || tt(f)) {
                    let b = !1;
                    const h = Er(e, v, t, f, v, ()=>{
                        b = !0;
                    });
                    return b ? vn : h;
                } else return He(f) ? f : vn;
            }
        }, p = Ai(e.processor, r);
        return p && (m.processor = p), n.list && (m.list = n.list), n.named && (m.named = n.named), le(n.plural) && (m.pluralIndex = n.plural), m;
    }
    Ls();
    const Ii = "11.4.24";
    function Ci() {
        typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (Ke().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (Ke().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (Ke().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (Ke().__INTLIFY_PROD_DEVTOOLS__ = !1);
    }
    const be = {
        UNEXPECTED_RETURN_TYPE: Gs,
        INVALID_ARGUMENT: 25,
        MUST_BE_CALL_SETUP_TOP: 26,
        NOT_INSTALLED: 27,
        REQUIRED_VALUE: 28,
        INVALID_VALUE: 29,
        NOT_INSTALLED_WITH_PROVIDE: 31,
        UNEXPECTED_ERROR: 32,
        NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34
    };
    function Ee(e, ...t) {
        return zt(e, null, void 0);
    }
    const Ea = Ye("__translateVNode"), Aa = Ye("__datetimeParts"), Ta = Ye("__numberParts"), Ar = Ye("__setPluralRules"), Tr = Ye("__injectWithOption"), lt = Ye("__dispose");
    let Sr = null;
    {
        const e = Ke().__VUE_INSTANCE_SETTERS__;
        Z(e) && e.push((t)=>{
            Sr = t;
        });
    }
    function qe(e) {
        return !!Kn(e);
    }
    function wt(e) {
        if (!U(e) || tt(e)) return e;
        for(const t in e)if (Le(e, t)) if (!t.includes(".")) U(e[t]) && wt(e[t]);
        else {
            const a = t.split("."), n = a.length - 1;
            let r = e, o = !1;
            for(let i = 0; i < n; i++){
                if (a[i] === "__proto__") throw new Error(`unsafe key: ${a[i]}`);
                if (a[i] in r || (r[a[i]] = Y()), !U(r[a[i]])) {
                    o = !0;
                    break;
                }
                if (tt(r[a[i]]) && (lr.includes(a[i + 1]) || a[i + 1] === "cacheKey")) {
                    o = !0;
                    break;
                }
                r = r[a[i]];
            }
            o || (r[a[n]] = e[t], delete e[t]);
            const s = r[a[n]];
            U(s) && wt(s);
        }
        return e;
    }
    function $a(e, t) {
        const { messages: a, __i18n: n, messageResolver: r, flatJson: o } = t, s = j(a) ? a : Z(n) ? Y() : {
            [e]: Y()
        };
        if (Z(n) && n.forEach((i)=>{
            if ("locale" in i && "resource" in i) {
                const { locale: c, resource: u } = i;
                if (c) {
                    if (qe(c)) return;
                    s[c] = _e(s, c) || Y(), Bt(u, s[c]);
                } else Bt(u, s);
            } else L(i) && Bt(JSON.parse(i), s);
        }), r == null && o) for(const i in s)Le(s, i) && wt(s[i]);
        return s;
    }
    function Pr(e) {
        return e.type;
    }
    function Ir(e, t, a) {
        let n = U(t.messages) ? t.messages : Y();
        "__i18nGlobal" in a && (n = $a(e.locale.value, {
            messages: n,
            __i18n: a.__i18nGlobal
        }));
        const r = Object.keys(n);
        r.length && r.forEach((o)=>{
            e.mergeLocaleMessage(o, n[o]);
        });
        {
            if (U(t.datetimeFormats)) {
                const o = Object.keys(t.datetimeFormats);
                o.length && o.forEach((s)=>{
                    e.mergeDateTimeFormat(s, t.datetimeFormats[s]);
                });
            }
            if (U(t.numberFormats)) {
                const o = Object.keys(t.numberFormats);
                o.length && o.forEach((s)=>{
                    e.mergeNumberFormat(s, t.numberFormats[s]);
                });
            }
        }
    }
    function kn(e) {
        return V(zr, null, e, 0);
    }
    function kt() {
        return Sr ?? Gr();
    }
    function Cr(e) {
        return e.scope;
    }
    function Lr(e, t) {
        const a = Cr(e);
        a.active ? a.run(()=>Un(t)) : t();
    }
    const En = "__INTLIFY_META__", An = ()=>[], Li = ()=>!1;
    let Tn = 0;
    function Sn(e) {
        return ((t, a, n, r)=>e(a, n, kt() || void 0, r));
    }
    const Oi = ()=>{
        const e = kt();
        let t = null;
        return e && (t = Pr(e)[En]) ? {
            [En]: t
        } : null;
    };
    function Gt(e = {}) {
        const { __root: t, __injectWithOption: a } = e, n = t === void 0, r = e.flatJson, o = Ht ? O : qr;
        let s = z(e.inheritLocale) ? e.inheritLocale : !0;
        const i = o(t && s ? t.locale.value : L(e.locale) ? e.locale : vt), c = o(t && s ? t.fallbackLocale.value : L(e.fallbackLocale) || Z(e.fallbackLocale) || j(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : i.value), u = o($a(i.value, e)), y = o(j(e.datetimeFormats) ? e.datetimeFormats : {
            [i.value]: {}
        }), g = o(j(e.numberFormats) ? e.numberFormats : {
            [i.value]: {}
        });
        let d = t ? t.missingWarn : z(e.missingWarn) || et(e.missingWarn) ? e.missingWarn : !0, m = t ? t.fallbackWarn : z(e.fallbackWarn) || et(e.fallbackWarn) ? e.fallbackWarn : !0, p = t ? t.fallbackRoot : z(e.fallbackRoot) ? e.fallbackRoot : !0, v = !!e.fallbackFormat, k = Q(e.missing) ? e.missing : null, f = Q(e.missing) ? Sn(e.missing) : null, b = Q(e.postTranslation) ? e.postTranslation : null, S = t ? t.warnHtmlMessage : z(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, h = !!e.escapeParameter;
        const P = t ? t.modifiers : j(e.modifiers) ? e.modifiers : {};
        let I = e.pluralRules || t && t.pluralRules, A;
        A = (()=>{
            n && pn(null);
            const w = {
                version: Ii,
                locale: i.value,
                fallbackLocale: c.value,
                messages: u.value,
                modifiers: P,
                pluralRules: I,
                missing: f === null ? void 0 : f,
                missingWarn: d,
                fallbackWarn: m,
                fallbackFormat: v,
                unresolving: !0,
                postTranslation: b === null ? void 0 : b,
                warnHtmlMessage: S,
                escapeParameter: h,
                messageResolver: e.messageResolver,
                messageCompiler: e.messageCompiler,
                __meta: {
                    framework: "vue"
                }
            };
            w.datetimeFormats = y.value, w.numberFormats = g.value;
            const T = _i(w);
            return n && pn(T), T;
        })(), Mt(A, i.value, c.value);
        function $() {
            return [
                i.value,
                c.value,
                u.value,
                y.value,
                g.value
            ];
        }
        const X = we({
            get: ()=>i.value,
            set: (w)=>{
                A.locale = w, i.value = w;
            }
        });
        function ae(w) {
            n || (A.fallbackContext = di());
            try {
                return w();
            } finally{
                n || (A.fallbackContext = void 0);
            }
        }
        function J(w) {
            ae(()=>Mt(A, i.value, w));
        }
        const Oe = we({
            get: ()=>c.value,
            set: (w)=>{
                c.value = w, A.fallbackLocale = c.value, J(c.value);
            }
        }), D = we(()=>u.value), x = we(()=>y.value), N = we(()=>g.value);
        function H() {
            return Q(b) ? b : null;
        }
        function G(w) {
            b = w, A.postTranslation = w;
        }
        function ve() {
            return k;
        }
        function Se(w) {
            w !== null && (f = Sn(w)), k = w, A.missing = f;
        }
        const Pe = (w, T, ie, ue, Ve, Wr)=>{
            $();
            let st;
            try {
                __INTLIFY_PROD_DEVTOOLS__, st = ae(()=>w(A));
            } finally{
                __INTLIFY_PROD_DEVTOOLS__;
            }
            if (ie !== "translate exists" && le(st) && st === jt || ie === "translate exists" && !st) {
                const [$r, ru] = T();
                return t && p ? ue(t) : Ve($r);
            } else {
                if (Wr(st)) return st;
                throw Ee(be.UNEXPECTED_RETURN_TYPE);
            }
        };
        function Ct(...w) {
            return Pe((T)=>Reflect.apply(wn, null, [
                    T,
                    ...w
                ]), ()=>ka(...w), "translate", (T)=>Reflect.apply(T.t, T, [
                    ...w
                ]), (T)=>T, (T)=>L(T));
        }
        function Jt(...w) {
            const [T, ie, ue] = w;
            if (ue && !U(ue)) throw Ee(be.INVALID_ARGUMENT);
            return Ct(T, ie, oe({
                resolvedMessage: !0
            }, ue || {}));
        }
        function Zt(...w) {
            return Pe((T)=>Reflect.apply(gn, null, [
                    T,
                    ...w
                ]), ()=>va(...w), "datetime format", (T)=>Reflect.apply(T.d, T, [
                    ...w
                ]), ()=>Vt, (T)=>L(T) || Z(T));
        }
        function ea(...w) {
            return Pe((T)=>Reflect.apply(yn, null, [
                    T,
                    ...w
                ]), ()=>wa(...w), "number format", (T)=>Reflect.apply(T.n, T, [
                    ...w
                ]), ()=>Vt, (T)=>L(T) || Z(T));
        }
        function ta(w) {
            return w.map((T)=>L(T) || le(T) || z(T) ? kn(String(T)) : T);
        }
        const Lt = {
            normalize: ta,
            interpolate: (w)=>w,
            type: "vnode"
        };
        function aa(...w) {
            return Pe((T)=>{
                let ie;
                const ue = T;
                try {
                    ue.processor = Lt, ie = Reflect.apply(wn, null, [
                        ue,
                        ...w
                    ]);
                } finally{
                    ue.processor = null;
                }
                return ie;
            }, ()=>ka(...w), "translate", (T)=>T[Ea](...w), (T)=>[
                    kn(T)
                ], (T)=>Z(T));
        }
        function Ot(...w) {
            return Pe((T)=>Reflect.apply(yn, null, [
                    T,
                    ...w
                ]), ()=>wa(...w), "number format", (T)=>T[Ta](...w), An, (T)=>L(T) || Z(T));
        }
        function na(...w) {
            return Pe((T)=>Reflect.apply(gn, null, [
                    T,
                    ...w
                ]), ()=>va(...w), "datetime format", (T)=>T[Aa](...w), An, (T)=>L(T) || Z(T));
        }
        function ra(w) {
            I = w, A.pluralRules = I;
        }
        function Nt(w, T) {
            const ie = ot(w), ue = A.messageResolver(ie, T);
            return ue === null ? _e(ie, T) : ue;
        }
        function ft(w, T) {
            return Pe(()=>{
                if (!w) return !1;
                const ie = L(T) ? T : i.value, ue = L(T) ? [
                    ie
                ] : A.localeFallbacker(A, c.value, ie);
                for(let Ve = 0; Ve < ue.length; Ve++)if (qt(Nt(ue[Ve], w))) return !0;
                return !1;
            }, ()=>[
                    w
                ], "translate exists", (ie)=>Reflect.apply(ie.te, ie, [
                    w,
                    T
                ]), Li, (ie)=>z(ie));
        }
        function mt(w) {
            let T = null;
            const ie = A.localeFallbacker(A, c.value, i.value);
            for(let ue = 0; ue < ie.length; ue++){
                const Ve = Nt(ie[ue], w);
                if (Ve != null) {
                    T = Ve;
                    break;
                }
            }
            return T;
        }
        function rt(w) {
            const T = mt(w);
            return T ?? (t ? t.tm(w) || {} : {});
        }
        function ot(w) {
            return _e(u.value, w) || {};
        }
        function oa(w, T) {
            qe(w) || (r && wt(T), u.value[w] = T, A.messages = u.value);
        }
        function l(w, T) {
            qe(w) || (u.value[w] = _e(u.value, w) || {}, r && wt(T), Bt(T, u.value[w]), A.messages = u.value);
        }
        function _(w) {
            return _e(y.value, w) || {};
        }
        function E(w, T) {
            qe(w) || (y.value[w] = T, A.datetimeFormats = y.value, hn(A, w, T));
        }
        function R(w, T) {
            qe(w) || (y.value[w] = oe(_e(y.value, w) || {}, T), A.datetimeFormats = y.value, hn(A, w, T));
        }
        function ee(w) {
            return _e(g.value, w) || {};
        }
        function se(w, T) {
            qe(w) || (g.value[w] = T, A.numberFormats = g.value, bn(A, w, T));
        }
        function Ae(w, T) {
            qe(w) || (g.value[w] = oe(_e(g.value, w) || {}, T), A.numberFormats = g.value, bn(A, w, T));
        }
        Tn++, Ie(c, ()=>J(c.value), {
            deep: !0,
            flush: "sync"
        }), t && Ht && (Ie(t.locale, (w)=>{
            s && (i.value = w, A.locale = w, Mt(A, i.value, c.value));
        }), Ie(t.fallbackLocale, (w)=>{
            s && (c.value = w, A.fallbackLocale = c.value, Mt(A, i.value, c.value));
        }));
        const pe = {
            id: Tn,
            locale: X,
            fallbackLocale: Oe,
            get inheritLocale () {
                return s;
            },
            set inheritLocale (w){
                s = w, w && t && (X.value = t.locale.value, Oe.value = t.fallbackLocale.value);
            },
            get availableLocales () {
                return Object.keys(u.value).sort();
            },
            messages: D,
            get modifiers () {
                return P;
            },
            get pluralRules () {
                return I || {};
            },
            get isGlobal () {
                return n;
            },
            get missingWarn () {
                return d;
            },
            set missingWarn (w){
                d = w, A.missingWarn = d;
            },
            get fallbackWarn () {
                return m;
            },
            set fallbackWarn (w){
                m = w, A.fallbackWarn = m;
            },
            get fallbackRoot () {
                return p;
            },
            set fallbackRoot (w){
                p = w;
            },
            get fallbackFormat () {
                return v;
            },
            set fallbackFormat (w){
                v = w, A.fallbackFormat = v;
            },
            get warnHtmlMessage () {
                return S;
            },
            set warnHtmlMessage (w){
                S = w, A.warnHtmlMessage = w;
            },
            get escapeParameter () {
                return h;
            },
            set escapeParameter (w){
                h = w, A.escapeParameter = w;
            },
            t: Ct,
            getLocaleMessage: ot,
            setLocaleMessage: oa,
            mergeLocaleMessage: l,
            getPostTranslationHandler: H,
            setPostTranslationHandler: G,
            getMissingHandler: ve,
            setMissingHandler: Se,
            [Ar]: ra
        };
        return pe.datetimeFormats = x, pe.numberFormats = N, pe.rt = Jt, pe.te = ft, pe.tm = rt, pe.d = Zt, pe.n = ea, pe.getDateTimeFormat = _, pe.setDateTimeFormat = E, pe.mergeDateTimeFormat = R, pe.getNumberFormat = ee, pe.setNumberFormat = se, pe.mergeNumberFormat = Ae, pe[Tr] = a, pe[Ea] = aa, pe[Aa] = na, pe[Ta] = Ot, pe;
    }
    const _a = new WeakMap;
    function ut(e) {
        if (!et(e)) return !e;
        let t = _a.get(e);
        return t || (t = new RegExp(`^(?![\\s\\S]*(?:${e.source}))`, e.flags.replace(/[gy]/g, "")), _a.set(e, t), _a.set(t, e)), t;
    }
    function Ni(e) {
        const t = L(e.locale) ? e.locale : vt, a = L(e.fallbackLocale) || Z(e.fallbackLocale) || j(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, n = Q(e.missing) ? e.missing : void 0, r = z(e.silentTranslationWarn) || et(e.silentTranslationWarn) ? ut(e.silentTranslationWarn) : !0, o = z(e.silentFallbackWarn) || et(e.silentFallbackWarn) ? ut(e.silentFallbackWarn) : !0, s = z(e.fallbackRoot) ? e.fallbackRoot : !0, i = !!e.formatFallbackMessages, c = j(e.modifiers) ? e.modifiers : {}, u = e.pluralizationRules, y = Q(e.postTranslation) ? e.postTranslation : void 0, g = L(e.warnHtmlInMessage) ? e.warnHtmlInMessage !== "off" : !0, d = !!e.escapeParameterHtml, m = z(e.sync) ? e.sync : !0;
        let p = e.messages;
        if (j(e.sharedMessages)) {
            const P = e.sharedMessages;
            p = Object.keys(P).reduce((A, M)=>{
                if (qe(M)) return A;
                const $ = _e(A, M) || (A[M] = {});
                return oe($, P[M]), A;
            }, p || {});
        }
        const { __i18n: v, __root: k, __injectWithOption: f } = e, b = e.datetimeFormats, S = e.numberFormats, h = e.flatJson;
        return {
            locale: t,
            fallbackLocale: a,
            messages: p,
            flatJson: h,
            datetimeFormats: b,
            numberFormats: S,
            missing: n,
            missingWarn: r,
            fallbackWarn: o,
            fallbackRoot: s,
            fallbackFormat: i,
            modifiers: c,
            pluralRules: u,
            postTranslation: y,
            warnHtmlMessage: g,
            escapeParameter: d,
            messageResolver: e.messageResolver,
            inheritLocale: m,
            __i18n: v,
            __root: k,
            __injectWithOption: f
        };
    }
    function Sa(e = {}) {
        const t = Gt(Ni(e)), { __extender: a } = e, n = {
            id: t.id,
            get locale () {
                return t.locale.value;
            },
            set locale (r){
                t.locale.value = r;
            },
            get fallbackLocale () {
                return t.fallbackLocale.value;
            },
            set fallbackLocale (r){
                t.fallbackLocale.value = r;
            },
            get messages () {
                return t.messages.value;
            },
            get datetimeFormats () {
                return t.datetimeFormats.value;
            },
            get numberFormats () {
                return t.numberFormats.value;
            },
            get availableLocales () {
                return t.availableLocales;
            },
            get missing () {
                return t.getMissingHandler();
            },
            set missing (r){
                t.setMissingHandler(r);
            },
            get silentTranslationWarn () {
                return ut(t.missingWarn);
            },
            set silentTranslationWarn (r){
                t.missingWarn = ut(r);
            },
            get silentFallbackWarn () {
                return ut(t.fallbackWarn);
            },
            set silentFallbackWarn (r){
                t.fallbackWarn = ut(r);
            },
            get modifiers () {
                return t.modifiers;
            },
            get formatFallbackMessages () {
                return t.fallbackFormat;
            },
            set formatFallbackMessages (r){
                t.fallbackFormat = r;
            },
            get postTranslation () {
                return t.getPostTranslationHandler();
            },
            set postTranslation (r){
                t.setPostTranslationHandler(r);
            },
            get sync () {
                return t.inheritLocale;
            },
            set sync (r){
                t.inheritLocale = r;
            },
            get warnHtmlInMessage () {
                return t.warnHtmlMessage ? "warn" : "off";
            },
            set warnHtmlInMessage (r){
                t.warnHtmlMessage = r !== "off";
            },
            get escapeParameterHtml () {
                return t.escapeParameter;
            },
            set escapeParameterHtml (r){
                t.escapeParameter = r;
            },
            get pluralizationRules () {
                return t.pluralRules || {};
            },
            __composer: t,
            t (...r) {
                return Reflect.apply(t.t, t, [
                    ...r
                ]);
            },
            rt (...r) {
                return Reflect.apply(t.rt, t, [
                    ...r
                ]);
            },
            te (r, o) {
                return t.te(r, o);
            },
            tm (r) {
                return t.tm(r);
            },
            getLocaleMessage (r) {
                return t.getLocaleMessage(r);
            },
            setLocaleMessage (r, o) {
                t.setLocaleMessage(r, o);
            },
            mergeLocaleMessage (r, o) {
                t.mergeLocaleMessage(r, o);
            },
            d (...r) {
                return Reflect.apply(t.d, t, [
                    ...r
                ]);
            },
            getDateTimeFormat (r) {
                return t.getDateTimeFormat(r);
            },
            setDateTimeFormat (r, o) {
                t.setDateTimeFormat(r, o);
            },
            mergeDateTimeFormat (r, o) {
                t.mergeDateTimeFormat(r, o);
            },
            n (...r) {
                return Reflect.apply(t.n, t, [
                    ...r
                ]);
            },
            getNumberFormat (r) {
                return t.getNumberFormat(r);
            },
            setNumberFormat (r, o) {
                t.setNumberFormat(r, o);
            },
            mergeNumberFormat (r, o) {
                t.mergeNumberFormat(r, o);
            }
        };
        return n.__extender = a, n;
    }
    function Ri(e, t, a) {
        return {
            beforeCreate () {
                const n = kt();
                if (!n) throw Ee(be.UNEXPECTED_ERROR);
                const r = this.$options;
                if (r.i18n) {
                    const s = oe({}, r.i18n);
                    if (r.__i18n && (s.__i18n = r.__i18n), s.__root = t, this === this.$root) this.$i18n = Pn(e, s);
                    else {
                        s.__injectWithOption = !0, s.__extender = a.__vueI18nExtend, this.$i18n = Sa(s);
                        const i = this.$i18n;
                        i.__extender && (i.__disposer = i.__extender(this.$i18n));
                    }
                } else if (r.__i18n) if (this === this.$root) this.$i18n = Pn(e, r);
                else {
                    this.$i18n = Sa({
                        __i18n: r.__i18n,
                        __injectWithOption: !0,
                        __extender: a.__vueI18nExtend,
                        __root: t
                    });
                    const s = this.$i18n;
                    s.__extender && (s.__disposer = s.__extender(this.$i18n));
                }
                else this.$i18n = e;
                r.__i18nGlobal && Ir(t, r, r), this.$t = (...s)=>this.$i18n.t(...s), this.$rt = (...s)=>this.$i18n.rt(...s), this.$te = (s, i)=>this.$i18n.te(s, i), this.$d = (...s)=>this.$i18n.d(...s), this.$n = (...s)=>this.$i18n.n(...s), this.$tm = (s)=>this.$i18n.tm(s), a.__setInstance(n, this.$i18n);
                const o = this.$i18n;
                Lr(n, ()=>{
                    o.__disposer && (o.__disposer(), delete o.__disposer, delete o.__extender), a.__deleteInstance(n);
                });
            },
            mounted () {},
            unmounted () {
                const n = kt();
                if (!n) throw Ee(be.UNEXPECTED_ERROR);
                const r = this.$i18n;
                r && (delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, r?.__disposer && (r.__disposer(), delete r.__disposer, delete r.__extender), a.__deleteInstance(n), delete this.$i18n);
            }
        };
    }
    function Pn(e, t) {
        e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[Ar](t.pluralizationRules || e.pluralizationRules);
        const a = $a(e.locale, {
            messages: t.messages,
            __i18n: t.__i18n
        });
        return Object.keys(a).forEach((n)=>e.mergeLocaleMessage(n, a[n])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((n)=>e.mergeDateTimeFormat(n, t.datetimeFormats[n])), t.numberFormats && Object.keys(t.numberFormats).forEach((n)=>e.mergeNumberFormat(n, t.numberFormats[n])), e;
    }
    const Ha = {
        tag: {
            type: [
                String,
                Object
            ]
        },
        locale: {
            type: String
        },
        scope: {
            type: String,
            validator: (e)=>e === "parent" || e === "global",
            default: "parent"
        },
        i18n: {
            type: Object
        }
    };
    function Di({ slots: e }, t) {
        return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((n, r)=>[
                ...n,
                ...r.type === Wt ? r.children : [
                    r
                ]
            ], []) : t.reduce((a, n)=>{
            const r = e[n];
            return r && (a[n] = r()), a;
        }, Y());
    }
    function Or() {
        return Wt;
    }
    const xi = St({
        name: "i18n-t",
        props: oe({
            keypath: {
                type: String,
                required: !0
            },
            plural: {
                type: [
                    Number,
                    String
                ],
                validator: (e)=>le(e) || !isNaN(e)
            }
        }, Ha),
        setup (e, t) {
            const { slots: a, attrs: n } = t, r = e.i18n || pt({
                useScope: e.scope,
                __useComponent: !0
            });
            return ()=>{
                const o = ()=>{
                    const c = Object.keys(a).filter((g)=>g[0] !== "_"), u = Y();
                    e.locale && (u.locale = e.locale), e.plural !== void 0 && (u.plural = L(e.plural) ? +e.plural : e.plural);
                    const y = Di(t, c);
                    return r[Ea](e.keypath, y, u);
                }, s = oe(Y(), n), i = L(e.tag) || U(e.tag) ? e.tag : Or();
                return U(i) ? Ce(i, s, {
                    default: o
                }) : Ce(i, s, o());
            };
        }
    }), In = xi;
    function Mi(e) {
        return Z(e) && !L(e[0]);
    }
    function Nr(e, t, a, n) {
        const { slots: r, attrs: o } = t;
        return ()=>{
            const s = ()=>{
                const u = {
                    part: !0
                };
                let y = Y();
                e.locale && (u.locale = e.locale), L(e.format) ? u.key = e.format : U(e.format) && (L(e.format.key) && (u.key = e.format.key), y = Object.keys(e.format).reduce((m, p)=>a.includes(p) ? oe(Y(), m, {
                        [p]: e.format[p]
                    }) : m, Y()));
                const g = n(e.value, u, y);
                let d = [
                    u.key
                ];
                return Z(g) ? d = g.map((m, p)=>{
                    const v = r[m.type], k = v ? v({
                        [m.type]: m.value,
                        index: p,
                        parts: g
                    }) : [
                        m.value
                    ];
                    return Mi(k) && (k[0].key = `${m.type}-${p}`), k;
                }) : L(g) && (d = [
                    g
                ]), d;
            }, i = oe(Y(), o), c = L(e.tag) || U(e.tag) ? e.tag : Or();
            return U(c) ? Ce(c, i, {
                default: s
            }) : Ce(c, i, s());
        };
    }
    const Fi = St({
        name: "i18n-n",
        props: oe({
            value: {
                type: Number,
                required: !0
            },
            format: {
                type: [
                    String,
                    Object
                ]
            }
        }, Ha),
        setup (e, t) {
            const a = e.i18n || pt({
                useScope: e.scope,
                __useComponent: !0
            });
            return Nr(e, t, wr, (...n)=>a[Ta](...n));
        }
    }), Cn = Fi;
    function Ui(e, t) {
        const a = e;
        if (e.mode === "composition") return a.__getInstance(t) || e.global;
        {
            const n = a.__getInstance(t);
            return n != null ? n.__composer : e.global.__composer;
        }
    }
    function Bi(e) {
        const t = (s)=>{
            const { instance: i, value: c } = s;
            if (!i || !i.$) throw Ee(be.UNEXPECTED_ERROR);
            const u = Ui(e, i.$), y = Ln(c);
            return [
                Reflect.apply(u.t, u, [
                    ...On(y)
                ]),
                u
            ];
        };
        return {
            created: (s, i)=>{
                const [c, u] = t(i);
                if (Ht) {
                    const y = Cr(i.instance.$);
                    y.active && (s.__i18nWatcher = y.run(()=>Ie(u.locale, ()=>{
                            i.instance && i.instance.$forceUpdate();
                        })));
                }
                s.__composer = u, s.textContent = c;
            },
            unmounted: (s)=>{
                Ht && s.__i18nWatcher && (s.__i18nWatcher(), s.__i18nWatcher = void 0, delete s.__i18nWatcher), s.__composer && (s.__composer = void 0, delete s.__composer);
            },
            beforeUpdate: (s, { value: i })=>{
                if (s.__composer) {
                    const c = s.__composer, u = Ln(i);
                    s.textContent = Reflect.apply(c.t, c, [
                        ...On(u)
                    ]);
                }
            },
            getSSRProps: (s)=>{
                const [i] = t(s);
                return {
                    textContent: i
                };
            }
        };
    }
    function Ln(e) {
        if (L(e)) return {
            path: e
        };
        if (j(e)) {
            if (!("path" in e)) throw Ee(be.REQUIRED_VALUE, "path");
            return e;
        } else throw Ee(be.INVALID_VALUE);
    }
    function On(e) {
        const { path: t, locale: a, args: n, choice: r, plural: o } = e, s = {}, i = n || {};
        return L(a) && (s.locale = a), le(r) && (s.plural = r), le(o) && (s.plural = o), [
            t,
            i,
            s
        ];
    }
    function Wi(e, t, ...a) {
        const n = j(a[0]) ? a[0] : {};
        (!z(n.globalInstall) || n.globalInstall) && ([
            In.name,
            "I18nT"
        ].forEach((o)=>e.component(o, In)), [
            Cn.name,
            "I18nN"
        ].forEach((o)=>e.component(o, Cn)), [
            Dn.name,
            "I18nD"
        ].forEach((o)=>e.component(o, Dn))), e.directive("t", Bi(t));
    }
    const $i = Ye("global-vue-i18n");
    function Hi(e = {}) {
        const t = __VUE_I18N_LEGACY_API__ && z(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, a = z(e.globalInjection) ? e.globalInjection : !0, n = new Map, [r, o] = Vi(e, t), s = Ye("");
        function i(g) {
            return n.get(g) || null;
        }
        function c(g, d) {
            n.set(g, d);
        }
        function u(g) {
            n.delete(g);
        }
        const y = {
            get mode () {
                return __VUE_I18N_LEGACY_API__ && t ? "legacy" : "composition";
            },
            install (g, ...d) {
                if (g.__VUE_I18N_SYMBOL__ = s, g.provide(g.__VUE_I18N_SYMBOL__, y), j(d[0])) {
                    const v = d[0];
                    y.__composerExtend = v.__composerExtend, y.__vueI18nExtend = v.__vueI18nExtend;
                }
                let m = null;
                !t && a && (m = Qi(g, y.global)), __VUE_I18N_FULL_INSTALL__ && Wi(g, y, ...d), __VUE_I18N_LEGACY_API__ && t && g.mixin(Ri(o, o.__composer, y));
                const p = g.unmount;
                g.unmount = ()=>{
                    m && m(), y.dispose(), p();
                };
            },
            get global () {
                return o;
            },
            dispose () {
                r.stop();
            },
            __instances: n,
            __getInstance: i,
            __setInstance: c,
            __deleteInstance: u
        };
        return y;
    }
    pt = function(e = {}) {
        const t = kt();
        if (t == null) throw Ee(be.MUST_BE_CALL_SETUP_TOP);
        if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__) throw Ee(be.NOT_INSTALLED);
        const a = qi(t), n = Ki(a), r = Pr(t), o = Gi(e, r);
        if (o === "global") return Ir(n, e, r), n;
        if (o === "parent") {
            let c = Nn(a, t, e.__useComponent);
            return c == null && (c = n), c;
        }
        if (o === "isolated") {
            if (a.mode !== "composition") throw Ee(be.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
            const c = a, u = oe({}, e), y = Nn(a, t);
            u.__root = y || n;
            const g = Gt(u);
            return c.__composerExtend && (g[lt] = c.__composerExtend(g)), Yr() && Un(()=>{
                const m = g[lt];
                m && (m(), delete g[lt]);
            }), g;
        }
        const s = a;
        let i = s.__getInstance(t);
        if (i == null) {
            const c = oe({}, e);
            "__i18n" in r && (c.__i18n = r.__i18n), n && (c.__root = n), i = Gt(c), s.__composerExtend && (i[lt] = s.__composerExtend(i)), s.__setInstance(t, i), zi(s, t, i);
        }
        return i;
    };
    function Vi(e, t) {
        const a = Hr(), n = __VUE_I18N_LEGACY_API__ && t ? a.run(()=>Sa(e)) : a.run(()=>Gt(e));
        if (n == null) throw Ee(be.UNEXPECTED_ERROR);
        return [
            a,
            n
        ];
    }
    function qi(e) {
        const t = Kr(e.isCE ? $i : e.appContext.app.__VUE_I18N_SYMBOL__);
        if (!t) throw Ee(e.isCE ? be.NOT_INSTALLED_WITH_PROVIDE : be.UNEXPECTED_ERROR);
        return t;
    }
    function Gi(e, t) {
        return Da(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
    }
    function Ki(e) {
        return e.mode === "composition" ? e.global : e.global.__composer;
    }
    function Nn(e, t, a = !1) {
        let n = null;
        const r = t.root;
        let o = Yi(t, a);
        for(; o != null;){
            const s = e;
            if (e.mode === "composition") n = s.__getInstance(o);
            else if (__VUE_I18N_LEGACY_API__) {
                const i = s.__getInstance(o);
                i != null && (n = i.__composer, a && n && !n[Tr] && (n = null));
            }
            if (n != null || r === o) break;
            o = o.parent;
        }
        return n;
    }
    function Yi(e, t = !1) {
        return e == null ? null : t && e.vnode.ctx || e.parent;
    }
    function zi(e, t, a) {
        Kt(()=>{}, t), Lr(t, ()=>{
            const n = a;
            e.__deleteInstance(t);
            const r = n[lt];
            r && (r(), delete n[lt]);
        });
    }
    const ji = [
        "locale",
        "fallbackLocale",
        "availableLocales"
    ], Rn = [
        "t",
        "rt",
        "d",
        "n",
        "tm",
        "te"
    ];
    function Qi(e, t) {
        const a = Object.create(null);
        return ji.forEach((r)=>{
            const o = Object.getOwnPropertyDescriptor(t, r);
            if (!o) throw Ee(be.UNEXPECTED_ERROR);
            const s = Vr(o.value) ? {
                get () {
                    return o.value.value;
                },
                set (i) {
                    o.value.value = i;
                }
            } : {
                get () {
                    return o.get && o.get();
                }
            };
            Object.defineProperty(a, r, s);
        }), e.config.globalProperties.$i18n = a, Rn.forEach((r)=>{
            const o = Object.getOwnPropertyDescriptor(t, r);
            if (!o || !o.value) throw Ee(be.UNEXPECTED_ERROR);
            Object.defineProperty(e.config.globalProperties, `$${r}`, o);
        }), ()=>{
            delete e.config.globalProperties.$i18n, Rn.forEach((r)=>{
                delete e.config.globalProperties[`$${r}`];
            });
        };
    }
    const Xi = St({
        name: "i18n-d",
        props: oe({
            value: {
                type: [
                    Number,
                    Date
                ],
                required: !0
            },
            format: {
                type: [
                    String,
                    Object
                ]
            }
        }, Ha),
        setup (e, t) {
            const a = e.i18n || pt({
                useScope: e.scope,
                __useComponent: !0
            });
            return Nr(e, t, vr, (...n)=>a[Aa](...n));
        }
    }), Dn = Xi;
    Ci();
    si(Ws);
    ii(ni);
    ci(Ys);
    if (__INTLIFY_PROD_DEVTOOLS__) {
        const e = Ke();
        e.__INTLIFY__ = !0, $s(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
    }
    let Ji, Zi, ec, tc, ac, nc, rc, oc, sc, ic, cc, lc, uc, dc, _c, pc, fc, mc, gc, hc, yc, bc, vc, wc, kc, Ec, Ac, Tc, Sc, Pc, Ic, Cc, Lc, Oc, Nc, Rc, Dc, xc, Mc, Fc, Uc, Bc, Hc, Me, Vc;
    Ji = {
        confirm: "确定",
        cancel: "取消",
        setup: "去设置",
        disable: "停用",
        tip: "提示",
        success: "操作成功",
        error: "操作失败",
        save: "保存",
        delete: "删除",
        edit: "编辑",
        add: "添加",
        close: "关闭",
        back: "返回",
        prev: "上一个",
        next: "下一个",
        copy: "复制",
        refresh: "刷新页面",
        loading_failed: "组件加载失败，请检查网络连接",
        copy_success: "复制成功",
        copy_fail: "复制失败",
        offline_mode: "网络已断开，当前应用正处于离线缓存模式",
        loading_data: "数据获取中, 请稍候...",
        resource_loading: "资源加载中",
        data_security: "数据安全",
        warning: "警告",
        uncategorized: "未分类",
        all: "全部",
        encrypted: "加密",
        plaintext: "明文",
        remove: "移除",
        other: "其它",
        no_data: "暂无数据",
        understand: "了解",
        offline_tag: "离线模式",
        network_error_tag: "网络异常",
        enabled: "已开启",
        disabled: "已停用",
        copied: "已复制"
    };
    Zi = {
        install: "安装应用",
        install_desc: "将 NodeAuth 安装到设备，获得更无缝和支持离线的独立应用体验",
        already_installed: "已安装",
        update_available: "更新可用",
        update_ready: "NodeAuth 核心已准备好新的版本构建，请点击下方按钮完成升级。",
        pwa_refresh: "立即升级",
        update_success: "升级成功",
        offline_feature_error_title: "首次使用需在线",
        offline_feature_error_desc: "该高级功能首次加载需要下载必要的依赖组件。您目前正处于断网或离线状态，请连接网络后再试。"
    };
    ec = {
        placeholder: "搜索服务名称、账号或分类...",
        no_matching_accounts: "没有找到匹配的账号",
        selected_items: "已选 {count} 项",
        select_all_loaded: "全选已加载"
    };
    tc = {
        vault: "我的账号",
        add: "添加账号",
        backup: "云端备份",
        migration: "数据迁移",
        tools: "实用工具",
        passkey: "通行密钥",
        security: "安全设置",
        settings: "系统设置",
        appearance: "外观设置",
        language: "语言切换",
        theme: "主题模式",
        about: "关于应用",
        logout: "退出登录",
        mobile: {
            vault: "账号",
            data: "数据",
            tools: "工具",
            settings: "设置"
        }
    };
    ac = {
        title: "关于",
        version: "版本",
        commit: "构建提交",
        platform: "运行环境",
        tagline: "一个十分安全的 2FA 服务管理工具",
        open_source_github: "GitHub",
        documentation: "Wiki"
    };
    nc = {
        go_add_vault: "去添加账号",
        loading_more: "正在加载更多...",
        no_more_accounts: "到底了，没有更多账号了",
        reorder_offline_disabled: "离线模式下暂不支持拖拽排序",
        edit_account: "编辑账号",
        service_name: "服务名称 (如 Google, GitHub)",
        account_identifier: "账号标识 (如 邮箱地址)",
        category_optional: "分类 (可选)",
        empty_vault: "空空如也，快去添加你的第一个 2FA 账号吧！",
        export_account: "导出",
        add_account: "手动输入",
        add_scan: "扫码添加",
        add_mode_camera: "摄像头扫描",
        add_mode_image: "图片识别",
        service: "服务商",
        account: "账号",
        secret: "密钥",
        category: "分类",
        delete_confirm: "确定要删除 {service} 吗？",
        hard_delete_confirm: "确定要彻底删除 {service} 吗？此操作无法恢复！",
        delete_success: "账号已删除",
        delete_batch_confirm: "确定要删除选中的 {count} 个账号吗？",
        delete_batch_success: "已成功删除 {count} 个账号",
        copy_failed: "复制失败，你的浏览器可能禁用或不支持剪贴板操作",
        qr_invalid: "二维码格式无效，请扫描有效的 OTP 二维码",
        add_success: "账号添加成功",
        update_success: "账号信息已更新",
        not_generated_yet: "验证码尚未生成，请稍候",
        duplicate_confirm: "账号可能已存在，是否继续添加？",
        generate_fail: "无效的 OTP URI",
        add_account_tip: "支持通过摄像头扫码、识别图片或手动输入的方式添加账号。",
        invalid_qr_format: "二维码格式无效，请扫描有效的 OTP 二维码",
        service_label: "服务方",
        unknown_service: "未指定服务",
        account_label: "账　号",
        unnamed_account: "未命名账号",
        param_label: "参　数",
        digits_suffix: "位",
        period_suffix: "秒",
        confirm_add_title: "解析成功，确认添加？",
        input_service_placeholder: "请输入服务名称",
        input_account_placeholder: "请输入账号或邮箱",
        input_secret_label: "安全密钥 (Base32格式)",
        input_secret_placeholder: "请输入 16 位以上的安全密钥",
        generate_random_secret: "随机生成密钥",
        digits_label: "代码位数",
        digits_5: "5 位",
        digits_6: "6 位",
        digits_8: "8 位",
        period_label: "更新周期",
        period_30s: "30 秒",
        period_60s: "60 秒",
        algorithm_label: "算法",
        counter_label: "计数器",
        algo_sha1: "SHA1",
        algo_steam: "SHA1",
        otp_type_label: "令牌类型",
        otp_type_totp: "TOTP (基于时间)",
        otp_type_hotp: "HOTP (基于计数)",
        otp_type_steam: "Steam 令牌",
        otp_type_blizzard: "Battle.net (暴雪战网安全令)",
        input_category_placeholder: "如 工作, 个人",
        confirm_add_btn: "确认添加",
        require_secret: "请输入安全密钥",
        secret_min_length: "密钥长度通常不少于 16 位",
        secret_invalid_char: "包含非法字符 (仅限 A-Z, 2-7)",
        require_service: "请输入服务名称",
        require_account: "请输入账号标识",
        export_qr_tip: "使用任意 2FA 应用扫描二维码即可添加此账户",
        hide_secret: "隐藏",
        show_secret: "显示",
        copy_secret: "复制密钥",
        copy_otp_url: "复制 OTPAuth 链接",
        total_count: "共 {count} 个账号",
        filtered_count: "分类「{category}」下共 {count} 个账号",
        sort_updated: "账号顺序已更新",
        sort_by: "排序方式",
        sort_name: "名称 (A-Z)",
        sort_newest: "最新添加",
        offline_pending_sync: "离线模式：有 {count} 项变更等待同步",
        pending_sync_tip: "此账号尚有变更待同步到云端",
        conflict_detected_tip: "发现同步冲突！请点击处理",
        conflict_notice: "另一台设备已修改此项，是否保留本地？",
        force_sync: "强制覆盖",
        discard_local: "放弃修改",
        conflict_force_applied: "已触发强制同步",
        conflict_discarded: "本地更改已放弃",
        batch_import_entry_title: "从其他应用批量导入数据",
        batch_import_entry_desc: "支持从 20+ 应用直接迁移",
        trash: "回收站",
        restore: "恢复删除",
        restore_success: "已成功恢复账号！",
        hard_delete: "彻底删除",
        increment: "手动刷新计数器",
        increment_success: "计数器已递增",
        increment_failed: "刷新失败",
        increment_offline_queued: "离线状态下已加入同步队列",
        blizzard_net_restore_desc: "填写下方信息以从暴雪战网官方获取令牌",
        serial_number: "序列号",
        restore_code: "还原码",
        serial_placeholder: "例如: KR123456789012",
        restore_code_placeholder: "例如: XPR7VMY0YX",
        sso_token_label: "ST令牌",
        sso_token_placeholder: "如 KR-2a5c***",
        sso_token_hint: '在浏览器访问 <a href="https://account.battle.net/login/en/?ref=localhost" target="_blank">https://account.battle.net/login/en/?ref=localhost</a> 登录战网成功后，从地址栏复制 ?ST= 后方的字符串。注意：该令牌通常在 2 分钟内过期。',
        get_method: "获取方法",
        restoring: "正在从暴雪服务器同步...",
        restore_failed: "同步失败，请检查 ST Token 是否过期或填写有误",
        blizzard_fields_required: "请填写序列号、还原码和 ST Token"
    };
    rc = {
        appearance_desc: "个性化您的界面风格、语言以及布局显示。",
        theme_desc: "选择适合您的视觉风格",
        language_desc: "选择您偏好的界面语言",
        display_layout: "列表布局",
        layout_desc: "选择适合您的列表布局",
        layout_standard: "标准布局",
        layout_compact: "紧凑布局",
        language_changed: "语言已切换"
    };
    oc = {
        title: "安全设置",
        ghost_mode: "防窥屏模式",
        ghost_mode_desc: "隐藏界面敏感验证码，离开应用自动遮挡。",
        ghost_mode_toggle: "防窥屏模糊开关",
        ghost_mode_active: "防窥屏保护已开启",
        ghost_mode_inactive: "防窥屏保护已关闭",
        offline_mode: "离线模式",
        offline_mode_desc: "开启后将物理阻断所有网络请求，应用仅使用本地同步缓存运行。",
        offline_mode_active: "离线模式已开启",
        offline_mode_inactive: "离线模式已关闭",
        offline_check_title: "离线就绪准备度检测",
        ready_label: "就绪度",
        offline_check_desc: "正在验证本地安全保险箱环境...",
        offline_incomplete_msg: "检测到部分资源尚未离线，请下载缺失资源。",
        offline_complete_msg: "检测完毕！本地环境已具备 100% 离线运行能力。",
        check_accounts: "账号信息",
        offline_trash_blocked_title: "回收站模式",
        offline_trash_blocked_msg: "必须先关闭回收站模式，方可开启离线模式。",
        offline_trash_enable_blocked_msg: "离线模式下禁止开启回收站",
        offline_network_blocked: "当前网络离线，为确保数据完整性，暂停删除操作。请连接网络后重试。",
        offline_network_restore_blocked: "当前网络离线，为确保数据完整性，暂停恢复操作。请连接网络后重试。",
        go_to_trash_settings: "前往关闭回收站模式",
        check_components: "核心组件",
        check_engine: "安全引擎",
        check_assets: "静态资源",
        check_sync: "同步状态",
        download_offline: "下载离线资源",
        downloading: "资源下载中...",
        confirm_enable_offline: "确认开启离线模式",
        sync_success: "离线资源同步完成",
        sync_partial: "资源已拉取，但部分校验未通过，请尝试再次点击下载",
        sync_failed: "同步失败",
        auth_missing: "本地安全授权已失效，请重新登录，以确保当前设备具备物理离线存储能力。",
        vault_unreachable: "无法连接到账号API，请检查网络后再试",
        insecure_context_blocked: "当前环境并不安全 (需强制 HTTPS 或使用 localhost)，浏览器禁用了离线缓存功能。",
        clipboard_cleared: "出于安全考虑，剪贴板已清空",
        clipboard_wipe_failed: "系统限制，无法自动清空剪贴板，请警惕泄露",
        devices: "登录设备管理",
        devices_desc: "查看并管理所有登录设备。",
        current_device: "当前设备",
        session_created_at: "创建于",
        sign_out_all_others: "注销其他所有设备",
        pair_mobile_app: "授权配对",
        pair_mobile_app_desc: "授权设备接入私有节点，建立端到端加密的数据同步链路。",
        pair_mobile_modal_title: "授权配对",
        pair_pin_title: "配对验证码",
        pair_expired: "已失效",
        pair_expire_in: " ({time} 后失效)",
        pair_pin_hint: "手机扫码后请输入此 6 位验证码",
        pair_pin_hint_short: "扫码后在手机上输入",
        qr_expired_hint: "二维码已失效",
        qr_click_refresh: "点击重新生成",
        pair_step_1: "打开手机 NodeAuth App，点击底部导航「数据」。",
        pair_step_2: "点击「私有节点模式」，扫描上方二维码。",
        pair_step_3: "输入上方 6 位验证码，完成配对接入。",
        pair_e2ee_notice: "端到端加密防护：无 6 位验证码，二维码即便截屏泄露也无法被解密。",
        pair_refresh: "重新生成",
        pair_init_failed: "生成配对二维码失败",
        pair_success_title: "配对成功！",
        pair_success_desc: "已成功连接到您的移动设备",
        salt_not_found: "未找到主设备盐值，请重新登录后重试",
        confirm_remove_device: "移除登录设备",
        confirm_remove_device_desc: "确定要强制移除设备「{device}」的登录状态吗？该设备上的账户需重新登录。",
        confirm_signout_all_desc: "确定要注销除当前设备外的所有其他登录会话吗？这是一个敏感操作。",
        cannot_remove_current: "无法移除当前正在使用的设备",
        remove: "移除",
        session_secure: "当前会话已受加密保护",
        pin_lock: "PIN码安全锁",
        pin_lock_desc: "开启后，每次冷启动或切回应用均需验证 6 位数字安全锁。",
        pin_settings: "PIN码安全锁",
        pin_settings_desc: "管理 6 位安全锁及生物识别设置",
        locked_active: "保护中",
        setup_pin_title: "设置 6 位安全锁",
        setup_pin_tip: "请设置 6 位数字 PIN 码。请务必牢记，若遗失只能重置应用并重新同步。",
        biometric_unlock: "生物特征解锁",
        biometric_unlock_desc: "在已开启安全锁的前提下，允许通过指纹或面容快速进入应用。",
        biometric_prf_unsupported: "当前硬件/系统版本暂不支持",
        app_locked: "应用已锁定",
        enter_pin_to_unlock: "请输入 6 位安全锁 PIN 码以进入",
        forgot_pin: "忘记 PIN 码？",
        unlocked: "解锁成功",
        reset_confirm_title: "确定要重置应用吗？",
        reset_confirm_message: "重置将清空所有本地缓存数据。您需要重新登录并从服务器同步数据才能继续使用。",
        unknown_device: "未知设备",
        disable_pin_title: "验证身份以停用安全锁",
        disable_pin_tip: "出于安全考虑，停用锁需要验证您当前的 6 位 PIN 码。",
        confirm_disable: "确认停用",
        pin_setup_success: "安全锁已启用",
        pin_disable_success: "安全锁已停用",
        pin_verify_failed: "PIN 码验证失败，请重试",
        biometric_enabled: "生物识别解锁已开启",
        biometric_disabled: "生物识别解锁已停用",
        biometric_hardware_unsupported_title: "硬件兼容性受限",
        biometric_hardware_unsupported_msg: "您的设备虽支持 Passkey，但暂不支持硬件级密钥派生 (PRF 扩展)。出于安全考虑，无法开启生物一键解锁，请继续使用 PIN 码保护。",
        biometric_enable_failed: "开启失败",
        auto_lock_delay: "自动锁定延迟",
        auto_lock_delay_desc: "应用切到后台后，在此时间段内切回无需重新验证。",
        delay_0s: "立即锁定",
        delay_30s: "30 秒",
        delay_1m: "1 分钟",
        delay_5m: "5 分钟",
        delay_10m: "10 分钟",
        auto_lock_delay_updated: "自动锁定延迟已更新",
        trash_mode: "回收站模式",
        trash_mode_desc: "开启后，删除的账号暂时放入回收站",
        trash_settings: "回收站设置",
        trash_settings_desc: "在这里您可以控制回收站的状态、配置定时自动粉碎机制，并抹除残留的历史账单。",
        trash_settings_desc_short: "管理被删除的账号及自动删除策略",
        manage_trash: "管理",
        manage_trash_settings_desc: "查看并还原或彻底删除回收站内的账户",
        empty_trash: "一键清空",
        empty_trash_desc: "立即彻底物理抹除当前回收站内的所有数据！",
        trash_mode_enabled: "回收站模式已开启",
        trash_mode_cleared: "回收站已清空",
        trash_mode_disabled: "回收站模式已关闭",
        trash_already_empty: "回收站已经是空的",
        trash_retention_updated: "自动删除期限已更新",
        trash_empty_success: "回收站已成功清空，数据已被彻底焚毁",
        trash_disable_blocked_title: "无法关闭",
        trash_disable_blocked_msg: "回收站内目前尚有 {count} 条数据。请先处理或清空回收站内的残留账号。",
        trash_empty_warn_title: "危险操作警告",
        trash_empty_warn_msg: "确定要彻底物理清空回收站内的 {count} 条数据吗？此操作无法撤销！",
        trash_empty_confirm: "确定清空",
        trash_empty_cancel: "取消",
        trash_retention: "自动删除期限",
        trash_retention_desc: "在回收站中经过此时长的账号将被永久删除",
        trash_7d: "7天",
        trash_30d: "30天",
        trash_forever: "永久保留"
    };
    sc = {
        providers: "备份配置",
        add_provider: "添加",
        cloud: "云端备份",
        restore: "恢复",
        type: "提供商类型",
        name: "配置名称",
        config: "参数配置",
        auto_backup: "自动备份",
        password_required: "静默同步需设置至少 6 位密码",
        test_success: "连接成功",
        test_failed: "连接失败",
        github_token_invalid_or_revoked: "Personal Access Token 已失效或无权限，请检查并在上方输入框重新输入验证",
        save_success: "云端备份设置成功",
        delete_provider_confirm: "确定删除该备份源吗？",
        backup_success: "云端备份完成，已成功备份数据至 {provider}",
        restore_success: "恢复成功，导入了 {count} 个新账户",
        no_new_accounts: "恢复的账户皆已存在，无新添项。",
        management: "云端备份管理",
        fetching_sources: "备份源获取中, 请稍候...",
        test_connection: "测试连接",
        connection_normal: "连接正常",
        connection_failed: "连接失败",
        auto_backup_on: "自动备份已开启",
        last_backup: "上次备份: ",
        never_backed_up: "从未",
        backup_now: "立即备份",
        restore_data: "恢复数据",
        empty_provider: "暂无备份源，请点击右上角添加",
        edit_provider: "编辑备份源",
        type_label: "类型",
        type_s3: "S3 对象存储",
        type_webdav: "WebDAV",
        type_telegram: "Telegram",
        type_gdrive: "Google Drive",
        type_onedrive: "OneDrive",
        type_baidu: "百度网盘",
        type_dropbox: "Dropbox",
        type_github: "GitHub",
        github_token: "Personal Access Token",
        github_token_placeholder: "ghp_xxxxxxxx...",
        github_owner: "仓库所有者",
        github_owner_placeholder: "例如: nodeauth",
        github_repo: "仓库名称",
        github_repo_placeholder: "例如: nodeauth-backup",
        github_branch: "分支名",
        github_branch_placeholder: "例如: main",
        require_github_token: "请填写 GitHub PAT",
        require_github_owner: "请填写仓库所有者",
        require_github_repo: "请填写仓库名称",
        type_email: "电子邮箱 (SMTP)",
        email_smtp_host: "SMTP 服务器",
        email_smtp_port: "端口",
        email_smtp_host_placeholder: "例如: smtp.gmail.com",
        email_smtp_secure: "加密方式",
        email_smtp_secure_ssl: "SSL / TLS (端口 465)",
        email_smtp_secure_tls: "STARTTLS (端口 587)",
        email_smtp_user: "发件人账号",
        email_smtp_user_placeholder: "发件人邮箱地址",
        email_smtp_password: "授权码 / 密码",
        email_smtp_from: "发件人邮箱 (可选)",
        email_smtp_from_placeholder: "发件人邮箱地址 (可选)",
        email_smtp_to: "收件人邮箱",
        email_smtp_to_placeholder: "接收备份文件的邮箱地址",
        email_tip: "备份文件将以加密附件形式发送到指定邮箱，备份历史仅保存在本地记录中。",
        email_download_not_supported: '邮箱备份无法直接下载，请打开邮箱从附件中手动保存备份文件，然后使用"数据迁移"功能导入。',
        require_email_smtp_host: "请输入 SMTP 服务器地址",
        require_email_smtp_user: "请输入发件人账号",
        require_email_smtp_password: "请输入授权码或密码",
        require_email_smtp_to: "请输入收件人邮箱地址",
        email_backup_subject: "📦 NodeAuth 定期备份 {time}",
        email_backup_body_intro: `您好，

这是您的 NodeAuth 自动定期备份文件，请妥善保管。`,
        email_backup_body_filename: "文件名：{filename}",
        email_backup_body_time: "备份时间：{time}",
        email_backup_body_note: "注意：附件内容经过 AES-256 加密，请使用您设置的备份密码进行解密恢复。",
        email_backup_body_footer: `---
NodeAuth 自动备份系统`,
        name_label: "名称 (别名)",
        name_placeholder: "例如: 个人云盘",
        webdav_url: "WebDAV 地址",
        username: "用户名",
        password: "密码",
        modify: "修改",
        save_dir: "保存目录",
        s3_endpoint: "Endpoint (API 地址)",
        s3_bucket: "Bucket (存储桶名称)",
        s3_region: "Region (区域)",
        s3_path_prefix: "存储路径前缀 (可选)",
        auth_with_google: "连接 Google Drive 授权",
        auth_with_microsoft: "连接 OneDrive 授权",
        auth_with_baidu: "连接 百度网盘 授权",
        auth_with_dropbox: "连接 Dropbox 授权",
        gdrive_auth_tip: "建议备份至您的个人 Google Drive 以确保数据主权与高可用性。",
        onedrive_auth_tip: "建议备份至您的个人 OneDrive 以确保数据主权与高可用性。",
        baidu_auth_tip: "建议备份至您的个人 百度网盘 以确保数据主权与高可用性。",
        dropbox_auth_tip: "建议备份至您的个人 Dropbox 以确保数据主权与高可用性。",
        gdrive_auth_success: "Google Drive 授权成功",
        onedrive_auth_success: "OneDrive 授权成功",
        gdrive_refresh_token: "授权令牌",
        onedrive_refresh_token: "授权令牌",
        baidu_refresh_token: "授权令牌",
        dropbox_refresh_token: "授权令牌",
        gdrive_token_active: "授权令牌生效中",
        onedrive_token_active: "授权令牌生效中",
        baidu_token_active: "授权令牌生效中",
        dropbox_token_active: "授权令牌生效中",
        gdrive_folder_tip: "建议使用英文或数字路径。例如：/backups",
        onedrive_folder_tip: "建议使用英文或数字路径。例如：/backups",
        baidu_folder_tip: "备份文件将保存在网盘的：/apps/nodeauth-backup ",
        save_dir_placeholder: "/nodeauth-backup",
        re_authorize: "重新授权",
        waiting_authorization: "正在等待授权...",
        token_expired_or_revoked: '授权已失效，请点击"重新授权"按钮重新连接存储源',
        oauth_token_revoked: "授权令牌已失效，请重新授权。",
        authorized_success_gd: "已成功连接 Google Drive",
        authorized_success_ms: "已成功连接 OneDrive",
        authorized_success_baidu: "已成功连接 百度网盘",
        authorized_success_dropbox: "已成功连接 Dropbox",
        require_google_auth: "请先完成 Google Drive 授权",
        require_microsoft_auth: "请先完成 OneDrive 授权",
        require_baidu_auth: "请先完成 百度网盘 授权",
        require_dropbox_auth: "请先完成 Dropbox 授权",
        telegram_bot_token: "Bot Token",
        telegram_bot_token_placeholder: "123456789:ABCdefGHIjklmNOPQrsTUVwxyZ",
        telegram_chat_id: "Chat ID",
        telegram_chat_id_placeholder: "例如：123456789 或 -100123456789",
        telegram_chat_id_tip_title: "如何获取 Chat ID",
        telegram_chat_id_tip_1: "1. 私聊备份：搜索 userinfobot 发送 /start 获取您的专属 ID",
        telegram_chat_id_tip_2: "2. 群组/频道备份：将 Bot 拉入目标群组并赋予发言与删除消息权限，发送任意消息后获取群组 ID（通常以 -100 开头）",
        require_telegram_token: "请填写 Bot Token",
        require_telegram_chat_id: "请填写 Chat ID",
        file_unavailable: "该备份文件在 Telegram 中已失效或被删除，是否清理此无效记录？",
        record_invalid: "记录失效",
        confirm_clean: "确定清理",
        cancel_clean: "暂不清理",
        clean_record_success: "已清理失效记录",
        clean_record_fail: "清理记录失败",
        auto_backup_config: "自动备份配置",
        switch_on: "开启",
        switch_off: "关闭",
        encrypt_password: "加密密码",
        keep_old_pwd: "保持原密码不变",
        set_new_pwd: "设置新密码",
        input_encrypt_pwd: "输入加密密码",
        continue_use_old_pwd: "系统将继续使用原有的自动备份密码。",
        retain_count_label: "保留最近份数",
        retain_zero_tip: "填 0 表示不对历史备份做任何限制与清理",
        save: "保存",
        encrypted_backup: "加密备份",
        backup_security_tip: "请输入加密密码用于保护备份文件。",
        use_auto_pwd: "使用自动备份密码",
        use_new_pwd: "使用新密码",
        input_custom_pwd: "输入自定义加密密码 (至少 6 位)",
        baidu_auth_failed: "百度网盘授权失败",
        dropbox_auth_failed: "Dropbox 授权失败",
        start_backup: "开始备份",
        select_restore_file: "选择备份文件恢复",
        filename: "文件名",
        size: "大小",
        time: "时间",
        action: "操作",
        decrypt_restore: "解密恢复",
        restore_warning: "恢复操作将覆盖当前所有数据！",
        input_restore_pwd: "输入备份时的加密密码",
        confirm_restore: "确认覆盖恢复",
        center_title: "云端备份中心",
        center_desc: "配置多个备份源（Email, WebDAV, S3等），确保数据万无一失。",
        s3_region_placeholder: "auto 或 us-east-1",
        password_length_req: "必填项，长度必须 ≥ 6 位。",
        require_name: "请输入名称",
        require_webdav_url: "请输入 WebDAV 地址",
        require_username: "请输入用户名",
        require_password: "请输入密码",
        require_endpoint: "请输入 Endpoint",
        require_bucket: "请输入 Bucket",
        require_access_key: "请输入 Access Key ID",
        require_secret_key: "请输入 Secret Access Key",
        require_auto_backup_pwd: "请输入自动备份加密密码",
        config_missing: "备份源配置存在缺失内容",
        create_success: "新建成功",
        update_success: "修改成功",
        delete_confirm: "删除确认",
        delete_warning: "此操作将永久删除该备份源配置(不影响云端已备份的数据)，是否继续？",
        cancel_delete: "已取消删除",
        delete_success: "删除成功",
        testing_connection: "正在测试连接...",
        fetching_configs: "正在获取配置列表...",
        saving_config: "正在保存配置...",
        password_min_length: "密码至少 6 位",
        password_no_space: "密码不能包含空格",
        password_not_all_number: "密码不能全部为数字",
        backup_finish_title: "云端备份完成",
        backup_success_msg: "成功备份了数据",
        fetch_backup_fail: "获取备份文件失败",
        fetch_list_fail: "获取备份列表失败",
        restore_finish_title: "恢复数据结束",
        processed_total: "共处理",
        backup_files_count: "个备份文件",
        base_accounts_count: "个基准账号",
        import_success_count: "成功导入",
        new_accounts: "个新账户！",
        skipped_duplicates: "自动跳过了",
        existing_accounts: "个已有账户。"
    };
    ic = {
        export: "数据导出",
        import: "数据导入",
        export_format: "导出格式",
        export_password: "加密密码（至少 6 位）",
        export_password_confirm: "确认密码",
        password_mismatch: "两次输入的密码不一致！",
        password_weak: "密码太弱！至少需要 6 个字符。",
        select_account: "请至少选择一个账号",
        export_success: "导出完成",
        export_failed: "导出失败，请稍后重试",
        file_too_large: "文件 {name} 太大，不能超过 10MB",
        import_password: "解密密码",
        password_wrong: "解密失败：密码错误或不支持加密标准",
        no_valid_data: "没有可导入的有效账户数据",
        import_success: "导入成功",
        task_build_pf: "构建数据：PhoneFactor 数据集",
        err_pf_parse: "[PhoneFactor] 解析失败: {detail}",
        task_prepare: "准备解析：{name}",
        task_scan_qr: "截取图中二维码：{name}",
        err_scan_qr: "[{name}] 解析图片失败: {msg}",
        err_read_fail: "[{name}] 读取失败",
        err_unrecognized: "[{name}] 无法识别该文件格式。",
        task_build_file: "构建数据：{name}",
        err_parse_fail: "[{name}] 解析失败: {detail}",
        err_read_abnormal: "[{name}] 读取异常",
        task_decrypting: "正在使用密码解密数据...",
        err_user_cancel: "[{name}] 用户取消密码输入",
        import_anomaly: "导入异常",
        task_saving: "合并保存中... ({count} 个账号)",
        msg_total_files: "<div>共处理 <b>{count}</b> 个文件。</div>",
        msg_success_accounts: '<div style="color:var(--el-color-success)">🎉 成功导入 <b>{count}</b> 个新账户！</div>',
        msg_no_new_accounts: '<div style="color:var(--el-color-warning)">⚠️ 导入账户皆已存在，无需添加。</div>',
        msg_duplicates_skipped: '<div style="color:var(--el-text-color-secondary)">ℹ️ 自动跳过了 <b>{count}</b> 个已拥有的账户。</div>',
        msg_error_summary: '<div style="color:var(--el-color-danger); margin-top: 5px;">❌ <b>错误摘要：</b><br>{errors}</div>',
        msg_offline_queued: '<div style="color:var(--el-color-warning); margin-top: 5px;">☁️ <b>离线模式</b>：账号已存入本地队列，联网后将自动同步至云端。</div>',
        batch_import_finished: "批量导入结束",
        encrypted_file: "加密文件",
        export_desc: "选择您需要的导出格式。请注意，明文导出存在安全风险。",
        hub_desc: "管理您的账户数据的导入、导出与安全备份",
        system_backup: "本系统备份",
        encrypted_json: "加密备份 (.json)",
        plaintext_json: "明文备份 (.json)",
        mobile_app: "移动端 2FA App",
        migrate_ga: "迁移到 Google Auth",
        generic_format: "通用格式",
        proprietary_protocols: "专有协议令牌",
        otpauth_txt: "文本 URI (.txt)",
        spreadsheet_csv: "表格文件 (.csv)",
        steam_guard_title: "Steam 令牌",
        steam_guard_desc: "支持 .maFile (SDA) 或 steam:// 文本",
        steam_guard_desc_guide: "支持直接导入 .maFile (Steam Desktop Authenticator) 原始备份或 <b>steam://</b> 链接。系统将自动智能识别并应用 5 位字母验证码模式。",
        blizzard_restore: "暴雪战网安全令",
        html_page: "网页文件 (.html)",
        export_pwd_title: "设置导出密码",
        pwd_placeholder_strong: "请输入高强度密码",
        pwd_placeholder_again: "请再次输入",
        start_encrypt_dl: "开始加密并下载",
        warning_title: "⚠️ 安全警告",
        warning_alert_title: "风险提示",
        warning_desc: "您正在导出未加密的明文数据。任何获取该文件/图片的人都可以直接访问您的账号验证码！",
        confirm_export: "确定导出",
        ga_title: "迁移到 Google Authenticator",
        ga_desc_1: '打开手机上的 Google Authenticator，选择"扫描二维码"进行导入',
        ga_desc_multiple: "(账号较多，已分批生成，请依次扫码)",
        btn_prev: "上一张",
        btn_next: "下一张",
        finish: "完成",
        select_account_title: "选择要导出的账号",
        search_account: "搜索服务或账号...",
        select_all_accounts: "全选所有账号",
        select_all_search: "全选搜索出的 {count} 个账号",
        selected_count: "已选: {selected} / {total}",
        no_matching: "无匹配账号",
        ga_steam_filter_notice: "为了确保兼容性，Steam 账号已自动隐藏（Google Authenticator 不支持其专有算法）。",
        migrate_btn: "迁移 {count} 个账号",
        center_title: "数据导入",
        import_desc: "支持从各类 2FA 软件或本系统的备份文件中恢复数据。",
        auto_identify_tip: "💡 自动识别文件类型并导入",
        drag_drop_tip: "将备份文件或迁移二维码截图拖到此处，或 <em>点击上传</em>",
        support_desc: "支持列表",
        ga_auth_desc: '请在 App 内导出"迁移二维码"，将截图直接上传 (.png / .jpg)',
        ms_auth_desc: "Microsoft Authenticator",
        ms_auth_detail: "仅支持 Android 手机,导出以下3个文件后,同时选中上传即可导入",
        import_guide: "导入指南",
        batch_import_processing: "📦 批量导入处理中",
        batch_progress: "{processed} / {total} 任务已完成",
        decrypt_backup_title: "🔓 解密备份文件",
        detect_aegis: "探测到 Aegis 加密备份",
        detect_steam_mafile: "检测到 Steam .maFile 备份，将自动应用专有算法...",
        detect_proton_auth: "检测到 Proton Authenticator 加密备份",
        detect_proton_pass: "检测到 Proton Pass 加密备份 (.pgp)",
        detect_2fas: "检测到 2FAS Auth 加密备份",
        detect_ente: "检测到 Ente Auth 加密备份",
        detect_bitwarden_pass: "检测到 Bitwarden Pass 加密备份",
        detect_system: "检测到本系统加密备份",
        input_decrypt_pwd_label: "请输入该备份的解密密码：",
        input_decrypt_pwd_placeholder: "输入当时设置的导出密码",
        confirm_decrypt_import: "确认解密并导入",
        system_backup_format: "本系统备份",
        password_manager_format: "密码管理器",
        encrypted_backup_json: "加密备份 (.json)",
        plaintext_backup_json: "明文备份 (.json)",
        mobile_app_format: "移动端 2FA App",
        proton_auth: "Proton Auth",
        lastpass_auth: "LastPass Authenticator (.json)",
        fetching_accounts: "正在获取账号数据...",
        no_accounts_to_export: "没有可导出的账号",
        encrypting: "正在加密...",
        generating_file: "正在生成导出文件...",
        generating_qr: "正在生成二维码...",
        reading_backup: "正在读取备份文件...",
        uploading_processing: "正在上传并处理...",
        unsupported_format: "未能识别或不支持的文件格式。",
        unsupported_decrypt: "暂不支持解密来自",
        encrypted_backup_tail: "的加密备份文件。"
    };
    cc = {
        apps_review_title: "2FA APP 排行榜",
        apps_review_desc: "主流 2FA 软件评测与避坑指南",
        apps_review_table: {
            app_name: "APP 名称",
            platforms: "支持平台",
            website: "官方网站",
            pros: "特色功能",
            cons: "缺点与不足",
            security: "安全事故史",
            summary: "简评",
            rating: "推荐星级"
        },
        apps: {
            "2fas": {
                pros: "全开源、完全本地优先、支持 iCloud / Google Drive 强加密同步，安全性极高。",
                cons: "桌面端并非独立 App，必须依赖手机在线扫码配对浏览器插件使用，有些繁琐。",
                security: "无安全事故记录",
                summary: "安全社区口碑极佳的本地优先 2FA，但在 PC 端体验略显折腾。"
            },
            aegis: {
                pros: "完全开源、极高强度的本地加密库、异常强大的自定义与格式兼容导出功能。",
                cons: "仅支持 Android 端，缺乏原生的跨平台云同步或 iOS 版本。",
                security: "无安全事故记录",
                summary: "Android 平台极客与隐私倡导者的绝对首选，硬核且强大。"
            },
            ente: {
                pros: "完全开源、支持端到端加密云同步、提供全平台原生桌面端及网页版，UI精美。",
                cons: "由于所有数据依赖云同步，对纯“离线本地”原教旨主义者来说不够纯粹。",
                security: "无安全事故记录",
                summary: "近年来口碑狂飙的跨平台同步之王，Authy 最完美的开源接班人。"
            },
            proton: {
                pros: "与极度注重隐私的 Proton 生态深度结合，支持端到端加密同步。",
                cons: "本质上是密码管理器的一部分，可能存在生态绑定问题。",
                security: "无安全事故记录",
                summary: "Proton 生态用户的绝佳选择，安全隐私拉满。"
            },
            bitwarden: {
                pros: "开源免费、由著名的 Bitwarden 安全团队打造，体验流畅。",
                cons: "作为一个独立 APP，功能目前还相对基础（注：BW主密码管理器内也自带 2FA）。",
                security: "无安全事故记录",
                summary: "大厂背书的纯净好产品，适合追求极简与信任大厂商的用户。"
            },
            google: {
                pros: "极其轻量纯粹、开箱即用，支持极其方便的二维码批量导出功能，近期加入了云端同步支持。",
                cons: "闭源，虽然加入了云同步但早期无端到端加密（近期已改善），无官方桌面端。",
                security: "曾因其初步加入的云同步缺乏端到端加密被发愁，现已支持。",
                summary: "纯粹且受众极广的基础款，二维码批量导出功能是它的杀手锏。"
            },
            microsoft: {
                pros: "如果你是重度微软生态用户，它支持免密登录且合规性极佳。",
                cons: "体积极度臃肿，强制绑定微软账号，且绝对禁止以标准格式导出密钥（锁死生态），云备份不能跨 iOS/Android 平台通用。",
                security: "大量用户反馈换机恢复后所有数据清空，存在安全隐患。",
                summary: "为了单纯的 TOTP 而装它过于沉重，且“不准导出”的数据霸权令人反感（避坑）。"
            },
            freeotp: {
                pros: "由 Red Hat 维护的开源项目，注重纯粹与自由。",
                cons: "界面极其复古且停止维护已久，近乎“半废弃”状态。",
                security: "无安全事故记录",
                summary: "情怀满分的开源工具，但已不适合现代日常使用。"
            },
            authy: {
                pros: "早年支持云同步与多端设备的开创者，使用极其便利。",
                cons: "闭源、必须绑定手机号码、官方阻止用户自由导出密钥、桌面端已彻底下架。",
                security: "母公司 Twilio 曾遭受严重黑客攻击，泄露大量敏感数据。",
                summary: "曾经的王者，如今由于封闭协议和隐私风险，建议尽早逃离（避坑）。"
            },
            lastpass: {
                pros: "便于 LastPass 生态的用户直接一站式管理。",
                cons: "云端采用闭源架构，完全和 LastPass 解绑不够独立。",
                security: "LastPass 近年发生过轰动全球的脱裤级数据泄露事件。",
                summary: "由于 LastPass 本身的声誉危机，不建议将关键 2FA 交托于此（极度警告）。"
            },
            raivo: {
                pros: "曾是 iOS 端备受推崇的最强开源本地 2FA 应用。",
                cons: "最近被一家名为 Mobime 的不明空壳公司收购。",
                security: "收购后发生灾难性更新故障，大量用户所有本地种子被随机清空且至今无法恢复。",
                summary: "发生过极其恶劣的信任背叛与数据销毁事件，绝不可用（极度警告）。"
            }
        },
        qr_parser: "二维码解析",
        password_generator: "强密码生成",
        time_sync: "时间校准",
        totp_sandbox: "TOTP 沙盒",
        parse_success: "解析成功",
        invalid_uri: "无效的 OTP URI",
        secret_required: "密钥不能为空",
        service_required: "请填写服务商和账号",
        save_to_vault: "保存到我的账户",
        sync_success: "校准完成，偏差 {offset}ms",
        sync_failed: "无法连接服务器",
        select_chars: "请至少选择一种字符类型",
        title: "实用工具箱",
        desc: "生成密码、同步时间及解析二维码等实用工具集合。",
        totp_secret_title: "TOTP 密钥工具",
        totp_secret_desc: "随机生成密钥，支持 Base32 格式转换与校验",
        password_gen_title: "密码生成器",
        password_gen_desc: "生成高强度随机密码，支持自定义长度和字符类型",
        time_sync_title: "时间校准器",
        time_sync_desc: "精准检测本地时间与服务器时间的偏差",
        qr_parser_title: "二维码解析器",
        qr_parser_desc: "识别图片中的二维码内容，提取 OTP 链接",
        length: "长度",
        regenerate: "重新生成",
        select_one_char_type: "请至少选择一种字符类型",
        password_copied: "密码已复制",
        qr_result: "解析结果",
        qr_parsed: "二维码解析成功",
        local_time: "本地设备时间",
        server_time: "服务器时间 (估算)",
        time_offset: "时间偏差",
        network_latency: "网络延迟",
        check_now: "立即检测",
        sync_completed: "校准完成，偏差 {offset}ms",
        secret_config: "密钥配置",
        basic_info: "基础信息",
        preview: "结果预览",
        refresh_after: "后刷新",
        advanced_settings: "高级设置 (算法/位数/步长)",
        reset_time: "重置",
        prev_period: "上个周期",
        next_period: "下个周期",
        scanner_camera: "摄像头扫描",
        scanner_image: "图片识别",
        camera_click_to_open: "点击开启摄像头",
        camera_open: "开启摄像头",
        camera_stop: "停止扫描",
        image_placeholder: "点击选择或拖拽二维码图片",
        camera_unsupported: "您的浏览器不支持摄像头功能",
        camera_access_denied: "无法访问摄像头，请检查权限设置",
        qr_not_recognized: "未能从图片中识别出有效的二维码",
        sync_normal: "时间同步正常",
        sync_normal_desc: "本地时间与服务器误差极小，不影响 2FA 验证。",
        sync_warning: "存在微小偏差",
        sync_warning_desc: "建议校准本地时间，但通常仍可使用。",
        sync_error: "时间偏差过大",
        sync_error_desc: "严重偏差！2FA 验证码将失效，请务必校准设备时间。",
        sync_offline: "使用智能回退缓存",
        sync_offline_desc: "当处于离线模式，目前使用断网前的时间偏差缓存推算真实时间。",
        secret_empty: "密钥不能为空",
        fill_info: "请填写服务商和账号",
        current_offset: "当前偏差",
        totp_hex: "Hex (十六进制)",
        totp_config_preview: "配置参数以生成预览",
        totp_algorithm: "算法",
        totp_algo_sha1: "SHA1",
        totp_digits: "位数",
        totp_period: "周期",
        totp_scan_qr_title: "扫描二维码",
        health_check_title: "系统安全体检",
        health_check_desc: "检查服务器核心环境安全配置并给出漏洞修复建议"
    };
    lc = {
        session_expired: "登录状态已失效，请重新登录",
        subtitle: "一个十分安全的 2FA 服务管理工具",
        login: "登录",
        logout_success: "已安全退出",
        logout_confirm: "您确定要退出当前登录吗？",
        fetch_providers_failed: "获取身份提供商列表失败，请稍后重试",
        oauth_failed: "获取授权链接失败：提供商未配置或失效",
        oauth_network_error: "获取授权状态遭遇网络异常",
        login_with: "通过 {provider} 授权登录",
        privacy_title: "安全隐私提示",
        privacy_desc: "系统基于 OAuth 2.0 协议验证身份，绝不会获取、记录或传输您的密码信息。",
        ext_auth_success_title: "浏览器扩展授权成功",
        ext_auth_success_desc: "请点击浏览器右上角的扩展图标继续设置密码。",
        passkey_login: "通过通行密钥登录",
        passkey_not_supported: "您的浏览器或设备不支持通行密钥",
        secure_login_in_progress: "正在安全登录中",
        secure_login_sub: "请稍候，系统正在与 {provider} 交换安全凭证...",
        auth_failed_title: "授权失败",
        back_to_login: "返回登录页",
        default_provider: "身份提供商",
        oauth_declined: "您拒绝了 {provider} 的授权请求",
        telegram_missing_hash: "Telegram 登录缺少签名参数",
        missing_auth_params: "URL 缺少必要的授权凭证参数",
        state_mismatch: "安全警告：State 校验失败，请求可能被篡改",
        login_rejected: "登录验证被后端拒绝",
        network_abnormal: "网络请求异常，请稍后再试",
        web3_login: "通过 Web3 钱包登录",
        web3_qr_title: "WalletConnect 扫码登录",
        web3_auth_flow: "Web3 钱包安全登录",
        web3_scan_tip: "请使用 MetaMask、Trust Wallet 等兼容 WalletConnect 的 APP 扫描此二维码进行授权",
        step_connect: "连接钱包",
        step_sign: "签名确认",
        step_verify: "验证登录",
        web3_status_preparing: "准备建立 WebSocket 加密信道...",
        web3_status_connected: "已连接！请返回钱包完成签名挑战",
        web3_status_verifying: "正在同步签名数据至后端...",
        web3_action_connect: "前往钱包授权",
        web3_action_sign: "唤起钱包确认签名",
        web3_action_verifying: "正在验证身份...",
        web3_fallback_tip: "若跳转失败，请手动复制链接并在钱包中打开：",
        web3_notify_signature: "连接成功，返回钱包完成【签名确认】",
        web3_return_to_wallet: "请返回 {wallet} 进行签名",
        web3_reopen_wallet: "重新唤起 {wallet}",
        web3_return_to_system_wallet: "请返回系统钱包完成签名",
        web3_try_system_reopen: "尝试系统唤醒"
    };
    uc = {
        not_supported: "您的浏览器不支持摄像头功能",
        no_access: "无法访问摄像头，请检查权限设置",
        no_qr_found: "未能从图片中识别出有效的二维码"
    };
    dc = {
        offline: "当前处于离线模式，无法进行此操作",
        session_expired: "会话已过期，请重新登录",
        unauthorized: "未授权的访问",
        forbidden: "禁止访问",
        server_error: "服务器异常",
        request_failed: "请求失败",
        network_error: "网络请求异常",
        account_not_found: "未找到该账号",
        account_exists: "账号已存在",
        invalid_secret_format: "密钥格式无效（必须为 Base32，至少 16 个字符）",
        missing_service_account: "服务商和账号名称为必填项",
        no_account_ids: "未提供账号 ID",
        export_type_invalid: "无效的导出类型",
        export_password_length: "导出密码至少需要 6 个字符",
        missing_content_type: "内容和类型不能为空",
        import_password_required: "加密导入需要密码",
        parse_failed: "解析失败，请检查文件格式或密码是否正确",
        provider_not_found: "未找到提供商",
        missing_fields: "缺少必填字段",
        backup_password_length: "自动备份密码至少需要 6 个字符",
        backup_password_required: "自动备份密码为必填项（至少 6 个字符）",
        manual_backup_password_needed: "使用自动密码进行手动备份要求先配置好自动备份密码。",
        filename_required: "文件名为必填项",
        no_session: "未授权：缺少会话 cookie",
        csrf_mismatch: "请求被拒绝：CSRF token 不匹配",
        token_expired: "未授权：Token 已过期或无效",
        oauth_state_invalid: "无效或缺失的 OAuth state 参数。安全校验失败。",
        oauth_code_missing: "缺少 OAuth code 参数",
        not_whitelisted: "未配置访问白名单。拒绝登录。",
        unauthorized_user: "未授权的用户，拒绝登录！",
        oauth_token_revoked: "存储源授权已失效，请在下方点击配置图标重新授权。",
        connection_failed: "连接失败",
        backup_failed: "备份失败",
        download_failed: "下载失败",
        delete_failed: "删除失败",
        oauth_config_incomplete: "OAuth 配置不完整",
        oauth_api_error: "OAuth API 错误",
        oauth_token_exchange_failed: "OAuth token 交换失败",
        telegram_missing_bot_name: "尚未配置 Telegram Bot Name",
        telegram_missing_query: "Telegram 提供商需要完整的查询参数，不仅是 code",
        telegram_missing_bot_token: "尚未配置 Telegram Bot Token",
        telegram_missing_hash: "缺少哈希签名",
        telegram_signature_failed: "Telegram 签名验证失败",
        telegram_login_expired: "Telegram 登录数据已过期",
        telegram_config_incomplete: "Telegram 配置不完整 (缺少 Token 或 Chat ID)",
        telegram_db_missing: "缺少数据库连接或 Provider ID",
        telegram_api_error: "Telegram API 错误",
        telegram_upload_failed: "Telegram 上传失败",
        telegram_download_failed: "Telegram 下载失败",
        file_not_found_in_history: "在历史记录中找不到此文件",
        telegram_file_path_missing: "Telegram 未返回文件路径",
        invalid_emergency_verification: "验证失败！请核对 PDF 文件中密钥的最后 4 位",
        s3_config_incomplete: "S3 配置不完整",
        s3_api_error: "S3 API 错误",
        s3_list_failed: "获取 S3 对象列表失败",
        s3_upload_failed: "S3 上传失败",
        s3_download_failed: "S3 下载失败",
        s3_delete_failed: "S3 删除失败",
        webdav_config_incomplete: "WebDAV 配置不完整",
        webdav_upload_failed: "WebDAV 备选方案上传失败",
        webdav_download_redirect_failed: "WebDAV 重定向请求失败",
        webdav_download_failed: "WebDAV 备选方案下载失败",
        webdav_delete_failed: "WebDAV 备选方案删除失败",
        unsupported_provider: "不支持的提供商",
        webauthn_challenge_missing: "身份验证挑战已过期，请刷新页面重试",
        webauthn_registration_failed: "通行密钥注册失败",
        webauthn_login_failed: "通行密钥登录失败",
        passkey_not_found: "未找到对应的通行密钥凭证",
        email_config_incomplete: "邮箱备份配置不完整 (缺少 SMTP 服务器、账号或收件人)",
        email_db_missing: "缺少数据库连接或 Provider ID",
        email_send_failed: "邮件发送失败",
        email_send_failed_via_relay: "通过中继发送邮件失败",
        email_download_not_supported: "邮件备份不支持直接下载，请从邮箱附件中手动获取备份文件",
        smtp_greeting_failed: "SMTP: 服务器问候失败",
        smtp_ehlo_failed: "SMTP: EHLO 指令失败",
        smtp_starttls_ready_failed: "SMTP: STARTTLS 升级失败",
        smtp_ehlo_after_tls_failed: "SMTP: TLS 握手后 EHLO 失败",
        smtp_auth_prompt_user_failed: "SMTP: 等待输入用户名失败",
        smtp_auth_prompt_pass_failed: "SMTP: 等待输入密码失败",
        smtp_auth_success_failed: "SMTP: 身份验证失败 (用户名或授权码无效)",
        smtp_mail_from_failed: "SMTP: 发件人指令失败",
        smtp_rcpt_to_failed: "SMTP: 收件人指令失败",
        smtp_data_ready_failed: "SMTP: 数据传输指令失败",
        smtp_message_accepted_failed: "SMTP: 邮件发送提交失败",
        smtp_connection_closed: "SMTP: 连接被意外关闭",
        health_check_failed: "环境配置漏洞警告，系统已被锁定！"
    };
    _c = {
        title: "配置安全未达标",
        subtitle: "我们检测到当前环境配置存在高危风险或未完成初始化，为了保护您的数据安全，已禁止系统访问。",
        passed_title: "体检通过",
        passed_subtitle: "太棒了！您的 NodeAuth 安全防御体系处于最佳状态。",
        go_to_login: "前往登录",
        how_to_fix: "如何修复？",
        generate_new: "重新生成",
        view_docs: "查看相关配置文档",
        missing_fields: "缺失以下环境变量：",
        passed_checks_title: "检测通过项",
        passed_checks: {
            encryption_key_passed: "ENCRYPTION_KEY 长度达标",
            jwt_secret_passed: "JWT_SECRET 长度达标",
            oauth_allow_all_passed: "全局放行已被禁止 (防止任意人员登入)",
            allowed_users_passed: "系统已配置有效的管理员邮箱白名单",
            oauth_provider_configured: "系统已正确配置至少一套 OAuth 第三方登录",
            license_passed: "NODEAUTH_LICENSE 授权已激活"
        },
        issues: {
            encryption_key_too_short: {
                title: "核心加密密钥合规性错误 (ENCRYPTION_KEY)",
                desc: "您当前的环境变量 ENCRYPTION_KEY 为空或长度不足 32 位！这把钥匙用于加密数据库内的所有验证器种子，增加复杂度避免被暴力破解。"
            },
            jwt_secret_too_short: {
                title: "会话签名密钥脆弱 (JWT_SECRET)",
                desc: "您当前的环境变量 JWT_SECRET 长度不足 32 位，增加复杂度防止黑客伪造身份凭证直接登入系统。"
            },
            oauth_allow_all_enabled: {
                title: "致命警告：开启了全局放行访问",
                desc: "您当前配置了 OAUTH_ALLOW_ALL=true。这不是演习，此时任何人进入主页都能直接操控您的验证器数据！"
            },
            allowed_users_empty: {
                title: "登录白名单为空",
                desc: "系统处于锁定保护中，但您没有配置 OAUTH_ALLOWED_USERS。此时没有任何人能够登录本系统。"
            },
            github_config_incomplete: {
                title: "GitHub 登录配置不完整",
                desc: "GitHub OAuth 配置参数缺失。"
            },
            telegram_config_incomplete: {
                title: "Telegram 登录配置不完整",
                desc: "Telegram OAuth 配置参数缺失。"
            },
            google_config_incomplete: {
                title: "Google 登录配置不完整",
                desc: "Google OAuth 配置参数缺失。"
            },
            nodeloc_config_incomplete: {
                title: "NodeLoc 登录配置不完整",
                desc: "NodeLoc OAuth 配置参数缺失。"
            },
            gitee_config_incomplete: {
                title: "Gitee 登录配置不完整",
                desc: "Gitee OAuth 配置参数缺失。"
            },
            cloudflare_config_incomplete: {
                title: "Cloudflare Access 配置不完整",
                desc: "Cloudflare Access OAuth 配置参数缺失。"
            },
            no_provider_configured: {
                title: "未配置任何登录方式",
                desc: "您必须至少配置一种合法的 OAuth2 登录方式（如 GitHub、Telegram）才能使用系统。"
            },
            license_missing: {
                title: "系统未激活 (NODEAUTH_LICENSE)",
                desc: "您尚未配置授权许可证，前往 https://license.nextmatrix.app/ 获取，然后根据不同部署方式填入，将其填入 NODEAUTH_LICENSE 。"
            },
            license_domain_mismatch: {
                title: "授权域名不匹配",
                desc: "检测到当前运行域名与 License 中绑定的域名不符。"
            },
            license_expired: {
                title: "授权许可证已过期",
                desc: "您的授权许可证已超过有效期。"
            },
            license_invalid_signature: {
                title: "授权签名校验失败",
                desc: "License 签名无效，可能已被恶意篡改。"
            },
            license_invalid_format: {
                title: "授权许可证格式非法",
                desc: "检测到 License 字符串格式错误，请确保填入的是授权中心生成的完整原始 Base64 字符串。"
            },
            license_product_mismatch: {
                title: "授权产品线不匹配",
                desc: "检测到您使用的授权凭证归属于其他产品线（如 NodePass），无法用于激活 NodeAuth 自建服务。"
            },
            license_invalid: {
                title: "授权校验未通过",
                desc: "当前的许可证无法通过系统校验，请检查是否填错或过期。"
            }
        },
        suggestions: {
            suggestion_deploy_by_worker: "Worker 一键部署: 前往 Cloudflare 后台 -> Workers 和 Pages -> nodeauth -> 设置 -> 变量和机密",
            suggestion_deploy_by_gitaction: "Github Action 部署: 前往 Fork 仓库 -> Settings -> Secrets and variables -> Actions",
            suggestion_deploy_by_docker: "Docker Compose 部署: 修改 docker-compose.yml -> environment",
            encryption_key_suggestion: "请复制下方为您预生成的高强度随机密钥，根据不同部署方式填入，将其填入 ENCRYPTION_KEY 。",
            jwt_secret_suggestion: "请复制下方为您预生成的高强度随机密钥，根据不同部署方式填入，将其填入 JWT_SECRET 。",
            oauth_allow_all_suggestion: "根据不同部署方式，将 OAUTH_ALLOW_ALL 删除将其值修改为 false。",
            allowed_users_suggestion: "根据不同部署方式，填入 OAUTH_ALLOWED_USERS ",
            github_config_suggestion: "根据不同部署方式，填入 OAUTH_GITHUB_CLIENT_ID、OAUTH_GITHUB_CLIENT_SECRET、OAUTH_GITHUB_REDIRECT_URI ",
            telegram_config_suggestion: "请在 BotFather 检查机器人配置，确保信息填全，根据不同部署方式，填入 OAUTH_TELEGRAM_BOT_NAME、OAUTH_TELEGRAM_BOT_TOKEN、OAUTH_TELEGRAM_REDIRECT_URI",
            google_config_suggestion: "请前往 Google Cloud Console 检查凭据配置，根据不同部署方式，填入 OAUTH_GOOGLE_CLIENT_ID、OAUTH_GOOGLE_CLIENT_SECRET、OAUTH_GOOGLE_REDIRECT_URI",
            nodeloc_config_suggestion: "请前往 NodeLoc 面板检查您的开发者凭据，根据不同部署方式，填入 OAUTH_NODELOC_CLIENT_ID、OAUTH_NODELOC_CLIENT_SECRET、OAUTH_NODELOC_REDIRECT_URI 填入",
            gitee_config_suggestion: "请核对 Gitee 开发者凭据，，根据不同部署方式，填入 OAUTH_GITEE_CLIENT_ID、OAUTH_GITEE_CLIENT_SECRET、OAUTH_GITEE_REDIRECT_URI 填入",
            cloudflare_config_suggestion: "需要四位一体的参数：Client ID, Secret, Org Domain, Redirect URI，根据不同部署方式，填入  OAUTH_CLOUDFLARE_CLIENT_ID、OAUTH_CLOUDFLARE_CLIENT_SECRET、OAUTH_CLOUDFLARE_REDIRECT_URI 填入",
            no_provider_suggestion: "阅读NodeAuth Worker 的 README，挑选最适合您且配置最简单的一种登录方式，按照其说明获取 Client ID 与 Secret 并在云端配置。",
            apply_license: "请点击下方按钮前往授权中心，系统会自动识别您的域名。完成激活后，请将生成的许可证填入环境变量 NODEAUTH_LICENSE。",
            rebind_license: "请确定并在授权中心重新绑定您的部署域名，确保其与 window.location.hostname 完全一致。",
            renew_license: "您的授权已过期，请前往中心进行续费或重新申领。",
            license_suggestion: "请点击下方按钮前往授权中心，系统会自动识别您的域名。完成激活后，请将生成的许可证填入环境变量 NODEAUTH_LICENSE。"
        },
        apply_license_btn: "获取授权许可",
        copy_unsupported: "您的浏览器不支持自动复制，请手动选中复制。",
        copy_success: "安全密钥已复制到剪贴板",
        connection_failed: "无法连接到服务端进行安全校验"
    };
    pc = {
        management: "通行密钥管理",
        passkey_title: "通行密钥",
        passkey_desc: "通过生物识别（如指纹或面容）实现无密码登录，为您提供更安全、更快速的账户访问体验。",
        passkey_list: "已绑定的通行密钥",
        add_passkey: "添加",
        no_passkeys: "您尚未绑定任何通行密钥",
        credential_name: "设备名称",
        created_at: "绑定时间",
        last_used: "最后使用",
        delete_confirm: "确定要移除这个通行密钥吗？移除后您将无法使用该设备直接登录。",
        add_dialog_title: "添加新的通行密钥",
        add_dialog_tip: "建议为您的设备起一个容易辨识的名称（如：我的 iPhone 15）。",
        default_name: "我的新设备",
        registering: "正在与硬件通信...",
        register_success: "通行密钥绑定成功！",
        name_required: "名称不能为空"
    };
    fc = {
        emergency_title: "加密密钥 ENCRYPTION_KEY 备份",
        emergency_subtitle: "系统初始化成功。为了您的数据安全，必须对加密密钥进行物理备份。",
        encryption_key_label: "核心加密密钥",
        importance_title: "为什么很重要？",
        importance_desc: "本系统采用零知识加密。核心加密密钥是解密所有令牌的唯一凭证。若服务器环境变量丢失，此密钥是找回数据的唯一途径。",
        save_instruction: "请在该页面下载 PDF 核心密钥，并将其存放在安全的地方（如邮箱、网盘或打印后保存）。",
        download_pdf: "第一步：下载 PDF 核心密钥",
        download_pdf_btn: "下载 核心密钥 PDF 文档",
        verify_title: "第二步：验证并激活",
        verify_desc: "请打开您刚刚下载的 PDF 文件，填写核心密钥的最后 4 位。",
        verify_placeholder: "最后 4 位",
        verify_btn: "马上验证",
        invalid_verification: "验证失败。请核对 PDF 中的密钥最后 4 位。",
        confirm_success: "核心密钥备份已完成，欢迎使用 NodeAuth！",
        pdf_filename: "NodeAuth_Worker_核心密钥备份",
        pdf_header: "NodeAuth 核心密钥备份",
        pdf_self_custody: "为什么不能丢失？",
        pdf_self_custody_desc: "NodeAuth 是一个完全自托管的系统。我们不存储您的主密码或加密密钥。这意味着如果您丢失了此密钥，您的所有数据将永久锁定，无法恢复。",
        pdf_info_title: "系统信息",
        pdf_server_url: "服务器地址: ",
        pdf_admin_email: "管理员邮箱: ",
        pdf_gen_date: "生成日期: ",
        pdf_key_title: "核心加密密钥 (ENCRYPTION_KEY)",
        pdf_license_title: "系统授权许可 (NODEAUTH_LICENSE)",
        pdf_license_warning: "警告：此许可是您的系统合法使用凭证，在重新部署或数据迁移时遗失将导致无法授权。",
        pdf_usage_title: "如何使用?",
        pdf_usage_desc: "如果您的服务器环境变量丢失，请在重新部署时将核心密钥和授权许可，填入环境变量 ENCRYPTION_KEY、NODEAUTH_LICENSE 即可恢复数据。",
        pdf_warning: "警告：切勿遗失此密钥，这是恢复您数据的唯一途径。",
        pdf_footer: "NodeAuth  A Secure 2FA Management Tool"
    };
    mc = {
        light: "浅色模式",
        dark: "深色模式",
        auto: "跟随系统"
    };
    gc = {
        title: "系统环境变量异常",
        subtitle: "无法解密账号数据，系统已进入保护模式",
        alert_title: "数据保护已激活",
        alert_desc: "检测到服务端 ENCRYPTION_KEY 配置与历史数据不匹配。为防止旧数据被意外覆盖，系统已禁止一切验证码生成及修改操作。",
        guide_title: "自救修复指南",
        has_pdf_title: "拥有 Recovery Kit PDF：",
        has_pdf_desc: "请找出初始安装时保存的 PDF 文件，将其中的 ENCRYPTION_KEY 重新填入环境变量并重启服务即可完美恢复。",
        lost_pdf_title: "丢失 Recovery Kit PDF：",
        lost_pdf_desc: "如果原件丢失，请参考灾难恢复文档获取更多恢复路径。",
        btn_guide: "查看灾难恢复指南",
        link_recovery: "https://wiki.nodeauth.io/recovery/"
    };
    hc = {
        common: Ji,
        pwa: Zi,
        search: ec,
        menu: tc,
        about: ac,
        vault: nc,
        settings: rc,
        security: oc,
        backup: sc,
        migration: ic,
        tools: cc,
        auth: lc,
        camera: uc,
        api_errors: dc,
        healthCheck: _c,
        passkey: pc,
        emergency: fc,
        theme: mc,
        decryption_error: gc
    };
    yc = {
        confirm: "Confirm",
        cancel: "Cancel",
        setup: "Setup",
        disable: "Disable",
        tip: "Tip",
        success: "Success",
        error: "Error",
        save: "Save",
        delete: "Delete",
        edit: "Edit",
        add: "Add",
        close: "Close",
        back: "Back",
        prev: "Prev",
        next: "Next",
        copy: "Copy",
        refresh: "Refresh",
        loading_failed: "Component loading failed, please check your network connection",
        copy_success: "Copy success",
        copy_fail: "Copy failed",
        offline_mode: "Network disconnected, the application is currently in offline cache mode",
        loading_data: "Fetching data, please wait...",
        resource_loading: "Loading resources...",
        data_security: "Data Security",
        warning: "Warning",
        uncategorized: "Uncategorized",
        all: "All",
        encrypted: "Encrypted",
        plaintext: "Plaintext",
        remove: "Remove",
        other: "Other",
        no_data: "No Data Found",
        understand: "Understand",
        offline_tag: "Offline",
        network_error_tag: "Network Error",
        enabled: "Enabled",
        disabled: "Disabled",
        copied: "Copied"
    };
    bc = {
        install: "Install App",
        install_desc: "Install NodeAuth on your device for quick access and offline capability",
        already_installed: "Installed",
        update_available: "Update Available",
        update_ready: "A new version of NodeAuth is ready. Please click the button below to complete the update.",
        pwa_refresh: "Update Now",
        update_success: "Update Successful",
        offline_feature_error_title: "Network Required for Initial Use",
        offline_feature_error_desc: "This advanced feature requires a network connection to download its necessary components for the first time. Please connect to the internet and try again."
    };
    vc = {
        placeholder: "Search service, account, or category...",
        no_matching_accounts: "No matching accounts found",
        selected_items: "Selected {count} items",
        select_all_loaded: "Select all loaded"
    };
    wc = {
        vault: "Vault List",
        add: "Add Account",
        backup: "Cloud Backup",
        migration: "Migration",
        tools: "Toolbox",
        passkey: "Passkey",
        security: "Security",
        settings: "Settings",
        appearance: "Appearance",
        language: "Language",
        theme: "Theme Mode",
        about: "About",
        logout: "Sign Out",
        mobile: {
            vault: "Vault",
            data: "Data",
            tools: "Tools",
            settings: "Settings"
        }
    };
    kc = {
        title: "About",
        version: "Version",
        commit: "Commit Hash",
        platform: "Platform",
        tagline: "A Secure 2FA Management Tool",
        open_source_github: "GitHub",
        documentation: "Wiki"
    };
    Ec = {
        go_add_vault: "Go to Add Account",
        loading_more: "Loading more...",
        no_more_accounts: "No more accounts",
        reorder_offline_disabled: "Sorting is not supported in offline mode",
        edit_account: "Edit Account",
        service_name: "Service Name (e.g., Google, GitHub)",
        account_identifier: "Account Identifier (e.g., Email)",
        category_optional: "Category (Optional)",
        empty_vault: "Empty here, go add your first 2FA account!",
        export_account: "Export",
        add_account: "Manual",
        add_scan: "Scan QR Code",
        add_mode_camera: "Camera",
        add_mode_image: "Image",
        service: "Service",
        account: "Account",
        secret: "Secret",
        category: "Category",
        delete_confirm: "Are you sure you want to delete {service}?",
        hard_delete_confirm: "Are you sure you want to completely delete {service}? This operation cannot be undone!",
        delete_success: "Account deleted",
        delete_batch_confirm: "Are you sure you want to delete {count} selected account(s)?",
        delete_batch_success: "Successfully deleted {count} account(s)",
        copy_failed: "Copy failed. Your browser might disable clipboard operations.",
        qr_invalid: "Invalid QR code format. Please scan a valid OTP QR code.",
        add_success: "Account added successfully",
        update_success: "Account details updated",
        not_generated_yet: "Token has not been generated yet, please wait.",
        duplicate_confirm: "An account might already exist. Continue adding?",
        generate_fail: "Invalid OTP URI",
        add_account_tip: "Support adding accounts via camera scan, image recognition, or manual input.",
        invalid_qr_format: "Invalid QR code format, please scan a valid OTP QR code.",
        service_label: "Service",
        unknown_service: "Unknown Service",
        account_label: "Account",
        unnamed_account: "Unnamed Account",
        param_label: "Params",
        digits_suffix: " digits",
        period_suffix: "s",
        confirm_add_title: "Parsed successfully, confirm add?",
        input_service_placeholder: "Enter service name",
        input_account_placeholder: "Enter account or email",
        input_secret_label: "Secret Key (Base32)",
        input_secret_placeholder: "Enter a secret key of 16+ characters",
        generate_random_secret: "Randomly generate secret",
        digits_label: "Digits",
        digits_5: "5 Digits",
        digits_6: "6 Digits",
        digits_8: "8 Digits",
        period_label: "Period",
        period_30s: "30 Seconds",
        period_60s: "60 Seconds",
        algorithm_label: "Algorithm",
        counter_label: "Counter",
        algo_sha1: "SHA1 (Default)",
        algo_steam: "SHA1",
        otp_type_label: "Token Type",
        otp_type_totp: "TOTP (Time-based)",
        otp_type_hotp: "HOTP (Counter-based)",
        otp_type_steam: "Steam Guard",
        otp_type_blizzard: "Battle.net (Blizzard Authenticator)",
        input_category_placeholder: "e.g., Work, Personal",
        confirm_add_btn: "Confirm Add",
        require_secret: "Please enter a secret key",
        secret_min_length: "Secret length is usually at least 16 chars",
        secret_invalid_char: "Contains invalid characters (A-Z, 2-7 only)",
        require_service: "Please enter service name",
        require_account: "Please enter account identifier",
        export_qr_tip: "Scan the QR code with any 2FA app to add this account",
        hide_secret: "Hide",
        show_secret: "Show",
        copy_secret: "Copy Secret",
        copy_otp_url: "Copy OTPAuth URL",
        total_count: "Total {count} accounts",
        filtered_count: 'Total {count} accounts in "{category}"',
        sort_updated: "Account order updated",
        sort_by: "Sort By",
        sort_name: "Name (A-Z)",
        sort_newest: "Recently Added",
        offline_pending_sync: "Offline Mode: {count} changes pending sync",
        pending_sync_tip: "Changes to this account are pending cloud sync",
        conflict_detected_tip: "Conflict detected! Click to resolve",
        conflict_notice: "Other device updated this item. Keep local?",
        force_sync: "Force Sync",
        discard_local: "Discard",
        conflict_force_applied: "Force sync triggered",
        conflict_discarded: "Local changes discarded",
        batch_import_entry_title: "Batch Import from other Apps",
        batch_import_entry_desc: "Support migrating from 20+ apps directly",
        trash: "Trash Bin",
        restore: "Restore",
        restore_success: "Account restored successfully!",
        hard_delete: "Erase Permanently",
        increment: "Manual Refresh Counter",
        increment_success: "Counter incremented successfully",
        increment_failed: "Refresh failed",
        increment_offline_queued: "Queued for sync (offline)",
        blizzard_net_restore_desc: "Fill in the information below to fetch token from official Battle.net servers",
        serial_number: "Serial Number",
        restore_code: "Restore Code",
        serial_placeholder: "e.g., KR123456789012",
        restore_code_placeholder: "e.g., XPR7VMY0YX",
        sso_token_label: "ST Token",
        sso_token_placeholder: "e.g., KR-2a5c***aed7c-1504667632",
        sso_token_hint: 'Visit <a href="https://account.battle.net/login/en/?ref=localhost" target="_blank">https://account.battle.net/login/en/?ref=localhost</a>, after successful login, copy the string after ?ST= from the address bar. Note: Token usually expires in 2 minutes.',
        get_method: "How to get",
        restoring: "Syncing with Blizzard servers...",
        restore_failed: "Sync failed. Please check if ST Token is expired or incorrect",
        blizzard_fields_required: "Please fill in Serial, Restore Code and ST Token"
    };
    Ac = {
        appearance_desc: "Personalize your interface style, language and layout display.",
        theme_desc: "Choose the visual style that suits you",
        language_desc: "Select your preferred interface language",
        display_layout: "List Layout",
        layout_desc: "Choose the list layout that suits you",
        layout_standard: "Standard Layout",
        layout_compact: "Compact Layout",
        language_changed: "Language changed"
    };
    Tc = {
        title: "Security Settings",
        ghost_mode: "Ghost Mode",
        ghost_mode_desc: "Hides sensitive codes and applies a blur overlay when the app is backgrounded.",
        ghost_mode_toggle: "Enable Ghost Mode",
        ghost_mode_active: "Ghost Mode Active",
        ghost_mode_inactive: "Ghost Mode Disabled",
        offline_mode: "Offline Mode",
        offline_mode_desc: "Enable to physically block all network requests; app runs solely on local synced cache.",
        offline_mode_active: "Offline Mode Active",
        offline_mode_inactive: "Offline Mode Inactive",
        offline_check_title: "Offline Readiness Check",
        ready_label: "Ready",
        offline_check_desc: "Verifying local secure vault environment...",
        offline_incomplete_msg: "Some resources are not yet cached. Please download the missing resources.",
        offline_complete_msg: "Verification complete! Local environment is 100% ready for offline operation.",
        check_accounts: "Account Data",
        offline_trash_blocked_title: "Trash Mode",
        offline_trash_blocked_msg: "You must turn off Trash Mode before enabling Offline Mode.",
        offline_trash_enable_blocked_msg: "Trash Mode cannot be enabled in Offline Mode.",
        offline_network_blocked: "Network disconnected. Deletion is disabled to ensure data integrity. Please try again when online.",
        offline_network_restore_blocked: "Network disconnected. Restore is disabled to ensure data integrity. Please try again when online.",
        go_to_trash_settings: "Turn Off Trash Mode",
        check_components: "Core Components",
        check_engine: "Security Engine",
        check_assets: "Static Assets",
        check_sync: "Sync Status",
        download_offline: "Download Offline Resources",
        downloading: "Downloading resources...",
        confirm_enable_offline: "Confirm Enable Offline Mode",
        sync_success: "Offline resources synced successfully",
        sync_partial: "Resources downloaded but some checks failed. Please try downloading again.",
        sync_failed: "Sync failed",
        auth_missing: "Local security authorization has expired. Please log in again to ensure this device has offline storage capability.",
        vault_unreachable: "Unable to reach account API. Please check your network and try again.",
        insecure_context_blocked: "Insecure context detected. Browser has disabled offline cache (HTTPS or localhost required).",
        clipboard_cleared: "Clipboard cleared for security reasons",
        clipboard_wipe_failed: "System restriction: unable to auto-clear clipboard. Please clear it manually.",
        devices: "Login Device Management",
        devices_desc: "View and manage all logged in devices.",
        current_device: "Current Device",
        session_created_at: "Registered at",
        session_secure: "Securely Encrypted Session",
        sign_out_all_others: "Sign out all other devices",
        pair_mobile_app: "Authorize Pairing",
        pair_mobile_app_desc: "Authorize devices to access the private node and establish an end-to-end encrypted data sync link.",
        pair_mobile_modal_title: "Authorize Pairing",
        pair_pin_title: "Pairing PIN Code",
        pair_expired: "Expired",
        pair_expire_in: " (Expires in {time})",
        pair_pin_hint: "Enter this 6-digit PIN on your phone after scanning",
        pair_pin_hint_short: "Enter on phone after scanning",
        qr_expired_hint: "QR Code Expired",
        qr_click_refresh: "Tap to regenerate",
        pair_step_1: "Open the NodeAuth app on your phone and tap 'Data' in the bottom navigation.",
        pair_step_2: "Tap 'BYOS Mode' and scan the QR code above.",
        pair_step_3: "Enter the 6-digit PIN above to complete pairing.",
        pair_e2ee_notice: "End-to-End Encryption Protected: Without the 6-digit PIN, this QR code cannot be decrypted even if leaked.",
        pair_refresh: "Refresh",
        pair_init_failed: "Failed to generate pairing QR code",
        pair_success_title: "Pairing Successful!",
        pair_success_desc: "Successfully connected to your mobile device",
        salt_not_found: "Master device salt not found, please re-login and try again",
        confirm_remove_device: "Remove Device",
        confirm_remove_device_desc: "Are you sure you want to force sign out the device '{device}'? You will need to log in again on that device.",
        confirm_signout_all_desc: "Are you sure you want to sign out all other active sessions except the current one? This is a sensitive operation.",
        cannot_remove_current: "You cannot remove the device you are currently using",
        remove: "Remove",
        pin_lock: "App Security Lock (6-digit PIN)",
        pin_lock_desc: "Requires a 6-digit PIN verification on app startup or return from background.",
        pin_settings: "App Security Lock (PIN)",
        pin_settings_desc: "Manage 6-digit PIN and biometrics",
        locked_active: "Protected",
        setup_pin_title: "Setup Security PIN",
        setup_pin_tip: "Set a 6-digit numeric PIN. If forgotten, you must reset the app and re-sync.",
        biometric_unlock: "Biometric Quick Unlock",
        biometric_unlock_desc: "Allow Fingerprint or FaceID to unlock the vault quickly.",
        biometric_prf_unsupported: "Current hardware/OS does not support",
        app_locked: "APP Locked",
        enter_pin_to_unlock: "Enter 6-digit PIN to unlock",
        forgot_pin: "Forgot PIN?",
        unlocked: "Unlocked successfully",
        reset_confirm_title: "Confirm App Reset?",
        reset_confirm_message: "Resetting will clear all local data. You will need to log in again and sync from the server.",
        unknown_device: "Unknown Device",
        disable_pin_title: "Verify Identity to Disable Security Lock",
        disable_pin_tip: "For security reasons, disabling the lock requires verifying your current 6-digit PIN.",
        confirm_disable: "Confirm Disable",
        pin_setup_success: "PIN Lock enabled",
        pin_disable_success: "Security lock successfully disabled",
        pin_verify_failed: "PIN verification failed, please try again",
        biometric_enabled: "Biometric unlock enabled",
        biometric_disabled: "Biometric unlock disabled",
        biometric_hardware_unsupported_title: "Hardware Compatibility Limited",
        biometric_hardware_unsupported_msg: "Your device supports Passkeys but does not support hardware-level key derivation (PRF extension). For security reasons, biometric quick unlock cannot be enabled. Please continue using PIN protection.",
        biometric_enable_failed: "Failed to enable",
        auto_lock_delay: "Auto-lock Delay",
        auto_lock_delay_desc: "If the app is returned from background within this period, it won't require re-authentication.",
        delay_0s: "Immediately",
        delay_30s: "30 Seconds",
        delay_1m: "1 Minute",
        delay_5m: "5 Minutes",
        delay_10m: "10 Minutes",
        auto_lock_delay_updated: "Auto-lock delay updated",
        trash_mode: "Trash Mode",
        trash_mode_desc: "When enabled, deleted accounts are temporarily moved to the trash.",
        trash_settings: "Trash Settings",
        trash_settings_desc: "Manage your trash bin status, configure auto-purge TTL timers, and perform emergency restorations.",
        trash_settings_desc_short: "Manage deleted accounts and auto-delete policy",
        manage_trash: "Manage",
        manage_trash_settings_desc: "View, restore or permanently delete accounts in the trash",
        empty_trash: "Empty",
        empty_trash_desc: "Immediately wipe all data inside the trash permanently!",
        trash_mode_enabled: "Trash Mode enabled",
        trash_mode_cleared: "Trash emptied, Trash Mode disabled",
        trash_mode_disabled: "Trash Mode disabled, new deletions will be permanent",
        trash_already_empty: "Trash is already empty",
        trash_retention_updated: "Auto-delete duration updated",
        trash_empty_success: "Trash emptied successfully, data permanently destroyed",
        trash_disable_blocked_title: "Cannot Disable",
        trash_disable_blocked_msg: "There are currently {count} items in the trash. Please process or completely empty the remaining accounts before disabling Trash Mode.",
        trash_empty_warn_title: "Dangerous Operation Warning",
        trash_empty_warn_msg: "Are you sure you want to permanently erase {count} items from the trash? This action is absolutely irreversible!",
        trash_empty_confirm: "Empty Trash",
        trash_empty_cancel: "Cancel",
        trash_retention: "Auto-Delete Duration",
        trash_retention_desc: "Items in the trash bin will be permanently deleted after this period",
        trash_7d: "7 Days",
        trash_30d: "30 Days",
        trash_forever: "Never"
    };
    Sc = {
        providers: "Backup Providers",
        add_provider: "Add",
        cloud: "Cloud Backup",
        restore: "Restore",
        type: "Provider Type",
        name: "Config Name",
        config: "Settings",
        auto_backup: "Auto Backup",
        password_required: "Auto backup requires a password (min 6 chars)",
        test_success: "Connection successful",
        test_failed: "Connection failed",
        save_success: "Cloud backup config saved",
        delete_provider_confirm: "Are you sure you want to delete this backup source?",
        backup_success: "Backup completed successfully to {provider}",
        restore_success: "Restored successfully. {count} new accounts added.",
        no_new_accounts: "All restored accounts already exist, no new items added.",
        management: "Management",
        fetching_sources: "Fetching backup sources, please wait...",
        test_connection: "Test Connection",
        connection_normal: "Connection Normal",
        connection_failed: "Connection Failed",
        auto_backup_on: "Auto Backup Enabled",
        last_backup: "Last Backup: ",
        never_backed_up: "Never",
        backup_now: "Backup Now",
        restore_data: "Restore Data",
        empty_provider: "No backup sources, click top right to add",
        edit_provider: "Edit Backup Source",
        type_label: "Type",
        type_s3: "S3 Object Storage",
        type_webdav: "WebDAV",
        type_telegram: "Telegram",
        type_gdrive: "Google Drive",
        type_onedrive: "OneDrive",
        type_baidu: "Baidu Netdisk",
        type_dropbox: "Dropbox",
        type_github: "GitHub",
        github_token: "Personal Access Token",
        github_token_placeholder: "ghp_xxxxxxxx...",
        github_owner: "Owner",
        github_owner_placeholder: "e.g., nodeauth",
        github_repo: "Repository Name",
        github_repo_placeholder: "e.g., nodeauth-backup",
        github_branch: "Branch",
        github_branch_placeholder: "e.g., main",
        require_github_token: "Please enter GitHub PAT",
        require_github_owner: "Please enter Repository Owner",
        require_github_repo: "Please enter Repository Name",
        type_email: "Email (SMTP)",
        email_smtp_host: "SMTP Server",
        email_smtp_port: "Port",
        email_smtp_host_placeholder: "e.g., smtp.gmail.com",
        email_smtp_secure: "Encryption",
        email_smtp_secure_ssl: "SSL / TLS (Port 465)",
        email_smtp_secure_tls: "STARTTLS (Port 587)",
        email_smtp_user: "Sender Account",
        email_smtp_user_placeholder: "Sender email address",
        email_smtp_password: "Auth Code / Password",
        email_smtp_from: "Sender Email (Optional)",
        email_smtp_from_placeholder: "Sender email address (optional)",
        email_smtp_to: "Recipient Email",
        email_smtp_to_placeholder: "Email address to receive the backup",
        email_tip: "Backup files will be sent as encrypted attachments to the specified email. Backup history is only stored locally.",
        email_download_not_supported: 'Email backups cannot be downloaded directly. Please open your email, save the attachment manually, and then use the "Migration" feature to import.',
        require_email_smtp_host: "Please enter SMTP server address",
        require_email_smtp_user: "Please enter the sender account",
        require_email_smtp_password: "Please enter auth code or password",
        require_email_smtp_to: "Please enter recipient email address",
        email_backup_subject: "📦 NodeAuth Scheduled Backup {time}",
        email_backup_body_intro: `Hello,

This is your NodeAuth automatic scheduled backup file. Please keep it safe.`,
        email_backup_body_filename: "Filename: {filename}",
        email_backup_body_time: "Backup Time: {time}",
        email_backup_body_note: "Note: The attachment is encrypted with AES-256. Please use your backup password to decrypt and restore it.",
        email_backup_body_footer: `---
NodeAuth Automatic Backup System`,
        name_label: "Name (Alias)",
        name_placeholder: "e.g., Google Drive",
        webdav_url: "WebDAV URL",
        username: "Username",
        password: "Password",
        modify: "Modify",
        save_dir: "Save Directory",
        s3_endpoint: "Endpoint (API URL)",
        s3_bucket: "Bucket Name",
        s3_region: "Region",
        s3_path_prefix: "Path Prefix (Optional)",
        auth_with_google: "Authorize Google Drive",
        auth_with_microsoft: "Authorize OneDrive",
        auth_with_baidu: "Authorize Baidu Netdisk",
        auth_with_dropbox: "Authorize Dropbox",
        gdrive_auth_tip: "Back up to your personal Google Drive for full data sovereignty and high availability.",
        onedrive_auth_tip: "Back up to your personal OneDrive for full data sovereignty and high availability.",
        baidu_auth_tip: "Back up to your personal Baidu Netdisk for full data sovereignty and high availability.",
        dropbox_auth_tip: "Back up to your personal Dropbox for full data sovereignty and high availability.",
        gdrive_auth_success: "Google Drive authorized successfully",
        onedrive_auth_success: "OneDrive authorized successfully",
        gdrive_refresh_token: "Authorization Token",
        onedrive_refresh_token: "Authorization Token",
        baidu_refresh_token: "Authorization Token",
        dropbox_refresh_token: "Authorization Token",
        gdrive_token_active: "OAuth Token Active",
        onedrive_token_active: "OAuth Token Active",
        baidu_token_active: "OAuth Token Active",
        dropbox_token_active: "OAuth Token Active",
        gdrive_folder_tip: "Recommended to use alphanumeric paths. e.g., /backups",
        onedrive_folder_tip: "Recommended to use alphanumeric paths. e.g., /backups",
        baidu_folder_tip: "Backup files will be saved to: /apps/nodeauth-backup",
        save_dir_placeholder: "/nodeauth-backup",
        re_authorize: "Re-authorize",
        waiting_authorization: "Waiting for authorization...",
        token_expired_or_revoked: 'Authorization has expired. Click "Re-authorize" to reconnect the storage provider.',
        oauth_token_revoked: "Authorization token has expired, please re-authorize.",
        github_token_invalid_or_revoked: "Personal Access Token is invalid or expired. Please enter a valid Token.",
        authorized_success_gd: "Google Drive Connected Successfully",
        authorized_success_ms: "OneDrive Connected Successfully",
        authorized_success_baidu: "Baidu Netdisk Connected Successfully",
        authorized_success_dropbox: "Dropbox Connected Successfully",
        require_google_auth: "Please authorize Google Drive first",
        require_microsoft_auth: "Please authorize OneDrive first",
        require_baidu_auth: "Please authorize Baidu Netdisk first",
        require_dropbox_auth: "Please authorize Dropbox first",
        telegram_bot_token: "Bot Token",
        telegram_bot_token_placeholder: "123456789:ABCdefGHIjklmNOPQrsTUVwxyZ",
        telegram_chat_id: "Chat ID",
        telegram_chat_id_placeholder: "e.g., 123456789 or -100123456789",
        telegram_chat_id_tip_title: "How to get Chat ID",
        telegram_chat_id_tip_1: "1. Private chat back up: Search for userinfobot and send /start to get your ID.",
        telegram_chat_id_tip_2: "2. Group/Channel back up: Add your Bot to the destination group and grant message sending & deleting permissions, then send any message to get the group ID (usually starts with -100).",
        require_telegram_token: "Please enter Bot Token",
        require_telegram_chat_id: "Please enter Chat ID",
        file_unavailable: "This backup file is unavailable or deleted on Telegram. Do you want to clean up this invalid record?",
        record_invalid: "Record Invalid",
        confirm_clean: "Clean Up",
        cancel_clean: "Not Now",
        clean_record_success: "Invalid record cleaned up",
        clean_record_fail: "Failed to clean record",
        auto_backup_config: "Auto Backup Configuration",
        switch_on: "ON",
        switch_off: "OFF",
        encrypt_password: "Encryption Password",
        keep_old_pwd: "Keep Original Password",
        set_new_pwd: "Set New Password",
        input_encrypt_pwd: "Enter encryption password",
        continue_use_old_pwd: "The system will continue to use the previous auto-backup password.",
        retain_count_label: "Retain Recent Backups",
        retain_zero_tip: "0 means no limits or cleanup for historical backups.",
        save: "Save",
        encrypted_backup: "Encrypted Backup",
        backup_security_tip: "Please enter an encryption password to secure the backup file.",
        use_auto_pwd: "Use Auto Backup Password",
        use_new_pwd: "Use New Password",
        input_custom_pwd: "Enter custom encryption password (at least 6 chars)",
        baidu_auth_failed: "Baidu Netdisk authorization failed",
        dropbox_auth_failed: "Dropbox authorization failed",
        start_backup: "Start Backup",
        select_restore_file: "Select Backup to Restore",
        filename: "Filename",
        size: "Size",
        time: "Time",
        action: "Action",
        decrypt_restore: "Decrypt & Restore",
        restore_warning: "Restoring will overwrite all current data!",
        input_restore_pwd: "Enter encryption password used for backup",
        confirm_restore: "Confirm Overwrite",
        center_title: "Cloud Backup Center",
        center_desc: "Configure multiple backup sources (Email, WebDAV, S3, etc.) to ensure data safety.",
        s3_region_placeholder: "auto or us-east-1",
        password_length_req: "Required, length must be ≥ 6 characters.",
        require_name: "Please enter a name",
        require_webdav_url: "Please enter WebDAV URL",
        require_username: "Please enter username",
        require_password: "Please enter password",
        require_endpoint: "Please enter Endpoint",
        require_bucket: "Please enter Bucket",
        require_access_key: "Please enter Access Key ID",
        require_secret_key: "Please enter Secret Access Key",
        require_auto_backup_pwd: "Please enter auto backup password",
        config_missing: "Missing configurations in backup source",
        create_success: "Created successfully",
        update_success: "Updated successfully",
        delete_confirm: "Delete Confirmation",
        delete_warning: "This will permanently delete the backup profile (it will NOT affect backed up data in the cloud). Continue?",
        cancel_delete: "Deletion cancelled",
        delete_success: "Deleted successfully",
        testing_connection: "Testing connection...",
        fetching_configs: "Fetching config list...",
        saving_config: "Saving config...",
        password_min_length: "Password must be at least 6 characters",
        password_no_space: "Password cannot contain spaces",
        password_not_all_number: "Password cannot be all numbers",
        backup_finish_title: "Cloud Backup Finished",
        backup_success_msg: "Successfully backed up data",
        fetch_backup_fail: "Failed to fetch backup file",
        fetch_list_fail: "Failed to fetch backup list",
        restore_finish_title: "Data Restoration Finished",
        processed_total: "Processed",
        backup_files_count: "backup files",
        base_accounts_count: "base accounts",
        import_success_count: "Successfully imported",
        new_accounts: "new accounts!",
        skipped_duplicates: "Automatically skipped",
        existing_accounts: "existing accounts."
    };
    Pc = {
        export: "Export Data",
        import: "Import Data",
        export_format: "Export Format",
        export_password: "Encryption Password (min 6 chars)",
        export_password_confirm: "Confirm Password",
        password_mismatch: "Passwords do not match!",
        password_weak: "Password too weak. It must be at least 6 characters.",
        select_account: "Please select at least one account.",
        export_success: "Export completed.",
        export_failed: "Export failed. Please try again later.",
        file_too_large: "The file {name} is too large. Limit is 10MB.",
        import_password: "Decryption Password",
        password_wrong: "Decryption failed: Incorrect password or unsupported standard.",
        no_valid_data: "No valid account data found to import.",
        import_success: "Import successful",
        task_build_pf: "Building Data: PhoneFactor Dataset",
        detect_steam_mafile: "Detected Steam .maFile backup, auto-applying algorithm...",
        err_pf_parse: "[PhoneFactor] Parsing failed: {detail}",
        task_prepare: "Preparing to parse: {name}",
        task_scan_qr: "Extracting QR code from image: {name}",
        err_scan_qr: "[{name}] Image parsing failed: {msg}",
        err_read_fail: "[{name}] Read failed",
        err_unrecognized: "[{name}] Unrecognized file format.",
        task_build_file: "Building Data: {name}",
        err_parse_fail: "[{name}] Parsing failed: {detail}",
        err_read_abnormal: "[{name}] Read error",
        task_decrypting: "Decrypting data...",
        err_user_cancel: "[{name}] User cancelled password input",
        import_anomaly: "Import Error",
        task_saving: "Merging and saving... ({count} accounts)",
        msg_total_files: "<div>Processed <b>{count}</b> files in total.</div>",
        msg_success_accounts: '<div style="color:var(--el-color-success)">🎉 Successfully imported <b>{count}</b> new accounts!</div>',
        msg_no_new_accounts: '<div style="color:var(--el-color-warning)">⚠️ All accounts already exist, no new accounts added.</div>',
        msg_duplicates_skipped: '<div style="color:var(--el-text-color-secondary)">ℹ️ Skipped <b>{count}</b> duplicated accounts.</div>',
        msg_error_summary: '<div style="color:var(--el-color-danger); margin-top: 5px;">❌ <b>Error Summary:</b><br>{errors}</div>',
        msg_offline_queued: '<div style="color:var(--el-color-warning); margin-top: 5px;">☁️ <b>Offline Mode</b>: Accounts queued locally and will auto-sync when back online.</div>',
        batch_import_finished: "Batch Import Finished",
        encrypted_file: "Encrypted file",
        export_desc: "Select the export format you need. Please note that plaintext exports have security risks.",
        hub_desc: "Manage the import, export, and secure backup of your account data",
        system_backup: "System Backup",
        encrypted_json: "Encrypted Backup (.json)",
        plaintext_json: "Plaintext Backup (.json)",
        mobile_app: "Mobile 2FA App",
        migrate_ga: "Migrate to Google Auth",
        generic_format: "Generic Formats",
        proprietary_protocols: "Proprietary Protocols",
        otpauth_txt: "OTPAuth URI (.txt)",
        spreadsheet_csv: "Spreadsheet (.csv)",
        steam_guard_title: "Steam Guard",
        steam_guard_desc: "Support .maFile (SDA) or steam://",
        steam_guard_desc_guide: "Supports direct import of .maFile (Steam Desktop Authenticator) or <b>steam://</b> links. System will auto-detect and apply 5-digit alphanumeric algorithm.",
        blizzard_restore: "Blizzard Authenticator",
        html_page: "HTML Webpage (.html)",
        export_pwd_title: "Set Export Password",
        pwd_placeholder_strong: "Enter strong password",
        pwd_placeholder_again: "Re-enter password",
        start_encrypt_dl: "Start Encrypting & Download",
        warning_title: "⚠️ Security Warning",
        warning_alert_title: "Risk Warning",
        warning_desc: "You are exporting unencrypted plaintext data. Anyone with access to this file can access your account codes!",
        confirm_export: "Confirm Export",
        ga_title: "Migrate to Google Authenticator",
        ga_desc_1: "Open Google Authenticator on your phone and scan the QR code",
        ga_desc_multiple: "(Too many accounts, generated in batches. Please scan sequentially)",
        btn_prev: "Prev",
        btn_next: "Next",
        finish: "Done",
        select_account_title: "Select Accounts to Export",
        search_account: "Search service or account...",
        select_all_accounts: "Select all accounts",
        select_all_search: "Select {count} searched accounts",
        selected_count: "Selected: {selected} / {total}",
        no_matching: "No matching accounts",
        ga_steam_filter_notice: "Steam accounts are hidden for compatibility (Google Authenticator does not support the Steam custom algorithm).",
        migrate_btn: "Migrate {count} accounts",
        center_title: "Data Import",
        import_desc: "Support restoring data from various 2FA apps or system backups.",
        auto_identify_tip: "💡 Automatically recognize file types",
        drag_drop_tip: "Drag backup files or migration QR screenshots here, or <em>click to upload</em>",
        support_desc: "Support List",
        ga_auth_desc: "Export 'Transfer QR code' in the App and upload the screenshot (.png / .jpg)",
        ms_auth_desc: "Microsoft Authenticator",
        ms_auth_detail: "Only support Android, export the following 3 files and upload them together",
        import_guide: "Import Guide",
        batch_import_processing: "📦 Batch Import Processing",
        batch_progress: "{processed} / {total} tasks completed",
        decrypt_backup_title: "🔓 Decrypt Backup File",
        detect_aegis: "Aegis encrypted backup detected",
        detect_proton_auth: "Proton Authenticator encrypted backup detected",
        detect_proton_pass: "Proton Pass encrypted backup detected (.pgp)",
        detect_2fas: "2FAS Auth encrypted backup detected",
        detect_ente: "Ente Auth encrypted backup detected",
        detect_bitwarden_pass: "Bitwarden Pass encrypted backup detected",
        detect_system: "System encrypted backup detected",
        input_decrypt_pwd_label: "Please enter the decryption password:",
        input_decrypt_pwd_placeholder: "Enter the password set during export",
        confirm_decrypt_import: "Confirm Decrypt & Import",
        system_backup_format: "System Backup",
        password_manager_format: "Password Manager",
        encrypted_backup_json: "Encrypted Backup (.json)",
        plaintext_backup_json: "Plaintext Backup (.json)",
        mobile_app_format: "Mobile 2FA Apps",
        proton_auth: "Proton Auth",
        lastpass_auth: "LastPass Authenticator (.json)",
        fetching_accounts: "Fetching account data...",
        no_accounts_to_export: "No accounts to export",
        encrypting: "Encrypting...",
        generating_file: "Generating export file...",
        generating_qr: "Generating QR code...",
        reading_backup: "Reading backup file...",
        uploading_processing: "Uploading and processing...",
        unsupported_format: "Unrecognized or unsupported file format.",
        unsupported_decrypt: "Decrypting from",
        encrypted_backup_tail: "is not supported currently."
    };
    Ic = {
        apps_review_title: "2FA Apps Review",
        apps_review_desc: "Mainstream 2FA Applications Review and Anti-Pitfall Guide",
        apps_review_table: {
            app_name: "App Name",
            platforms: "Platforms",
            website: "Website",
            pros: "Pros",
            cons: "Cons",
            security: "Security Incidents",
            summary: "Summary",
            rating: "Rating"
        },
        apps: {
            "2fas": {
                pros: "Open source, fully local-first, supports secure iCloud/G-Drive sync.",
                cons: "Not a true standalone desktop app; you must scan a QR code on PC to use the browser extension.",
                security: "No security incidents",
                summary: "Highly trusted local-first 2FA, though the PC experience can be slightly tedious."
            },
            aegis: {
                pros: "Fully open source, heavy local encryption, wildly powerful export & format compatibility.",
                cons: "Android-exclusive, lacks native cross-platform cloud sync or an iOS version.",
                security: "No security incidents",
                summary: "The absolute top choice for Android privacy geeks and power users."
            },
            ente: {
                pros: "Fully open source, End-to-End Encrypted cloud sync, offers native desktop apps and a web vault.",
                cons: "Since all data relies on cloud sync, it may lack the purity sought by offline-only purists.",
                security: "No security incidents",
                summary: "The rapidly growing king of cross-platform sync, serving as Authy's perfect open-source successor."
            },
            proton: {
                pros: "Deeply integrated into the highly private Proton ecosystem, E2EE sync.",
                cons: "Tied to Proton Pass ecosystem lock-in.",
                security: "No security incidents",
                summary: "Excellent choice for existing Proton ecosystem users with top-tier privacy."
            },
            bitwarden: {
                pros: "Open source and free, backed by the reputable Bitwarden security team.",
                cons: "The standalone authenticator app is fairly basic right now (though BW main app also does 2FA).",
                security: "No security incidents",
                summary: "Pure and solid app endorsed by a reputable giant, ideal for minimalists."
            },
            google: {
                pros: "Extremely lightweight, works out of the box, offers highly convenient QR batch export, and now supports cloud sync.",
                cons: "Closed source. Early sync lacked E2EE (though improved recently). No official desktop app.",
                security: "Initial cloud sync was criticized for lacking E2EE, but this has been addressed.",
                summary: "A pure, widely-adopted foundation app. Its QR batch export is a killer feature."
            },
            microsoft: {
                pros: "If you are deep in the Microsoft ecosystem, it supports passwordless logins seamlessly.",
                cons: "Severely bloated, forces MS account binding, absolutely refuses standard exports (locking you in), and backups cannot cross iOS/Android.",
                security: "Numerous user reports of complete data loss when restoring on a new device, posing a significant security risk.",
                summary: "Way too heavy for pure TOTP usage, and its aggressive 'no-export' data monopoly is repulsive (avoid)."
            },
            freeotp: {
                pros: "Open source project maintained by Red Hat, pure and free.",
                cons: "Extremely outdated UI, feels abandoned with rare updates.",
                security: "No security incidents",
                summary: "A nostalgic open-source tool, but no longer fits modern daily usage."
            },
            authy: {
                pros: "Pioneer in cloud sync, very convenient historically.",
                cons: "Closed source, forces phone number binding, holds keys hostage (no exports), desktop apps shut down.",
                security: "Parent company Twilio suffered severe hacker breaches leaking sensitive data.",
                summary: "Once a king, now an absolutely anti-recommended app due to privacy and lock-in risks."
            },
            lastpass: {
                pros: "Convenient for users deeply tied into LastPass ecosystem.",
                cons: "Closed-source cloud architecture, intertwined with LastPass infrastructure.",
                security: "LastPass suffered catastrophic global data breaches recently.",
                summary: "Due to LastPass's severe reputation crisis, avoid entrusting critical 2FA here."
            },
            raivo: {
                pros: "Was previously the most recommended open-source iOS 2FA app.",
                cons: "Recently acquired by a shady shell company (Mobime).",
                security: "Disastrous update randomly deleted all local seeds for huge amounts of users, unrecoverable.",
                summary: "A catastrophic tale of trust betrayal and data destruction. DO NOT USE."
            }
        },
        qr_parser: "QR Code Parser",
        password_generator: "Password Gen",
        time_sync: "Time Sync",
        totp_sandbox: "TOTP Sandbox",
        parse_success: "Parsed successfully",
        invalid_uri: "Invalid OTP URI",
        secret_required: "Secret is required.",
        service_required: "Please provide Service and Account name.",
        save_to_vault: "Save to Vault",
        sync_success: "Sync complete. Offset: {offset}ms",
        sync_failed: "Failed to connect to the server.",
        select_chars: "Please select at least one character type.",
        title: "Utility Toolbox",
        desc: "Practical utilities like password generation, time sync and QR parsing.",
        totp_secret_title: "TOTP Secret Tool",
        totp_secret_desc: "Generate and convert Base32 secrets",
        password_gen_title: "Password Generator",
        password_gen_desc: "Generate strong random passwords",
        time_sync_title: "Time Sync Tool",
        time_sync_desc: "Check time drift between local and server",
        qr_parser_title: "QR Code Parser",
        qr_parser_desc: "Extract OTP links from QR code images",
        length: "Length",
        regenerate: "Regenerate",
        select_one_char_type: "Select at least one character type",
        password_copied: "Password copied",
        qr_result: "Parsed Result",
        qr_parsed: "QR parsed successfully",
        local_time: "Local Device Time",
        server_time: "Server Time (Estimated)",
        time_offset: "Time Offset",
        network_latency: "Network Latency",
        check_now: "Check Now",
        sync_completed: "Sync complete, offset {offset}ms",
        secret_config: "Secret Configuration",
        basic_info: "Basic Info",
        preview: "Result Preview",
        refresh_after: "to refresh",
        advanced_settings: "Advanced Settings",
        reset_time: "Reset",
        prev_period: "Prev Period",
        next_period: "Next Period",
        scanner_camera: "Camera Scan",
        scanner_image: "Image Parse",
        camera_click_to_open: "Click to open camera",
        camera_open: "Open Camera",
        camera_stop: "Stop Camera",
        image_placeholder: "Click or drag QR image here",
        camera_unsupported: "Camera not supported",
        camera_access_denied: "Camera access denied",
        qr_not_recognized: "No valid QR code recognized",
        sync_normal: "Time Sync Normal",
        sync_normal_desc: "Local time is accurate.",
        sync_warning: "Slight Drift",
        sync_warning_desc: "Minor time drift. You can still use 2FA.",
        sync_error: "Significant Time Drift",
        sync_error_desc: "Drift is too large. 2FA codes will be invalid.",
        sync_offline: "Using Offline Cached Offset",
        sync_offline_desc: "Network disconnected. Using the previously stored time drift value to estimate the true time.",
        secret_empty: "Secret cannot be empty",
        fill_info: "Please fill service and account details",
        current_offset: "Offset",
        totp_hex: "Hexadecimal",
        totp_config_preview: "Configure parameters to generate a preview",
        totp_algorithm: "Algorithm",
        totp_algo_sha1: "SHA-1",
        totp_digits: "Digits",
        totp_period: "Period",
        totp_scan_qr_title: "Scan QR Code",
        health_check_title: "System Security Check",
        health_check_desc: "Check core environment security configurations and provide repair suggestions"
    };
    Cc = {
        session_expired: "Session has expired, please log in again",
        subtitle: "A Secure 2FA Management Tool",
        login: "Login",
        logout_success: "Signed out securely.",
        logout_confirm: "Are you sure you want to sign out?",
        fetch_providers_failed: "Failed to fetch identity providers, please try again later",
        oauth_failed: "Failed to retrieve OAuth link. Provider not configured.",
        oauth_network_error: "Network error while getting OAuth status.",
        login_with: "Login with {provider}",
        privacy_title: "Privacy & Security Note",
        privacy_desc: "The system validates identity based on the OAuth 2.0 protocol and will never capture, log, or transmit your password.",
        passkey_login: "Login with Passkey",
        ext_auth_success_title: "Extension Authorized",
        ext_auth_success_desc: "Please click the extension icon in the top right corner to continue setting up your PIN.",
        passkey_not_supported: "Your browser or device does not support Passkeys",
        secure_login_in_progress: "Secure login in progress",
        secure_login_sub: "Please wait, exchanging security credentials with {provider}...",
        auth_failed_title: "Authorization Failed",
        back_to_login: "Back to Login",
        default_provider: "Identity Provider",
        oauth_declined: "You declined the authorization request from {provider}",
        telegram_missing_hash: "Telegram login missing signature parameter",
        missing_auth_params: "URL missing required authorization credential parameters",
        state_mismatch: "Security Warning: State validation failed, request may be tampered with",
        login_rejected: "Login validation rejected by server",
        network_abnormal: "Network request abnormal, please try again later",
        web3_login: "Login with Web3 Wallet",
        web3_qr_title: "Scan to Connect (WalletConnect)",
        web3_auth_flow: "Web3 Authentication Flow",
        web3_scan_tip: "Scan this QR code using MetaMask, Trust Wallet or any WalletConnect compatible App.",
        step_connect: "Connect",
        step_sign: "Sign",
        step_verify: "Verify",
        web3_status_preparing: "Preparing WebSocket encrypted channel...",
        web3_status_connected: "Connected! Return to wallet for signing challenge",
        web3_status_verifying: "Syncing signature to backend...",
        web3_action_connect: "Go to Wallet for Authorization",
        web3_action_sign: "Open Wallet to Sign",
        web3_action_verifying: "Verifying Identity...",
        web3_fallback_tip: "If redirection fails, copy the link and open it in your wallet browser:",
        web3_notify_signature: "Channel established! Please return to your wallet to complete the signature.",
        web3_return_to_wallet: "Please return to {wallet} to sign",
        web3_reopen_wallet: "Re-open {wallet}",
        web3_return_to_system_wallet: "Please return to system wallet to sign",
        web3_try_system_reopen: "Try system re-open"
    };
    Lc = {
        not_supported: "Your browser does not support camera access.",
        no_access: "Cannot access camera. Please review your permission settings.",
        no_qr_found: "No valid QR code was detected in the image."
    };
    Oc = {
        offline: "Offline mode: action not allowed.",
        session_expired: "Session expired, please login again.",
        unauthorized: "Unauthorized access.",
        forbidden: "Forbidden.",
        server_error: "Server error.",
        request_failed: "Request failed",
        network_error: "Network request failed",
        account_not_found: "Account not found",
        account_exists: "Account already exists",
        invalid_secret_format: "Invalid secret format (must be Base32, at least 16 chars)",
        missing_service_account: "Service and Account names are required",
        no_account_ids: "No account IDs provided",
        export_type_invalid: "Invalid export type",
        export_password_length: "Export password needs at least 6 characters",
        missing_content_type: "Content and type cannot be empty",
        import_password_required: "Encrypted import requires a password",
        parse_failed: "Parsing failed, please check file format or password",
        provider_not_found: "Provider not found",
        missing_fields: "Missing required fields",
        backup_password_length: "Auto backup password must be at least 6 characters",
        backup_password_required: "Auto backup password is required (at least 6 characters)",
        manual_backup_password_needed: "Manual backup with auto-password requires configuring an auto-backup password first.",
        filename_required: "Filename is required",
        no_session: "Unauthorized: Missing session cookie",
        csrf_mismatch: "Request rejected: CSRF token mismatch",
        token_expired: "Unauthorized: Token expired or invalid",
        oauth_state_invalid: "Invalid or missing OAuth state parameter. Security check failed.",
        oauth_code_missing: "Missing OAuth code parameter",
        not_whitelisted: "Access whitelist not configured. Login denied.",
        unauthorized_user: "Unauthorized user, login denied!",
        oauth_token_revoked: "Backup storage authorization has expired. Please click the edit icon below to re-authorize.",
        connection_failed: "Connection failed",
        backup_failed: "Backup failed",
        download_failed: "Download failed",
        delete_failed: "Delete failed",
        oauth_config_incomplete: "OAuth configuration incomplete",
        oauth_api_error: "OAuth API error",
        oauth_token_exchange_failed: "OAuth token exchange failed",
        telegram_missing_bot_name: "Telegram Bot Name is not configured",
        telegram_missing_query: "Telegram provider requires full query parameters, not just code",
        telegram_missing_bot_token: "Telegram Bot Token is not configured",
        telegram_missing_hash: "Missing hash signature",
        telegram_signature_failed: "Telegram signature verification failed",
        telegram_login_expired: "Telegram login data has expired",
        telegram_config_incomplete: "Telegram config incomplete (missing Token or Chat ID)",
        telegram_db_missing: "Database connection or Provider ID is missing",
        telegram_api_error: "Telegram API Error",
        telegram_upload_failed: "Telegram upload failed",
        telegram_download_failed: "Telegram download failed",
        file_not_found_in_history: "File not found in history",
        telegram_file_path_missing: "File path not returned from Telegram",
        invalid_emergency_verification: "Verification failed! Please double-check the last 4 digits of the key at the bottom of your Emergency Kit PDF.",
        s3_config_incomplete: "S3 configuration incomplete",
        s3_api_error: "S3 API Error",
        s3_list_failed: "Failed to list S3 objects",
        s3_upload_failed: "S3 upload failed",
        s3_download_failed: "S3 download failed",
        s3_delete_failed: "S3 delete failed",
        webdav_config_incomplete: "WebDAV configuration incomplete",
        webdav_upload_failed: "WebDAV fallback upload failed",
        webdav_download_redirect_failed: "WebDAV redirect fetch failed",
        webdav_download_failed: "WebDAV fallback download failed",
        webdav_delete_failed: "WebDAV fallback delete failed",
        unsupported_provider: "Unsupported provider",
        webauthn_challenge_missing: "Authentication challenge expired, please refresh and try again",
        webauthn_registration_failed: "Passkey registration failed",
        webauthn_login_failed: "Passkey login failed",
        passkey_not_found: "No matching Passkey credential found",
        email_config_incomplete: "Email backup config incomplete (missing SMTP host, account, or recipient)",
        email_db_missing: "Database connection or Provider ID is missing",
        email_send_failed: "Failed to send email",
        email_send_failed_via_relay: "Failed to send email via relay",
        email_download_not_supported: "Email backup does not support direct download. Please retrieve the file from your email's attachment.",
        smtp_greeting_failed: "SMTP: Server greeting failed",
        smtp_ehlo_failed: "SMTP: EHLO command failed",
        smtp_starttls_ready_failed: "SMTP: STARTTLS failed",
        smtp_ehlo_after_tls_failed: "SMTP: EHLO after TLS failed",
        smtp_auth_prompt_user_failed: "SMTP: Auth username prompt failed",
        smtp_auth_prompt_pass_failed: "SMTP: Auth password prompt failed",
        smtp_auth_success_failed: "SMTP: Authentication failed (Invalid user or password)",
        smtp_mail_from_failed: "SMTP: MAIL FROM command failed",
        smtp_rcpt_to_failed: "SMTP: RCPT TO command failed",
        smtp_data_ready_failed: "SMTP: DATA command failed",
        smtp_message_accepted_failed: "SMTP: Message submission failed",
        smtp_connection_closed: "SMTP: Connection closed unexpectedly",
        health_check_failed: "Security vulnerability detected! System access is locked."
    };
    Nc = {
        title: "Intercept: Security Check Failed",
        subtitle: "We detected critical vulnerabilities or incomplete initialization in the environment configuration. System access is locked to protect your data.",
        passed_title: "Check Passed",
        passed_subtitle: "Excellent! Your NodeAuth security defense is operating at optimal conditions.",
        go_to_login: "Go to Login",
        how_to_fix: "How to Fix?",
        generate_new: "Generate New",
        view_docs: "View Configuration Docs",
        missing_fields: "Missing the following environment variables:",
        passed_checks_title: "Passed Checks",
        passed_checks: {
            encryption_key_passed: "ENCRYPTION_KEY length is sufficient",
            jwt_secret_passed: "JWT_SECRET length is sufficient",
            oauth_allow_all_passed: "Global Access is successfully blocked",
            allowed_users_passed: "Login whitelist accounts are configured",
            oauth_provider_configured: "OAuth2 provider is correctly configured",
            license_passed: "NODEAUTH_LICENSE is activated"
        },
        issues: {
            encryption_key_too_short: {
                title: "Encryption Key Compliance Error (ENCRYPTION_KEY)",
                desc: "Your ENCRYPTION_KEY is empty or shorter than 32 characters! This key encrypts all vault seeds and is highly susceptible to brute-forcing."
            },
            jwt_secret_too_short: {
                title: "Weak Session Secret (JWT_SECRET)",
                desc: "Your JWT_SECRET is shorter than 32 characters. Hackers could forge identity credentials and bypass logins."
            },
            oauth_allow_all_enabled: {
                title: "CRITICAL: Global Access Enabled",
                desc: "OAUTH_ALLOW_ALL=true is active! This is not a drill. Anyone visiting the site can instantly govern all your 2FA data!"
            },
            allowed_users_empty: {
                title: "Login Whitelist is Empty",
                desc: "The system is locked but OAUTH_ALLOWED_USERS is empty. Nobody can successfully login to this system."
            },
            github_config_incomplete: {
                title: "Incomplete GitHub Config",
                desc: "You configured GitHub parameters but are missing the Client ID, Secret, or Redirect URI."
            },
            telegram_config_incomplete: {
                title: "Incomplete Telegram Config",
                desc: "Missing Bot Name or Bot Token."
            },
            google_config_incomplete: {
                title: "Incomplete Google Config",
                desc: "Missing required parameters."
            },
            nodeloc_config_incomplete: {
                title: "Incomplete NodeLoc Config",
                desc: "Missing required parameters."
            },
            gitee_config_incomplete: {
                title: "Incomplete Gitee Config",
                desc: "Missing required parameters."
            },
            cloudflare_config_incomplete: {
                title: "Incomplete Cloudflare Config",
                desc: "Missing required parameters."
            },
            no_provider_configured: {
                title: "No OAuth Provider Configured",
                desc: "You must configure at least one active OAuth2 provider (like GitHub or Telegram) to access the UI."
            },
            license_missing: {
                title: "System Not Activated (NODEAUTH_LICENSE)",
                desc: "You haven't configured a license. Get one at https://license.nextmatrix.app/ and fill NODEAUTH_LICENSE according to your deployment method."
            },
            license_domain_mismatch: {
                title: "Domain Mismatch",
                desc: "Detected current hostname doesn't match the one bound to the license."
            },
            license_expired: {
                title: "License Expired",
                desc: "Your license has exceeded its validity period."
            },
            license_invalid_signature: {
                title: "Signature Verification Failed",
                desc: "License signature is invalid, possibly tampered with."
            },
            license_invalid_format: {
                title: "Invalid License Format",
                desc: "Detected malformed license string. Ensure it's the full Base64 string from the license center."
            },
            license_product_mismatch: {
                title: "Product Line Mismatch",
                desc: "The license provided belongs to another product line (such as NodePass) and cannot activate NodeAuth BYOS."
            },
            license_invalid: {
                title: "Verification Failed",
                desc: "Current license failed verification. Check if it's correct or expired."
            }
        },
        suggestions: {
            suggestion_deploy_by_worker: "One-click Deploy to Worker: Go to Cloudflare Dashboard -> Workers & Pages -> nodeauth -> Settings -> Variables and Secrets",
            suggestion_deploy_by_gitaction: "Deploy via Github Action: Go to Forked Repository -> Settings -> Secrets and variables -> Actions",
            suggestion_deploy_by_docker: "Deploy via Docker Compose: Edit docker-compose.yml -> environment",
            encryption_key_suggestion: "Please copy the high-strength random key pre-generated for you below, and set it as ENCRYPTION_KEY according to your deployment method.",
            jwt_secret_suggestion: "Please copy the high-strength random key pre-generated for you below, and set it as JWT_SECRET according to your deployment method.",
            oauth_allow_all_suggestion: "Depending on your deployment method, remove OAUTH_ALLOW_ALL or set its value to false.",
            allowed_users_suggestion: "Depending on your deployment method, fill in OAUTH_ALLOWED_USERS.",
            github_config_suggestion: "Depending on your deployment method, fill in OAUTH_GITHUB_CLIENT_ID, OAUTH_GITHUB_CLIENT_SECRET, and OAUTH_GITHUB_REDIRECT_URI.",
            telegram_config_suggestion: "Please check the bot configuration in BotFather to ensure the information is complete, and depending on your deployment method, fill in OAUTH_TELEGRAM_BOT_NAME, OAUTH_TELEGRAM_BOT_TOKEN, and OAUTH_TELEGRAM_REDIRECT_URI.",
            google_config_suggestion: "Please check the credentials configuration in Google Cloud Console, and depending on your deployment method, fill in OAUTH_GOOGLE_CLIENT_ID, OAUTH_GOOGLE_CLIENT_SECRET, and OAUTH_GOOGLE_REDIRECT_URI.",
            nodeloc_config_suggestion: "Please check your developer credentials in NodeLoc panel, and depending on your deployment method, fill in OAUTH_NODELOC_CLIENT_ID, OAUTH_NODELOC_CLIENT_SECRET, and OAUTH_NODELOC_REDIRECT_URI.",
            gitee_config_suggestion: "Please verify Gitee developer credentials, and depending on your deployment method, fill in OAUTH_GITEE_CLIENT_ID, OAUTH_GITEE_CLIENT_SECRET, and OAUTH_GITEE_REDIRECT_URI.",
            cloudflare_config_suggestion: "Requires four parameters: Client ID, Secret, Org Domain, Redirect URI. Depending on your deployment method, fill in OAUTH_CLOUDFLARE_CLIENT_ID, OAUTH_CLOUDFLARE_CLIENT_SECRET, and OAUTH_CLOUDFLARE_REDIRECT_URI.",
            no_provider_suggestion: "Consult the NodeAuth Worker README to pick the easiest provider. Retrieve the Client ID and Secret and configure them in Cloudflare's dashboard.",
            apply_license: "Click the button below to go to the license center. The system will auto-detect your domain. After activation, fill the generated license into NODEAUTH_LICENSE.",
            rebind_license: "Please re-bind your deployment domain in the license center, matching window.location.hostname exactly.",
            renew_license: "Your license has expired. Please renew or re-apply at the center.",
            license_suggestion: "Click the button below to go to the license center. The system will auto-detect your domain. After activation, fill the generated license into NODEAUTH_LICENSE."
        },
        apply_license_btn: "Get License",
        copy_unsupported: "Your browser doesn't support automatic copying, please manually select it.",
        copy_success: "Key copied to clipboard",
        connection_failed: "Cannot connect to server for health check"
    };
    Rc = {
        management: "Management",
        passkey_title: "Passkey",
        passkey_desc: "Enable passwordless login using biometrics such as fingerprint or face recognition for a more secure and convenient access experience.",
        passkey_list: "Registered Passkeys",
        add_passkey: "Add",
        no_passkeys: "You haven't registered any Passkeys yet",
        credential_name: "Device Name",
        created_at: "Added",
        last_used: "Last Used",
        delete_confirm: "Are you sure you want to remove this Passkey? You will no longer be able to login directly with this device.",
        add_dialog_title: "Add New Passkey",
        add_dialog_tip: "Give your device a recognizable name (e.g., My iPhone 15).",
        default_name: "My New Device",
        registering: "Communicating with hardware...",
        register_success: "Passkey registered successfully!",
        name_required: "Name is required"
    };
    Dc = {
        emergency_title: "ENCRYPTION_KEY Backup",
        emergency_subtitle: "Initialization successful. For your data security, you must back up the core encryption key.",
        encryption_key_label: "Core Encryption Key",
        importance_title: "Why is this important?",
        importance_desc: "This system operates on zero-knowledge encryption. The core encryption key is the only credential for your data. In case of server environment loss, it is the only way to recover your data.",
        save_instruction: "Please download the PDF Core Key on this page and store it in a safe place (e.g., email, cloud storage, or print for safekeeping).",
        download_pdf: "Step 1: Download PDF Core Key",
        download_pdf_btn: "Download Core Key PDF Document",
        verify_title: "Step 2: Verify and Activate",
        verify_desc: "Please open the PDF file you just downloaded and fill in the last 4 characters of the core key.",
        verify_placeholder: "Last 4 chars",
        verify_btn: "Verify Now",
        invalid_verification: "Verification failed. Please check the last 4 characters of the key in the PDF.",
        confirm_success: "Core key backup completed, welcome to NodeAuth!",
        pdf_filename: "NodeAuth_Worker_Core_Key_Backup",
        pdf_header: "NodeAuth Core Key Backup",
        pdf_self_custody: "Important Notice",
        pdf_self_custody_desc: "NodeAuth is a fully self-hosted system. We do not store your master password or encryption keys. This means if you lose this Emergency code, all your data will be permanently locked and irrecoverable.",
        pdf_info_title: "System Information",
        pdf_server_url: "Server URL: ",
        pdf_admin_email: "Admin Email: ",
        pdf_gen_date: "Generation Date: ",
        pdf_key_title: "Core Encryption Key (ENCRYPTION_KEY)",
        pdf_license_title: "System Authorization License (NODEAUTH_LICENSE)",
        pdf_license_warning: "Warning: This license is the legal usage credential of your system and acts as a system-level dynamic salt. Losing it during redeployment or data migration will result in authorization failure and affect the cryptographic environment.",
        pdf_usage_title: "How to use?",
        pdf_usage_desc: "If your server environment variables are lost, fill this key into the ENCRYPTION_KEY variable during redeployment to recover all data.",
        pdf_warning: "Warning: Never lose this key; it is the only way to recover your data.",
        pdf_footer: "NodeAuth  A Secure 2FA Management Tool"
    };
    xc = {
        light: "Light",
        dark: "Dark",
        auto: "Follow System"
    };
    Mc = {
        title: "System Environment Variable Error",
        subtitle: "Unable to decrypt account data, system has entered protection mode",
        alert_title: "Data Protection Activated",
        alert_desc: "Detected mismatch between server ENCRYPTION_KEY configuration and historical data. To prevent accidental overwriting of old data, the system has disabled all 2FA code generation and modification operations.",
        guide_title: "Recovery Guide",
        has_pdf_title: "Have Recovery Kit PDF:",
        has_pdf_desc: "Please locate the PDF file saved during initial installation, refill the ENCRYPTION_KEY into the environment variables, and restart the service to restore perfectly.",
        lost_pdf_title: "Lost Recovery Kit PDF:",
        lost_pdf_desc: "If the original file is lost, please refer to the disaster recovery documentation for more recovery paths.",
        btn_guide: "View Disaster Recovery Guide",
        link_recovery: "https://wiki.nodeauth.io/en/recovery/"
    };
    Fc = {
        common: yc,
        pwa: bc,
        search: vc,
        menu: wc,
        about: kc,
        vault: Ec,
        settings: Ac,
        security: Tc,
        backup: Sc,
        migration: Pc,
        tools: Ic,
        auth: Cc,
        camera: Lc,
        api_errors: Oc,
        healthCheck: Nc,
        passkey: Rc,
        emergency: Dc,
        theme: xc,
        decryption_error: Mc
    };
    Uc = ()=>(navigator.language || navigator.userLanguage).startsWith("zh") ? "zh-CN" : "en-US";
    Bc = localStorage.getItem("app_locale") || Uc();
    K = Hi({
        legacy: !1,
        locale: Bc,
        fallbackLocale: "en-US",
        messages: {
            "zh-CN": hc,
            "en-US": Fc
        }
    });
    Wc = (e)=>{
        K.global.locale.value = e, localStorage.setItem("app_locale", e), document.documentElement.lang = e === "zh-CN" ? "zh-CN" : "en";
    };
    Pt = at("layout", ()=>{
        const e = O(!1), t = O(!1), a = O(0), n = O(sessionStorage.getItem("app_active_tab") || "vault"), r = O(sessionStorage.getItem("app_active_category") || ""), o = O(null), s = O(""), i = O(!1), c = O(null), u = O("fade"), y = typeof window < "u" && window.innerWidth < 768 ? "compact" : "card", g = O(localStorage.getItem("app_vault_view_mode") || y), d = O(localStorage.getItem("app_ghost_mode") === "true"), m = localStorage.getItem("app_trash_mode"), p = O(m === null ? !0 : m === "true"), v = O(localStorage.getItem("app_sidebar_collapse") !== "false"), k = (N)=>{
            d.value = N, localStorage.setItem("app_ghost_mode", String(N));
        }, f = (N)=>{
            p.value = N, localStorage.setItem("app_trash_mode", String(N));
        }, b = localStorage.getItem("app_trash_retention"), S = O(b === null ? 30 : parseInt(b, 10)), h = (N)=>{
            S.value = N, localStorage.setItem("app_trash_retention", String(N));
        }, P = O(!1), I = {
            "add-vault": "vault",
            "mobile-data": "vault",
            "mobile-settings": "vault",
            "migration-export": "mobile-data",
            "migration-import": "mobile-data",
            backups: "mobile-data",
            tools: "vault",
            "settings-passkey": "mobile-settings",
            "settings-about": "mobile-settings",
            "settings-appearance": "mobile-settings",
            "settings-language": "settings-appearance",
            "settings-theme": "settings-appearance",
            "settings-layout": "settings-appearance",
            "settings-security": "mobile-settings",
            "settings-devices": "settings-security",
            "settings-trash": "settings-security",
            "settings-pin": "settings-security"
        }, A = (N)=>{
            i.value = N !== void 0 ? N : !i.value, i.value || (s.value = "");
        }, M = we(()=>o.value ? !0 : !!I[n.value]), $ = ()=>{
            if (o.value) {
                o.value = null, u.value = "slide-right";
                return;
            }
            const N = I[n.value];
            N && (u.value = "slide-right", X(N));
        }, X = (N)=>{
            const H = n.value;
            o.value = null, I[H] === N ? u.value = "slide-right" : I[N] === H ? u.value = "slide-left" : u.value = "fade", n.value = N, sessionStorage.setItem("app_active_tab", N), i.value = !1, s.value = "";
        }, ae = (N)=>{
            c.value = N;
        }, J = (N)=>{
            r.value = N, sessionStorage.setItem("app_active_category", N);
        }, Oe = ()=>{
            n.value = "vault", sessionStorage.setItem("app_active_tab", "vault"), a.value++;
        }, D = ()=>{
            v.value = !v.value, localStorage.setItem("app_sidebar_collapse", v.value);
        }, x = (N)=>{
            g.value = N, localStorage.setItem("app_vault_view_mode", N);
        };
        return Ie(d, (N)=>{
            N ? De.success({
                message: K.global.t("security.ghost_mode_active") || "Ghost Mode Enabled",
                grouping: !0
            }) : De.success({
                message: K.global.t("security.ghost_mode_inactive") || "Ghost Mode Disabled",
                grouping: !0
            });
        }), {
            isMobile: e,
            showMobileMenu: t,
            homeTabReset: a,
            app_active_tab: n,
            app_active_category: r,
            setActiveCategory: J,
            activeSubTool: o,
            searchQuery: s,
            isSearchVisible: i,
            isLoadingSearching: P,
            canGoBack: M,
            pageTransition: u,
            toggleSearch: A,
            setActiveTab: X,
            goBack: $,
            resetHomeTab: Oe,
            appVaultViewMode: g,
            setVaultViewMode: x,
            appGhostMode: d,
            setGhostMode: k,
            appTrashMode: p,
            setTrashMode: f,
            appTrashRetention: S,
            setTrashRetention: h,
            isSidebarCollapsed: v,
            toggleSidebar: D,
            initialAddVaultParams: c,
            setAddVaultParams: ae
        };
    });
    du = Object.freeze(Object.defineProperty({
        __proto__: null,
        useLayoutStore: Pt
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    _t = at("offline", ()=>{
        const e = O(localStorage.getItem("app_offline_mode") === "true"), t = O(typeof navigator < "u" ? !navigator.onLine : !1), a = we(()=>e.value), n = we(()=>t.value || a.value), r = O(new Set), o = (y)=>{
            e.value = y, localStorage.setItem("app_offline_mode", String(y));
        }, s = (y)=>{
            const g = new Set(r.value);
            g.add(y), r.value = g;
        }, i = (y)=>{
            const g = new Set(r.value);
            g.delete(y), r.value = g;
        }, c = (y)=>r.value.has(y), u = ()=>{
            typeof window > "u" || (window.addEventListener("online", ()=>{
                t.value = !1;
            }), window.addEventListener("offline", ()=>{
                t.value = !0;
            }), typeof navigator < "u" && (t.value = !navigator.onLine));
        };
        return Ie(e, (y)=>{
            y ? De.success({
                message: K.global.t("security.offline_mode_active") || "Air-Gapped Mode Enabled",
                grouping: !0
            }) : De.success({
                message: K.global.t("security.offline_mode_inactive") || "Air-Gapped Mode Disabled. Syncing...",
                grouping: !0
            });
        }), {
            appOfflineMode: e,
            isPhysicalOffline: t,
            isManualOffline: a,
            isOffline: n,
            setOfflineMode: o,
            initNetworkStatus: u,
            conflictIds: r,
            registerConflict: s,
            removeConflict: i,
            isItemInConflict: c
        };
    });
    $c = Object.freeze(Object.defineProperty({
        __proto__: null,
        useOfflineStore: _t
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    Hc = "NodeAuthDB";
    Me = "app_key_store";
    Vc = 1;
    function Qt() {
        return new Promise((e, t)=>{
            const a = setTimeout(()=>{
                t(new Error("IndexedDB initialization timeout. The database may be locked by another instance."));
            }, 5e3), n = indexedDB.open(Hc, Vc);
            n.onblocked = ()=>{
                W.warn("[IDB] Database access is blocked by another session.");
            }, n.onerror = ()=>{
                clearTimeout(a), t(n.error);
            }, n.onsuccess = ()=>{
                clearTimeout(a), e(n.result);
            }, n.onupgradeneeded = (r)=>{
                const o = r.target.result;
                o.objectStoreNames.contains(Me) || o.createObjectStore(Me);
            };
        });
    }
    de = async function(e, t) {
        const a = await Qt();
        return new Promise((n, r)=>{
            const i = a.transaction(Me, "readwrite").objectStore(Me).put(t, e);
            i.onsuccess = ()=>n(), i.onerror = ()=>r(i.error);
        });
    };
    ne = async function(e) {
        const t = await Qt();
        return new Promise((a, n)=>{
            const s = t.transaction(Me, "readonly").objectStore(Me).get(e);
            s.onsuccess = ()=>a(s.result), s.onerror = ()=>n(s.error);
        });
    };
    ke = async function(e) {
        const t = await Qt();
        return new Promise((a, n)=>{
            const s = t.transaction(Me, "readwrite").objectStore(Me).delete(e);
            s.onsuccess = ()=>a(), s.onerror = ()=>n(s.error);
        });
    };
    async function qc() {
        const e = await Qt();
        return new Promise((t, a)=>{
            const o = e.transaction(Me, "readwrite").objectStore(Me).clear();
            o.onsuccess = ()=>t(), o.onerror = ()=>a(o.error);
        });
    }
    function Gc(e) {
        const a = `; ${document.cookie}`.split(`; ${e}=`);
        if (a.length === 2) return a.pop().split(";").shift();
    }
    let pa = !1;
    Ue = async function(e, t = {}) {
        if (_t().isManualOffline && !(e.includes("/api/oauth/login") || e.includes("/api/oauth/verify") || e.includes("/api/oauth/me") || e.includes("/api/health"))) {
            W.warn(`[Air-Gapped] Request blocked: ${e}`);
            const u = new Error("offline_mode_active");
            throw u.isOffline = !0, u;
        }
        const n = {
            "Content-Type": "application/json",
            ...t.headers
        }, r = Gc("csrf_token");
        r && (n["X-CSRF-Token"] = r);
        const o = t.timeout || 3e4, s = new AbortController, i = setTimeout(()=>s.abort(), o);
        try {
            const c = await fetch(e, {
                ...t,
                headers: n,
                credentials: "include",
                signal: s.signal
            });
            if (clearTimeout(i), c.status === 204) return {
                success: !0
            };
            const u = await c.json();
            if (u.message && typeof u.message == "string" && u.message.includes("oauth_token_revoked")) {
                const y = new Error("oauth_token_revoked");
                throw y.isOAuthRevoked = !0, y;
            }
            if (c.status === 403 && u.message === "health_check_failed") {
                window.location.pathname !== "/health" && (window.location.href = "/health");
                const y = new Error("Security Check Failed");
                throw y.data = u.data, y.isSecurity = !0, y;
            }
            if (c.status === 401 || u.code === 401) {
                if (t.silent) throw new Error(u.message || u.error || "Unauthorized/Forbidden");
                if (!pa) {
                    pa = !0;
                    let y = u.message || u.error || "session_expired", g = "";
                    if (typeof y == "string" && y.includes(":")) {
                        const m = y.split(":");
                        y = m[0].trim(), g = m.slice(1).join(":").trim();
                    }
                    let d = K.global.te(`api_errors.${y}`) ? K.global.t(`api_errors.${y}`) : y;
                    if (g) {
                        let m = g.split(":"), p = m[0].trim();
                        K.global.te(`api_errors.${p}`) && (m[0] = K.global.t(`api_errors.${p}`), g = m.join(": ")), d = `${d}: ${g}`;
                    }
                    De.error(d);
                    try {
                        const m = new Promise((v, k)=>setTimeout(()=>k(new Error("clear timeout")), 3e3)), p = async ()=>{
                            try {
                                await nt().clearUserInfo();
                            } catch  {
                                await ke("auth:user:profile"), await ke("vault:data:main"), await ke("vault:conf:backups"), await ke("sys:sec:device_salt");
                            }
                        };
                        await Promise.race([
                            p(),
                            m
                        ]);
                    } catch (m) {
                        W.error("[Request] Timeout or error during 401 cleanup", m);
                    } finally{
                        sessionStorage.removeItem("app_vault_session_key");
                    }
                    window.location.pathname !== "/login" ? window.location.href = "/login" : setTimeout(()=>{
                        pa = !1;
                    }, 1e3);
                }
                throw new Error(u.message || u.error || "Unauthorized/Forbidden");
            }
            if (!c.ok || u.success === !1) {
                if (!t.silent) {
                    let y = u.message || u.error || "request_failed", g = "";
                    if (typeof y == "string" && y.includes(":")) {
                        const m = y.split(":");
                        y = m[0].trim(), g = m.slice(1).join(":").trim();
                    }
                    let d = K.global.te(`api_errors.${y}`) ? K.global.t(`api_errors.${y}`) : y;
                    if (g) {
                        let m = g.split(":"), p = m[0].trim();
                        K.global.te(`api_errors.${p}`) && (m[0] = K.global.t(`api_errors.${p}`), g = m.join(": ")), d = `${d}: ${g}`;
                    }
                    De.error(d);
                }
                throw new Error(u.message || u.error || K.global.t("api_errors.request_failed"));
            }
            return u.data !== void 0 && Object.keys(u).includes("code") ? {
                success: !0,
                ...u.data
            } : u;
        } catch (c) {
            throw c.message !== "Unauthorized/Forbidden" && !t.silent && !c.isOAuthRevoked && !c.isOffline && (W.error("API Request Error:", c), (c.name === "TypeError" || c.message.includes("fetch") || c.name === "AbortError") && De.error(K.global.te("api_errors.network_error") ? K.global.t("api_errors.network_error") : K.global.t("auth.network_abnormal"))), c;
        }
    };
    Qe = class extends Error {
        constructor(t, a = "AUTH_ERR"){
            super(t), this.name = "authError", this.code = a;
        }
    };
    let Rr, Kc, ht, Ia, Va, Yc;
    Rr = ()=>{
        let e = localStorage.getItem("app_device_id");
        return e || (e = crypto.randomUUID ? crypto.randomUUID() : "dev-" + Math.random().toString(36).substring(2, 15), localStorage.setItem("app_device_id", e)), e;
    };
    _u = Object.freeze(Object.defineProperty({
        __proto__: null,
        getDeviceId: Rr
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    Pa = {
        async getProviders () {
            try {
                return await Ue("/api/oauth/providers");
            } catch (e) {
                throw new Qe(e.message || "获取登录方式失败", e.status);
            }
        },
        async getAuthorizeUrl (e) {
            try {
                return await Ue(`/api/oauth/authorize/${e}`);
            } catch (t) {
                throw new Qe(t.message || "获取授权链接失败", t.status);
            }
        },
        async loginWithToken (e, t, a = null) {
            try {
                const n = {
                    ...t,
                    deviceId: await Rr()
                };
                return a && (n.publicKey = a), await Ue(`/api/oauth/callback/${e}`, {
                    method: "POST",
                    body: JSON.stringify(n)
                });
            } catch (n) {
                throw new Qe(n.message || "登录验证失败", n.status);
            }
        },
        async logout () {
            try {
                return await Ue("/api/oauth/logout", {
                    method: "POST",
                    keepalive: !0
                });
            } catch (e) {
                return W.error(`Logout request failed: ${e.message || e}`), {
                    success: !1
                };
            }
        },
        async fetchMe (e = null) {
            try {
                const t = e ? {
                    "X-Public-Key": e
                } : {};
                return await Ue(`/api/oauth/me?_t=${Date.now()}`, {
                    silent: !0,
                    headers: t
                });
            } catch  {
                return {
                    success: !1
                };
            }
        },
        async confirmEmergency (e) {
            try {
                return await Ue("/api/emergency/confirm", {
                    method: "POST",
                    body: JSON.stringify({
                        lastFour: e
                    })
                });
            } catch (t) {
                throw new Qe(t.message || "系统确认失败", t.status);
            }
        },
        async requestExtensionSession (e) {
            try {
                return await Ue("/api/oauth/extension-session", {
                    method: "POST",
                    body: JSON.stringify({
                        deviceId: e
                    })
                });
            } catch (t) {
                throw new Qe(t.message || "插件会话创建失败", t.status);
            }
        },
        async requestPairIntent () {
            try {
                return await Ue("/api/oauth/pair-intent", {
                    method: "POST"
                });
            } catch (e) {
                throw new Qe(e.message || "配对意图生成失败", e.status);
            }
        },
        async checkPairStatus (e) {
            try {
                return await Ue(`/api/oauth/pair-status?ticketId=${e}`, {
                    method: "GET"
                });
            } catch (t) {
                throw new Qe(t.message || "配对状态检查失败", t.status);
            }
        }
    };
    Kc = 1e5;
    ht = 16;
    Ia = 12;
    Va = "AES-GCM";
    Yc = "SHA-256";
    me = typeof window < "u" ? window.crypto || window.msCrypto : globalThis.crypto;
    qa = function(e = "Using development fallback.") {
        if (me && me.subtle) return !1;
        if (typeof location < "u") {
            const t = location.hostname.startsWith("192.168.") || location.hostname.startsWith("10."), a = location.protocol === "http:";
            if (t && a) return W.warn(`Running locally via HTTP: ${e}`), !0;
        }
        throw new Error("Web Crypto API (window.crypto.subtle) is not available. Please ensure the context is secure (HTTPS).");
    };
    async function Ga(e, t) {
        const a = new TextEncoder, n = await me.subtle.importKey("raw", a.encode(e), {
            name: "PBKDF2"
        }, !1, [
            "deriveKey"
        ]);
        return me.subtle.deriveKey({
            name: "PBKDF2",
            salt: t,
            iterations: Kc,
            hash: Yc
        }, n, {
            name: Va,
            length: 256
        }, !1, [
            "encrypt",
            "decrypt"
        ]);
    }
    Dr = async function(e, t, a = null) {
        if (qa("Skipping real encryption for Vault data.")) {
            const g = new TextEncoder().encode(JSON.stringify({
                __dev_mock_encryption: !0,
                data: e
            }));
            return Et(g);
        }
        const n = a || me.getRandomValues(new Uint8Array(ht)), r = me.getRandomValues(new Uint8Array(Ia));
        let o;
        typeof t == "string" ? o = await Ga(t, n) : o = t;
        const i = new TextEncoder().encode(JSON.stringify(e)), c = await me.subtle.encrypt({
            name: Va,
            iv: r
        }, o, i), u = new Uint8Array(n.length + r.length + c.byteLength);
        return u.set(n, 0), u.set(r, n.length), u.set(new Uint8Array(c), n.length + r.length), Et(u);
    };
    Ca = async function(e, t) {
        if (qa("Skipping real decryption for Vault data.")) {
            try {
                const a = At(e), n = new TextDecoder, r = JSON.parse(n.decode(a));
                if (r.__dev_mock_encryption) return r.data;
            } catch  {}
            throw new Error("Web Crypto API missing: Cannot decrypt real secure data without HTTPS");
        }
        try {
            const a = At(e), n = a.slice(0, ht), r = a.slice(ht, ht + Ia), o = a.slice(ht + Ia);
            let s;
            typeof t == "string" ? s = await Ga(t, n) : s = t;
            const i = await me.subtle.decrypt({
                name: Va,
                iv: r
            }, s, o), c = new TextDecoder;
            return JSON.parse(c.decode(i));
        } catch (a) {
            throw W.error("Decryption failed:", a), new Error("密码错误或数据损坏");
        }
    };
    async function zc(e, t) {
        return await Ga(e, t);
    }
    function Et(e) {
        const t = new Uint8Array(e);
        let a = "";
        for(let n = 0; n < t.byteLength; n++)a += String.fromCharCode(t[n]);
        return typeof window < "u" ? window.btoa(a) : Buffer.from(a, "binary").toString("base64");
    }
    function At(e) {
        let t;
        typeof window < "u" ? t = window.atob(e) : t = Buffer.from(e, "base64").toString("binary");
        const a = t.length, n = new Uint8Array(a);
        for(let r = 0; r < a; r++)n[r] = t.charCodeAt(r);
        return n;
    }
    async function jc() {
        const e = await me.subtle.generateKey({
            name: "RSA-OAEP",
            modulusLength: 2048,
            publicExponent: new Uint8Array([
                1,
                0,
                1
            ]),
            hash: "SHA-256"
        }, !0, [
            "encrypt",
            "decrypt"
        ]), t = await me.subtle.exportKey("spki", e.publicKey);
        return {
            publicKey: Et(t),
            privateKey: e.privateKey
        };
    }
    async function Qc(e, t) {
        const a = At(e), n = await me.subtle.decrypt({
            name: "RSA-OAEP"
        }, t, a);
        return new TextDecoder().decode(n);
    }
    async function Xc(e) {
        const a = new TextEncoder().encode(e);
        return await me.subtle.digest("SHA-256", a);
    }
    Jc = async function(e, t) {
        if (!e || !e.startsWith("nodeauth:")) return e;
        const a = e.slice(9), n = At(a);
        if (n.byteLength < 12) throw new Error("invalid_payload_length");
        const r = n.slice(0, 12), o = n.slice(12), s = Array.isArray(t) ? t : [
            t
        ];
        let i;
        for (const c of s)try {
            const u = await me.subtle.importKey("raw", c, "AES-GCM", !1, [
                "decrypt"
            ]), y = await me.subtle.decrypt({
                name: "AES-GCM",
                iv: r
            }, u, o);
            return new TextDecoder().decode(y);
        } catch (u) {
            i = u;
        }
        throw i || new Error("Decryption failed with all provided keys");
    };
    async function Zc(e, t) {
        if (!e || e.startsWith("nodeauth:")) return e;
        const a = me.getRandomValues(new Uint8Array(12)), r = new TextEncoder().encode(e), o = await me.subtle.importKey("raw", t, "AES-GCM", !1, [
            "encrypt"
        ]), s = await me.subtle.encrypt({
            name: "AES-GCM",
            iv: a
        }, o, r), i = new Uint8Array(a.length + s.byteLength);
        return i.set(a, 0), i.set(new Uint8Array(s), a.length), `nodeauth:${Et(i.buffer)}`;
    }
    let el, tl, al, Ft, fe, La;
    Tt = Object.freeze(Object.defineProperty({
        __proto__: null,
        arrayBufferToBase64: Et,
        base64ToArrayBuffer: At,
        cryptoObj: me,
        decryptDataWithPassword: Ca,
        decryptWithRSAPrivateKey: Qc,
        deriveKeyDirectly: zc,
        deriveMaskingKeyFront: Xc,
        encryptDataWithPassword: Dr,
        generateRSAKeyPair: jc,
        maskSecretFront: Zc,
        shouldUseDevCryptoFallback: qa,
        unmaskSecretFront: Jc
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    el = 1e5;
    tl = 16;
    al = 12;
    Ft = window.location.hostname;
    fe = {
        isBiometricSupported () {
            return Ja() ? !!(window.PublicKeyCredential?.getClientExtensionCapabilities?.() || {}).prf : !1;
        },
        isLegacyBiometricSupported () {
            return Ja();
        },
        cancelCurrentCeremony () {
            try {
                vo.cancelCeremony();
            } catch  {}
        },
        async enrollBiometricCompatible (e = {}) {
            const t = {
                challenge: "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE",
                rp: {
                    name: "NodeAuth",
                    id: Ft
                },
                user: {
                    id: "nodeauth-compat",
                    name: e.email || e.username || "nodeauth",
                    displayName: `NodeAuth Lock (${e.email || e.username || "Account"})`
                },
                pubKeyCredParams: [
                    {
                        alg: -7,
                        type: "public-key"
                    }
                ],
                authenticatorSelection: {
                    authenticatorAttachment: "platform",
                    userVerification: "required"
                }
            };
            try {
                return (await Xa(t)).id;
            } catch (a) {
                throw W.error(`[AppLockService] Compat enrollment failed: ${a.message || a}`), a;
            }
        },
        async verifyBiometricCompatible (e, t = !1) {
            if (!e) throw new Error("MISSING_CRED_ID");
            t && this.cancelCurrentCeremony();
            const a = {
                challenge: "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE",
                allowCredentials: [
                    {
                        id: e,
                        type: "public-key"
                    }
                ],
                userVerification: "required",
                rpId: Ft
            };
            try {
                return !!await Qa(a);
            } catch (n) {
                throw n?.name !== "AbortError" && W.error(`[AppLockService] Compat auth failed: ${n.name}`), n;
            }
        },
        async enrollBiometric (e = {}) {
            const t = {
                challenge: "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE",
                rp: {
                    name: "NodeAuth",
                    id: Ft
                },
                user: {
                    id: "nodeauth-lock",
                    name: e.email || e.username || "nodeauth",
                    displayName: `NodeAuth Lock (${e.email || e.username || "Account"})`
                },
                pubKeyCredParams: [
                    {
                        alg: -7,
                        type: "public-key"
                    },
                    {
                        alg: -257,
                        type: "public-key"
                    }
                ],
                authenticatorSelection: {
                    userVerification: "required",
                    residentKey: "required",
                    requireResidentKey: !0
                },
                extensions: {
                    prf: {
                        enabled: !0
                    }
                }
            };
            try {
                const a = await Xa(t);
                if (!a.clientExtensionResults?.prf) throw new Error("E_PRF_NOT_SUPPORTED");
                const n = await this.getBiometricKey(a.id);
                if (!n) throw new Error("E_DERIVATION_FAILED");
                return {
                    key: n,
                    credId: a.id
                };
            } catch (a) {
                throw W.error(`[AppLockService] Enrollment failed: ${a.message || a}`), a;
            }
        },
        async getBiometricKey (e, t = !1) {
            t && this.cancelCurrentCeremony();
            const a = "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE", n = {
                challenge: a,
                allowCredentials: e ? [
                    {
                        id: e,
                        type: "public-key"
                    }
                ] : [],
                userVerification: "required",
                rpId: Ft,
                extensions: {
                    prf: {
                        eval: {
                            first: a
                        }
                    }
                }
            };
            try {
                const o = (await Qa(n)).clientExtensionResults?.prf;
                if (o?.results?.first) return new Uint8Array(o.results.first);
                throw new Error("PRF key not returned by hardware");
            } catch (r) {
                throw r?.name !== "AbortError" && W.error(`[AppLockService] Auth failed: ${r.name}`), r;
            }
        },
        async deriveKeyFromPin (e, t) {
            if (e.length !== 6) throw new Error("PIN must be 6 digits");
            const a = new TextEncoder, n = await crypto.subtle.importKey("raw", a.encode(e), {
                name: "PBKDF2"
            }, !1, [
                "deriveKey"
            ]);
            return await crypto.subtle.deriveKey({
                name: "PBKDF2",
                salt: t,
                iterations: el,
                hash: "SHA-256"
            }, n, {
                name: "AES-GCM",
                length: 256
            }, !1, [
                "encrypt",
                "decrypt"
            ]);
        },
        async encryptDeviceSalt (e, t) {
            const a = crypto.getRandomValues(new Uint8Array(al)), n = new TextEncoder, r = await crypto.subtle.encrypt({
                name: "AES-GCM",
                iv: a
            }, t, n.encode(e));
            return {
                encrypted: new Uint8Array(r),
                iv: a,
                salt: null
            };
        },
        async decryptDeviceSalt (e, t, a) {
            try {
                const n = await crypto.subtle.decrypt({
                    name: "AES-GCM",
                    iv: t
                }, a, e);
                return new TextDecoder().decode(n);
            } catch  {
                return null;
            }
        },
        generateSalt () {
            return crypto.getRandomValues(new Uint8Array(tl));
        }
    };
    La = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    pu = function(e) {
        let t = 0, a = 0, n = 0;
        const r = e.toUpperCase().replace(/=+$/, "").replace(/[^A-Z2-7]/g, ""), o = new Uint8Array(Math.ceil(r.length * 5 / 8));
        for(let s = 0; s < r.length; s++){
            const i = La.indexOf(r[s]);
            i !== -1 && (a = a << 5 | i, t += 5, t >= 8 && (o[n++] = a >>> t - 8 & 255, t -= 8));
        }
        return o.slice(0, n);
    };
    fu = function(e) {
        let t = 0, a = 0, n = "";
        const r = new Uint8Array(e);
        for(let o = 0; o < r.length; o++)for(a = a << 8 | r[o], t += 8; t >= 5;)n += La[a >>> t - 5 & 31], t -= 5;
        return t > 0 && (n += La[a << 5 - t & 31]), n;
    };
    mu = function(e) {
        const t = e.replace(/[^0-9a-fA-F]/g, "");
        if (t.length % 2 !== 0) return new Uint8Array(0);
        const a = new Uint8Array(t.length / 2);
        for(let n = 0; n < t.length; n += 2)a[n / 2] = parseInt(t.substr(n, 2), 16);
        return a;
    };
    gu = function(e) {
        return Array.from(new Uint8Array(e)).map((t)=>t.toString(16).padStart(2, "0")).join("");
    };
    hu = function(e) {
        const t = new Uint8Array(e.length);
        for(let a = 0; a < e.length; a++)t[a] = e.charCodeAt(a);
        return t;
    };
    yu = function(e) {
        return String.fromCharCode.apply(null, new Uint8Array(e));
    };
    bu = function(e) {
        try {
            const t = atob(e.trim()), a = new Uint8Array(t.length);
            for(let n = 0; n < t.length; n++)a[n] = t.charCodeAt(n);
            return a;
        } catch  {
            return new Uint8Array(0);
        }
    };
    vu = function(e) {
        const t = new Uint8Array(e);
        let a = "";
        for(let n = 0; n < t.byteLength; n++)a += String.fromCharCode(t[n]);
        return btoa(a);
    };
    xn = function() {
        const e = localStorage.getItem("app_time_offset"), t = e ? parseInt(e, 10) : 0;
        return Date.now() + t;
    };
    const fa = O(Date.now() / 1e3);
    let gt = null, Ut = 0, Mn = !1;
    Oa = jr(new Map);
    wu = function() {
        return {
            currentTime: fa,
            startTimer: ()=>{
                if (Ut++, Mn || (fa.value = xn() / 1e3, Mn = !0), !gt) {
                    const a = ()=>{
                        fa.value = xn() / 1e3;
                    };
                    a(), gt = setInterval(a, 1e3);
                }
            },
            stopTimer: ()=>{
                Ut--, Ut <= 0 && gt && (clearInterval(gt), gt = null, Ut = 0);
            }
        };
    };
    let Mr, rl, ol;
    It = at("appLock", ()=>{
        const e = O(!1), t = O(!1), a = O("none"), n = O(0), r = O(0), o = O(!1), s = O(0), i = O(0), c = O(!1), u = O(!1), y = O(null), g = O(null), d = O(null), m = O(null), p = async ()=>{
            if ([
                "biometric",
                "biometric_compat"
            ].includes(a.value)) try {
                const D = await ne("sys:sec:bio_enc_salt"), x = await ne("sys:sec:bio_cred_id");
                D && x && (y.value = {
                    encData: D,
                    credId: x
                });
            } catch (D) {
                W.error(`[AppLockStore] Pre-warm failed: ${D.message || D}`);
            }
        }, v = async ()=>{
            if (e.value) return;
            o.value = fe.isBiometricSupported() || fe.isLegacyBiometricSupported();
            const D = await ne("sys:sec:lock_mode") || "none";
            a.value = D;
            const x = !!await ne("sys:sec:enc_device_salt");
            D !== "none" && x && (t.value = !0, localStorage.removeItem("app_lock_last_hidden"), i.value = 0, p()), s.value = await ne("sys:sec:auto_lock_delay") || 0, document.addEventListener("visibilitychange", ()=>{
                if (a.value !== "none" && e.value && !c.value) {
                    if (document.visibilityState === "hidden") {
                        const N = Date.now();
                        i.value = N, localStorage.setItem("app_lock_last_hidden", N.toString()), Number(s.value) === 0 && X();
                    } else if (document.visibilityState === "visible") {
                        const N = localStorage.getItem("app_lock_last_hidden"), H = i.value || Number(N || 0);
                        !t.value && Number(s.value) > 0 && H > 0 && !u.value && (Date.now() - H) / 1e3 > Number(s.value) && X(), i.value = 0, localStorage.removeItem("app_lock_last_hidden");
                    }
                }
            }), e.value = !0;
        }, k = async (D)=>{
            const x = await ne("sys:sec:lock_mode");
            if (x && x !== "none") {
                t.value && (t.value = !0), p();
                return;
            }
            await de("sys:sec:device_salt", D), g.value = D, a.value = "none", t.value = !1;
        }, f = async ()=>{
            if (g.value) return g.value;
            if (!t.value && a.value === "none") {
                const D = await ne("sys:sec:device_salt");
                return D && (g.value = D), D;
            }
            return null;
        }, b = async ()=>{
            const D = await S();
            return D ? D[0] : null;
        }, S = async ()=>{
            if (d.value) return d.value;
            const D = await f();
            if (!D) return null;
            const { deriveMaskingKeyFront: x } = await te(async ()=>{
                const { deriveMaskingKeyFront: G } = await Promise.resolve().then(()=>Tt);
                return {
                    deriveMaskingKeyFront: G
                };
            }, void 0), N = D.split(","), H = await Promise.all(N.map((G)=>x(G.trim())));
            return d.value = H, H;
        }, h = async ()=>{
            if (m.value) return m.value;
            const D = await f();
            if (!D) return null;
            try {
                const { deriveKeyDirectly: x } = await te(async ()=>{
                    const { deriveKeyDirectly: G } = await Promise.resolve().then(()=>Tt);
                    return {
                        deriveKeyDirectly: G
                    };
                }, void 0);
                let N = await ne("sys:sec:vault_stable_salt");
                N || (N = crypto.getRandomValues(new Uint8Array(16)), await de("sys:sec:vault_stable_salt", N)), W.info("[AppLockStore] Deriving session vault key (PBKDF2 100k once)...");
                const H = await x(D, N);
                return m.value = H, H;
            } catch (x) {
                return W.error("[AppLockStore] Failed to derive vault key:", x), null;
            }
        }, P = async (D)=>{
            if (!D || D.length !== 6) throw new Error("PIN must be 6 digits");
            let x = g.value || await ne("sys:sec:device_salt");
            if (!x) throw new Error("System salt not found");
            const N = fe.generateSalt(), H = await fe.deriveKeyFromPin(D, N), G = await fe.encryptDeviceSalt(x, H);
            await de("sys:sec:enc_device_salt", {
                ...G,
                salt: N
            }), await de("sys:sec:lock_mode", "pin"), a.value = "pin", t.value = !1, await ke("sys:sec:device_salt");
        }, I = async (D)=>{
            if (n.value >= 3) {
                const G = Date.now(), ve = n.value >= 5 ? 3e5 : 3e4;
                if (G - r.value < ve) {
                    const Se = Math.ceil((ve - (G - r.value)) / 1e3);
                    throw new Error(`Too many attempts. Wait ${Se}s`);
                }
            }
            const x = await ne("sys:sec:enc_device_salt");
            if (!x) return !1;
            const N = await fe.deriveKeyFromPin(D, x.salt), H = await fe.decryptDeviceSalt(x.encrypted, x.iv, N);
            return H ? (g.value = H, t.value = !1, n.value = 0, u.value = !0, setTimeout(()=>{
                u.value = !1;
            }, 1e3), !0) : (n.value++, r.value = Date.now(), !1);
        }, A = async (D = {})=>{
            const x = fe.isBiometricSupported(), N = fe.isLegacyBiometricSupported();
            if (!x && !N) throw new Error("Biometric not supported");
            const H = await ne("sys:sec:device_salt") || g.value;
            if (!H) throw new Error("Unlocked state required");
            if (x) {
                const G = await fe.enrollBiometric(D);
                if (!G) return !1;
                const ve = await crypto.subtle.importKey("raw", G.key, {
                    name: "AES-GCM"
                }, !1, [
                    "encrypt"
                ]), Se = await fe.encryptDeviceSalt(H, ve);
                return await de("sys:sec:bio_enc_salt", Se), await de("sys:sec:bio_cred_id", G.credId), await ae("biometric"), p(), !0;
            } else {
                const G = await fe.enrollBiometricCompatible(D);
                if (!G) return !1;
                const ve = crypto.getRandomValues(new Uint8Array(32)), Se = await crypto.subtle.importKey("raw", ve, {
                    name: "AES-GCM"
                }, !1, [
                    "encrypt"
                ]), Pe = await fe.encryptDeviceSalt(H, Se);
                return await de("sys:sec:bio_wrap_key", ve), await de("sys:sec:bio_enc_salt", Pe), await de("sys:sec:bio_cred_id", G), await ae("biometric_compat"), p(), !0;
            }
        }, M = async (D = !1)=>{
            if (c.value && !D) return !1;
            const x = D;
            if (y.value || await p(), !y.value) return !1;
            c.value = !0;
            const { encData: N, credId: H } = y.value;
            try {
                let G = null;
                if (a.value === "biometric" ? G = await fe.getBiometricKey(H, x) : a.value === "biometric_compat" && await fe.verifyBiometricCompatible(H, x) && (G = await ne("sys:sec:bio_wrap_key")), G) {
                    const ve = await crypto.subtle.importKey("raw", G, {
                        name: "AES-GCM"
                    }, !1, [
                        "decrypt"
                    ]), Se = await fe.decryptDeviceSalt(N.encrypted, N.iv, ve);
                    if (Se) return g.value = Se, t.value = !1, n.value = 0, u.value = !0, setTimeout(()=>{
                        u.value = !1;
                    }, 1e3), !0;
                }
                return !1;
            } catch (G) {
                throw G;
            } finally{
                c.value = !1;
            }
        }, $ = async (D)=>{
            const x = await ne("sys:sec:enc_device_salt");
            if (!x) return !1;
            const N = await fe.deriveKeyFromPin(D, x.salt), H = await fe.decryptDeviceSalt(x.encrypted, x.iv, N);
            return H ? (await de("sys:sec:device_salt", H), g.value = H, await ke("sys:sec:enc_device_salt"), await ke("sys:sec:bio_enc_salt"), await ke("sys:sec:bio_cred_id"), await ae("none"), t.value = !1, !0) : !1;
        }, X = ()=>{
            g.value = null, d.value = null, m.value = null, Oa.clear(), t.value = !0, p();
        }, ae = async (D)=>{
            await de("sys:sec:lock_mode", D), a.value = D;
        };
        return {
            isInitialized: e,
            isLocked: t,
            lockMode: a,
            autoLockDelay: s,
            failedAttempts: n,
            isBiometricAvailable: o,
            isUnlocking: c,
            ignoreAutoLockTemporarily: u,
            init: v,
            setDeviceKey: k,
            getDeviceKey: f,
            getMaskingKey: b,
            getAllMaskingKeys: S,
            getCachedVaultKey: h,
            setupPin: P,
            unlockWithPin: I,
            enableBiometric: A,
            unlockWithBiometric: M,
            disableLock: $,
            updateLockMode: ae,
            setAutoLockDelay: async (D)=>{
                s.value = D, await de("sys:sec:auto_lock_delay", D);
                const x = K.global.t("security.auto_lock_delay_updated");
                De.success({
                    message: x,
                    grouping: !0
                });
            },
            lock: X,
            reset: ()=>{
                t.value = !1, a.value = "none", g.value = null, d.value = null, m.value = null, n.value = 0, y.value = null, Oa.clear();
            }
        };
    });
    ku = Object.freeze(Object.defineProperty({
        __proto__: null,
        useAppLockStore: It
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    xr = at("vault", ()=>{
        const e = It(), t = O(!1), a = O(!1), n = O(!1), r = async ()=>{
            const d = await ne("vault:data:main");
            t.value = !!d;
        }, o = async ()=>{
            const d = await e.getDeviceKey();
            if (!d) {
                if (e.isLocked) return {
                    vault: []
                };
                throw new Error("设备授权信息已失效，请重新登录");
            }
            const m = await ne("vault:data:main");
            if (!m) return {
                vault: []
            };
            try {
                const p = await e.getCachedVaultKey(), v = await ne("sys:sec:vault_stable_salt"), f = (typeof m == "string" ? (await te(async ()=>{
                    const { base64ToArrayBuffer: S } = await Promise.resolve().then(()=>Tt);
                    return {
                        base64ToArrayBuffer: S
                    };
                }, void 0)).base64ToArrayBuffer(m) : m).slice(0, 16);
                return v && f.every((S, h)=>S === v[h]) && p ? await Ca(m, p) : await Ca(m, d);
            } catch  {
                return {
                    vault: []
                };
            }
        }, s = async ({ serverTotal: d, delta: m = 0, localCount: p = void 0 } = {})=>{
            if (p !== void 0) await de("vault:meta:local_count", p);
            else if (await ne("vault:meta:local_count") === void 0) {
                const f = await o();
                await de("vault:meta:local_count", f.vault?.length || 0);
            }
            let v = await ne("vault:meta:server_total") || 0;
            d !== void 0 ? v = d : m !== 0 && (v = Math.max(0, v + m)), await de("vault:meta:server_total", v);
        }, i = async (d)=>{
            const m = await e.getDeviceKey();
            if (!m) throw new Error("设备授权信息已失效，请重新登录");
            const p = await e.getCachedVaultKey(), v = await ne("sys:sec:vault_stable_salt"), k = await Dr(d, p || m, v);
            await de("vault:data:main", k), await s({
                localCount: d.vault?.length || 0
            }), t.value = !0;
        };
        return {
            hasVault: t,
            isDirty: a,
            hasDecryptionError: n,
            init: r,
            getData: o,
            markDirty: ()=>{
                a.value = !0;
            },
            clearDirty: ()=>{
                a.value = !1;
            },
            saveData: i,
            updateMetadata: s,
            deleteItems: async (d)=>{
                if (!d || d.length === 0) return;
                const m = await o();
                if (m && m.vault) {
                    const p = m.vault.filter((v)=>!d.includes(v.id));
                    await i({
                        vault: p,
                        categoryStats: m.categoryStats || []
                    });
                }
            },
            unlock: async ()=>!0,
            setup: async ()=>{},
            reset: ()=>{
                a.value = !1, t.value = !1, n.value = !1, Oa.clear();
            }
        };
    });
    nl = at("vaultSync", ()=>{
        const e = O([]), t = O(!1), a = O(!1), n = async ()=>{
            if (!a.value) try {
                const d = await ne("vault:sync:queue");
                if (d && Array.isArray(d)) {
                    e.value = d;
                    const m = _t();
                    d.forEach((p)=>{
                        p.status === "conflict" && m.registerConflict(p.id);
                    });
                }
            } finally{
                a.value = !0;
            }
        }, r = async ()=>{
            await de("vault:sync:queue", JSON.parse(JSON.stringify(e.value)));
        }, o = we(()=>e.value.length > 0), s = (d)=>e.value.some((m)=>m.id === d), i = async (d, m, p)=>{
            a.value || await n(), u(d, m, p), await r();
        }, c = async (d)=>{
            a.value || await n();
            for (const m of d)u(m.type, m.id, m.data);
            await r();
        }, u = (d, m, p)=>{
            const v = e.value.findIndex((k)=>k.id === m);
            if (v > -1) {
                const k = e.value[v];
                if (k.type === "create" && d === "delete") {
                    e.value.splice(v, 1);
                    return;
                }
                if (k.type === "delete" && d === "delete") return;
                k.type === "create" && d === "update" ? k.data = {
                    ...k.data,
                    ...p
                } : k.type === "update" && d === "update" ? k.data = {
                    ...k.data,
                    ...p
                } : e.value[v] = {
                    id: m,
                    type: d,
                    data: p,
                    timestamp: Date.now()
                };
            } else {
                const k = p?.updatedAt;
                e.value.push({
                    id: m,
                    type: d,
                    data: p,
                    baselineUpdatedAt: k,
                    timestamp: Date.now()
                });
            }
        };
        typeof window < "u" && window.addEventListener("online", async ()=>{
            const { useOfflineStore: d } = await te(async ()=>{
                const { useOfflineStore: p } = await Promise.resolve().then(()=>$c);
                return {
                    useOfflineStore: p
                };
            }, void 0), m = d();
            if (o.value && !m.isOffline) try {
                const { vaultService: p } = await te(async ()=>{
                    const { vaultService: v } = await import("./vaultService-BGQQc2Oq.js").then(async (m)=>{
                        await m.__tla;
                        return m;
                    }).then((k)=>k.a);
                    return {
                        vaultService: v
                    };
                }, __vite__mapDeps([0,1,2,3,4]));
                await p.syncOfflineActions();
            } catch (p) {
                console.warn("[Sync-Store] Remote trigger failed:", p);
            }
        });
        const y = async ()=>{
            e.value = [], await ke("vault:sync:queue");
        };
        return n(), {
            syncQueue: e,
            isSyncing: t,
            isInitialized: a,
            hasPendingChanges: o,
            isItemPending: s,
            enqueueAction: i,
            enqueueActions: c,
            clearQueue: y,
            initQueue: n,
            saveQueue: r,
            resolveConflict: async (d, m)=>{
                const p = e.value.findIndex((k)=>k.id === d);
                if (p === -1) return;
                m === "force" ? (e.value[p].data.force = !0, e.value[p].status = "pending") : m === "discard" && e.value.splice(p, 1), _t().removeConflict(d), await r();
            }
        };
    });
    Mr = new wo({
        defaultOptions: {
            queries: {
                retry: 1,
                refetchOnWindowFocus: !1,
                staleTime: 1e3 * 60 * 5
            }
        }
    });
    nt = at("authUserInfo", ()=>{
        const e = It(), t = nl(), a = O({}), n = O(!1), r = O(!1), o = O(!1), s = O(""), i = O(""), c = O(!1), u = O(null), y = async ()=>{
            try {
                const { generateRSAKeyPair: h } = await te(async ()=>{
                    const { generateRSAKeyPair: I } = await Promise.resolve().then(()=>Tt);
                    return {
                        generateRSAKeyPair: I
                    };
                }, void 0), P = await h();
                return u.value = P.privateKey, P.publicKey;
            } catch  {
                return null;
            }
        }, g = async (h)=>{
            if (!h || h.length <= 64 || !u.value) return h;
            try {
                const { decryptWithRSAPrivateKey: P } = await te(async ()=>{
                    const { decryptWithRSAPrivateKey: I } = await Promise.resolve().then(()=>Tt);
                    return {
                        decryptWithRSAPrivateKey: I
                    };
                }, void 0);
                if (h.includes(".")) {
                    const I = h.split(".");
                    return (await Promise.all(I.map((M)=>P(M, u.value)))).join("");
                } else return await P(h, u.value);
            } catch  {
                return h;
            }
        }, d = ()=>{
            c.value = !0;
        }, m = ()=>{
            c.value = !1;
        }, p = ()=>{
            n.value = !0;
        }, v = async (h, P = !1, I = "", A = "", M = "")=>{
            a.value = h, o.value = P, s.value = I, i.value = M, await de("auth:user:profile", h), await de("auth:user:needsEmergency", P), A && await e.setDeviceKey(A);
        }, k = async ()=>{
            const h = await ne("auth:user:profile");
            h && (a.value = h);
            const P = await ne("auth:user:needsEmergency");
            P != null && (o.value = P);
        }, f = async ()=>{
            const h = xr();
            e.reset(), h.reset(), await qc(), await t.clearQueue(), Mr.clear(), a.value = {}, o.value = !1, s.value = "", i.value = "", n.value = !0;
        };
        return {
            userInfo: a,
            isInitialized: n,
            isVerifying: c,
            needsEmergency: o,
            tempEncryptionKey: s,
            tempLicenseKey: i,
            isLoggingOut: r,
            setUserInfo: v,
            clearUserInfo: f,
            logout: async ()=>{
                r.value = !0;
                let h = null;
                try {
                    h = (await te(()=>Promise.resolve().then(()=>Jl), void 0)).default;
                } catch  {}
                Pa.logout().catch(()=>{});
                try {
                    const P = new Promise((I, A)=>setTimeout(()=>A(new Error("clearUserInfo timeout")), 3e3));
                    await Promise.race([
                        f(),
                        P
                    ]);
                } catch (P) {
                    W.error("[Logout] Error clearing user info:", P), sessionStorage.removeItem("app_vault_session_key");
                }
                try {
                    h ? await h.push("/login") : window.location.href = "/login";
                } catch  {
                    window.location.href = "/login";
                } finally{
                    r.value = !1;
                }
            },
            fetchUserInfo: async ()=>{
                const h = await y(), P = await Pa.fetchMe(h);
                if (P && P.success) {
                    let I = P.deviceKey || "";
                    return I && (I = await g(I)), await v(P.userInfo, !!P.needsEmergency, P.encryptionKey || "", I, P.license || ""), !0;
                } else return await f(), !1;
            },
            init: k,
            startVerifying: d,
            stopVerifying: m,
            markInitialized: p,
            generateAndSetRSAKeys: y,
            decryptDeviceKey: g
        };
    });
    Fr = at("theme", ()=>{
        const e = O(localStorage.getItem("app_theme_mode") || "auto"), t = O(!1), a = ()=>{
            o(), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ()=>{
                e.value === "auto" && o();
            });
        }, n = (s)=>{
            e.value = s, localStorage.setItem("app_theme_mode", s), o();
        }, r = ()=>{
            const s = t.value ? "light" : "dark";
            n(s);
        }, o = ()=>{
            let s = !1;
            e.value === "auto" ? s = window.matchMedia("(prefers-color-scheme: dark)").matches : s = e.value === "dark", t.value = s, s ? document.documentElement.classList.add("dark") : document.documentElement.classList.remove("dark");
        };
        return {
            themeMode: e,
            isDark: t,
            initTheme: a,
            setThemeMode: n,
            toggleTheme: r
        };
    });
    Xt = (e, t)=>{
        const a = e.__vccOpts || e;
        for (const [n, r] of t)a[n] = r;
        return a;
    };
    rl = {
        name: "iconLocales"
    };
    ol = {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        width: "24",
        height: "24"
    };
    function sl(e, t, a, n, r, o) {
        return F(), re("svg", ol, [
            ...t[0] || (t[0] = [
                B("path", {
                    fill: "currentColor",
                    d: "M5 15v2a2 2 0 0 0 2 2h3v2H7a4 4 0 0 1-4-4v-2zm13-5l4.4 11h-2.16l-1.2-3h-4.09l-1.2 3h-2.15L16 10zm-1 2.89L15.75 16h2.5zM8 2v2h4v7H8v3H6v-3H2V4h4V2zm9 1a4 4 0 0 1 4 4v2h-2V7a2 2 0 0 0-2-2h-3V3zM6 6H4v3h2zm4 0H8v3h2z"
                }, null, -1)
            ])
        ]);
    }
    let cl, ll, ul, dl, _l, pl, fl, ml, gl, Ur, hl, yl, bl, vl, wl, kl, Br, El, Al, Tl, Sl, Pl, Il, Cl, Ll;
    il = Xt(rl, [
        [
            "render",
            sl
        ]
    ]);
    cl = {
        class: "header-left"
    };
    ll = {
        key: 0,
        class: "header-center"
    };
    ul = {
        class: "header-page-title"
    };
    dl = {
        class: "header-right"
    };
    _l = {
        key: 0,
        class: "guest-actions"
    };
    pl = {
        key: 1,
        class: "mobile-search-wrapper"
    };
    fl = {
        key: 2,
        class: "mobile-actions"
    };
    ml = {
        key: 3,
        class: "user-profile"
    };
    gl = {
        class: "username"
    };
    Ur = {
        __name: "theHeader",
        setup (e) {
            const { locale: t } = pt(), a = Na(), n = Bn(), r = Pt(), o = _t(), s = nt(), i = Fr(), c = O(null);
            Ie(()=>r.isSearchVisible, (m)=>{
                m && Qr(()=>{
                    c.value?.focus();
                });
            });
            const u = {
                vault: "menu.vault",
                "add-vault": "menu.add",
                "mobile-data": "menu.migration",
                "mobile-settings": "menu.settings",
                "settings-appearance": "menu.appearance",
                "migration-export": "migration.export",
                "migration-import": "migration.import",
                backups: "menu.backup",
                tools: "menu.tools",
                "settings-passkey": "menu.passkey",
                "settings-about": "menu.about",
                "settings-language": "menu.language",
                "settings-theme": "menu.theme",
                "settings-layout": "settings.display_layout",
                "settings-security": "menu.security",
                "settings-devices": "security.devices",
                "settings-trash": "security.trash_settings",
                "settings-pin": "security.pin_settings"
            }, y = ()=>{
                const m = t.value === "zh-CN" ? "en-US" : "zh-CN";
                Wc(m);
            }, g = ()=>{
                a.path === "/" ? r.homeTabReset++ : n.push("/");
            }, d = {
                "totp-secret": "tools.totp_secret_title",
                "apps-review": "tools.apps_review_title",
                password: "tools.password_gen_title",
                "time-sync": "tools.time_sync_title",
                "qr-parser": "tools.qr_parser_title"
            };
            return (m, p)=>{
                const v = Ra, k = so, f = Yt, b = lo, S = _o;
                return F(), re("header", {
                    class: $t([
                        "header",
                        {
                            "is-mobile-subpage": C(r).isMobile && C(r).canGoBack
                        }
                    ])
                }, [
                    B("div", cl, [
                        C(r).isMobile && C(r).canGoBack ? (F(), Te(v, {
                            key: 0,
                            circle: "",
                            link: "",
                            icon: C(Hn),
                            onClick: p[0] || (p[0] = (h)=>C(r).goBack()),
                            class: "header-back-btn"
                        }, null, 8, [
                            "icon"
                        ])) : he("", !0),
                        !C(r).isMobile || !C(r).canGoBack ? (F(), re("a", {
                            key: 1,
                            href: "#",
                            onClick: Xr(g, [
                                "prevent"
                            ]),
                            class: "header-home-link"
                        }, [
                            B("div", {
                                class: "header-logo",
                                onClick: p[1] || (p[1] = (...h)=>C(r).resetHomeTab && C(r).resetHomeTab(...h))
                            }, [
                                p[7] || (p[7] = B("img", {
                                    src: To,
                                    alt: "NodeAuth",
                                    class: "header-logo-img"
                                }, null, -1)),
                                p[8] || (p[8] = B("h2", {
                                    class: "header-logo-text"
                                }, "NodeAuth", -1)),
                                V(Wn, {
                                    name: "tag-fade"
                                }, {
                                    default: ce(()=>[
                                            C(o).isManualOffline ? (F(), Te(k, {
                                                key: 0,
                                                size: "small",
                                                type: "warning",
                                                effect: "dark",
                                                class: "status-tag manual-offline"
                                            }, {
                                                default: ce(()=>[
                                                        Ge(ye(m.$t("common.offline_tag")), 1)
                                                    ]),
                                                _: 1
                                            })) : C(o).isPhysicalOffline ? (F(), Te(k, {
                                                key: 1,
                                                size: "small",
                                                type: "danger",
                                                effect: "dark",
                                                class: "status-tag passive-offline"
                                            }, {
                                                default: ce(()=>[
                                                        Ge(ye(m.$t("common.network_error_tag")), 1)
                                                    ]),
                                                _: 1
                                            })) : he("", !0)
                                        ]),
                                    _: 1
                                })
                            ])
                        ])) : he("", !0)
                    ]),
                    C(r).isMobile && C(r).canGoBack ? (F(), re("div", ll, [
                        B("h2", ul, ye(C(r).activeSubTool ? m.$t(d[C(r).activeSubTool]) : m.$t(u[C(r).app_active_tab])), 1)
                    ])) : he("", !0),
                    B("div", dl, [
                        C(a).meta.requiresAuth ? he("", !0) : (F(), re("div", _l, [
                            V(v, {
                                circle: "",
                                icon: C(i).isDark ? C(io) : C(co),
                                onClick: C(i).toggleTheme,
                                class: "header-action-btn"
                            }, null, 8, [
                                "icon",
                                "onClick"
                            ]),
                            V(v, {
                                circle: "",
                                icon: il,
                                title: m.$i18n.locale === "zh-CN" ? "English" : "切换语言",
                                onClick: y,
                                class: "header-action-btn"
                            }, null, 8, [
                                "title"
                            ])
                        ])),
                        C(r).isMobile && C(r).isSearchVisible ? (F(), re("div", pl, [
                            V(b, {
                                ref_key: "mobileSearchInput",
                                ref: c,
                                modelValue: C(r).searchQuery,
                                "onUpdate:modelValue": p[2] || (p[2] = (h)=>C(r).searchQuery = h),
                                placeholder: m.$t("search.placeholder"),
                                clearable: "",
                                class: "header-search-input"
                            }, {
                                prefix: ce(()=>[
                                        C(r).isLoadingSearching && C(r).searchQuery ? (F(), Te(f, {
                                            key: 0,
                                            class: "is-loading"
                                        }, {
                                            default: ce(()=>[
                                                    V(C(ma))
                                                ]),
                                            _: 1
                                        })) : (F(), Te(f, {
                                            key: 1
                                        }, {
                                            default: ce(()=>[
                                                    V(C(ja))
                                                ]),
                                            _: 1
                                        }))
                                    ]),
                                _: 1
                            }, 8, [
                                "modelValue",
                                "placeholder"
                            ]),
                            V(v, {
                                link: "",
                                onClick: p[3] || (p[3] = (h)=>C(r).toggleSearch(!1)),
                                class: "search-cancel-btn"
                            }, {
                                default: ce(()=>[
                                        Ge(ye(m.$t("common.cancel")), 1)
                                    ]),
                                _: 1
                            })
                        ])) : he("", !0),
                        C(r).isMobile && C(a).meta.requiresAuth && C(r).app_active_tab === "vault" && !C(r).isSearchVisible ? (F(), re("div", fl, [
                            V(v, {
                                circle: "",
                                onClick: p[4] || (p[4] = (h)=>C(r).toggleSearch(!0)),
                                class: "header-action-btn shadow-btn"
                            }, {
                                default: ce(()=>[
                                        C(r).isLoadingSearching ? (F(), Te(f, {
                                            key: 0,
                                            class: "is-loading"
                                        }, {
                                            default: ce(()=>[
                                                    V(C(ma))
                                                ]),
                                            _: 1
                                        })) : (F(), Te(f, {
                                            key: 1
                                        }, {
                                            default: ce(()=>[
                                                    V(C(ja))
                                                ]),
                                            _: 1
                                        }))
                                    ]),
                                _: 1
                            }),
                            V(v, {
                                circle: "",
                                type: "primary",
                                icon: C(uo),
                                onClick: p[5] || (p[5] = (h)=>C(r).setActiveTab("add-vault")),
                                class: "header-add-btn shadow-btn"
                            }, null, 8, [
                                "icon"
                            ])
                        ])) : he("", !0),
                        !C(r).isMobile && C(a).meta.requiresAuth ? (F(), re("div", ml, [
                            V(S, {
                                size: 32,
                                src: C(s).userInfo?.avatar || "",
                                onError: p[6] || (p[6] = (h)=>!0)
                            }, {
                                default: ce(()=>[
                                        Ge(ye(C(s).userInfo?.username ? C(s).userInfo.username.charAt(0).toUpperCase() : "?"), 1)
                                    ]),
                                _: 1
                            }, 8, [
                                "src"
                            ]),
                            B("span", gl, ye(C(s).userInfo?.username || "NodeAuth"), 1)
                        ])) : he("", !0)
                    ])
                ], 2);
            };
        }
    };
    hl = {
        class: "global-footer"
    };
    yl = {
        class: "footer-content"
    };
    bl = {
        key: 0
    };
    vl = [
        "title"
    ];
    wl = {
        key: 0,
        class: "commit-hash"
    };
    kl = {
        __name: "theFooter",
        setup (e) {
            const t = Pt(), a = "__DIST_COMMIT_HASH__", n = "3.0.9";
            return (r, o)=>(F(), re("footer", hl, [
                    B("div", yl, [
                        B("p", null, [
                            Ge(" ©" + ye(new Date().getFullYear()) + " ", 1),
                            o[2] || (o[2] = B("a", {
                                href: "https://github.com/nodeauth/nodeauth-worker",
                                target: "_blank",
                                rel: "noopener noreferrer"
                            }, "NodeAuth", -1)),
                            C(t).isMobile ? he("", !0) : (F(), re("span", bl, [
                                ...o[0] || (o[0] = [
                                    B("span", {
                                        class: "divider"
                                    }, "|", -1),
                                    Ge(" A Secure 2FA Management Tool ", -1)
                                ])
                            ])),
                            B("span", {
                                class: "version-info",
                                title: `Commit Hash: ${C(a)}`
                            }, [
                                o[1] || (o[1] = B("span", {
                                    class: "divider"
                                }, "|", -1)),
                                Ge(" v" + ye(C(n)), 1),
                                C(a) && C(a) !== "unknown" ? (F(), re("span", wl, " (" + ye(C(a)) + ")", 1)) : he("", !0)
                            ], 8, vl)
                        ])
                    ])
                ]));
        }
    };
    Br = Xt(kl, [
        [
            "__scopeId",
            "data-v-e48f96a8"
        ]
    ]);
    El = {
        class: "layout-main-content"
    };
    Al = {
        class: "text-16 ls-1"
    };
    Tl = {
        __name: "mainLayout",
        setup (e) {
            const t = Pt(), a = nt(), n = we(()=>t.isMobile ? {
                    minHeight: "440px"
                } : {
                    paddingLeft: t.isSidebarCollapsed ? "64px" : "240px",
                    minHeight: "520px",
                    transition: "padding-left 0.3s"
                });
            let r = 0, o = 0;
            const s = O(0), i = O(!1), c = O(!1), u = (d)=>{
                !t.isMobile || !t.canGoBack || (r = d.touches[0].clientX, o = Date.now(), s.value = 0, c.value = !1, i.value = r < 50);
            }, y = (d)=>{
                if (!i.value) return;
                const m = d.touches[0].clientX;
                if (s.value = Math.max(0, m - r), s.value >= 50 && !c.value) {
                    if ("vibrate" in navigator) try {
                        navigator.vibrate(25);
                    } catch  {}
                    c.value = !0;
                }
                s.value < 40 && (c.value = !1);
            }, g = (d)=>{
                if (!i.value) return;
                const m = d.changedTouches[0].clientX, p = Date.now() - o;
                m - r > 50 && p < 1500 && t.goBack(), i.value = !1, s.value = 0, c.value = !1;
            };
            return (d, m)=>{
                const p = Yt;
                return F(), re("div", {
                    class: "layout-main",
                    onTouchstart: u,
                    onTouchmove: y,
                    onTouchend: g
                }, [
                    C(t).isMobile && C(r) < 50 && s.value > 5 ? (F(), re("div", {
                        key: 0,
                        class: "swipe-back-feedback",
                        style: Ya({
                            opacity: Math.min(s.value / 100, .9),
                            transform: `translateY(-50%) translateX(${Math.min(s.value - 45, 15)}px) scale(${.8 + Math.min(s.value / 350, .4)})`
                        })
                    }, [
                        V(p, null, {
                            default: ce(()=>[
                                    V(C(Hn))
                                ]),
                            _: 1
                        })
                    ], 4)) : he("", !0),
                    V(Ur),
                    B("main", El, [
                        C(a).isVerifying ? (F(), re("div", {
                            key: 0,
                            class: "flex-column flex-center text-secondary content-loading-container",
                            style: Ya(C(n))
                        }, [
                            V(p, {
                                class: "is-loading mb-20 text-primary",
                                size: 48
                            }, {
                                default: ce(()=>[
                                        V(C(ma))
                                    ]),
                                _: 1
                            }),
                            B("p", Al, ye(d.$t("common.loading_data")), 1)
                        ], 4)) : (F(), Te(C($n), {
                            key: 1
                        }))
                    ]),
                    C(t).isMobile ? he("", !0) : (F(), Te(Br, {
                        key: 1
                    }))
                ], 32);
            };
        }
    };
    Sl = {
        class: "layout-blank"
    };
    Pl = {
        class: "layout-blank-content"
    };
    Il = {
        __name: "blankLayout",
        setup (e) {
            return (t, a)=>(F(), re("div", Sl, [
                    V(Ur),
                    B("main", Pl, [
                        V(C($n))
                    ]),
                    V(Br)
                ]));
        }
    };
    Cl = {
        name: "iconFingerprint"
    };
    Ll = {
        fill: "currentColor",
        width: "1em",
        height: "1em",
        viewBox: "0 0 512 512",
        xmlns: "http://www.w3.org/2000/svg"
    };
    function Ol(e, t, a, n, r, o) {
        return F(), re("svg", Ll, [
            ...t[0] || (t[0] = [
                B("path", {
                    d: "M390.42,75.28a10.45,10.45,0,0,1-5.32-1.44C340.72,50.08,302.35,40,256.35,40c-45.77,0-89.23,11.28-128.76,33.84C122,77,115.11,74.8,111.87,69a12.4,12.4,0,0,1,4.63-16.32A281.81,281.81,0,0,1,256.35,16c49.23,0,92.23,11.28,139.39,36.48a12,12,0,0,1,4.85,16.08A11.3,11.3,0,0,1,390.42,75.28Zm-330.79,126a11.73,11.73,0,0,1-6.7-2.16,12.26,12.26,0,0,1-2.78-16.8c22.89-33.6,52-60,86.69-78.48C209.42,65,302.35,64.72,375.16,103.6c34.68,18.48,63.8,44.64,86.69,78a12.29,12.29,0,0,1-2.78,16.8,11.26,11.26,0,0,1-16.18-2.88c-20.8-30.24-47.15-54-78.36-70.56-66.34-35.28-151.18-35.28-217.29.24-31.44,16.8-57.79,40.8-78.59,71A10,10,0,0,1,59.63,201.28ZM204.1,491a10.66,10.66,0,0,1-8.09-3.6C175.9,466.48,165,453,149.55,424c-16-29.52-24.27-65.52-24.27-104.16,0-71.28,58.71-129.36,130.84-129.36S387,248.56,387,319.84a11.56,11.56,0,1,1-23.11,0c0-58.08-48.32-105.36-107.72-105.36S148.4,261.76,148.4,319.84c0,34.56,7.39,66.48,21.49,92.4,14.8,27.6,25,39.36,42.77,58.08a12.67,12.67,0,0,1,0,17A12.44,12.44,0,0,1,204.1,491Zm165.75-44.4c-27.51,0-51.78-7.2-71.66-21.36a129.1,129.1,0,0,1-55-105.36,11.57,11.57,0,1,1,23.12,0,104.28,104.28,0,0,0,44.84,85.44c16.41,11.52,35.6,17,58.72,17a147.41,147.41,0,0,0,24-2.4c6.24-1.2,12.25,3.12,13.4,9.84a11.92,11.92,0,0,1-9.47,13.92A152.28,152.28,0,0,1,369.85,446.56ZM323.38,496a13,13,0,0,1-3-.48c-36.76-10.56-60.8-24.72-86-50.4-32.37-33.36-50.16-77.76-50.16-125.28,0-38.88,31.9-70.56,71.19-70.56s71.2,31.68,71.2,70.56c0,25.68,21.5,46.56,48.08,46.56s48.08-20.88,48.08-46.56c0-90.48-75.13-163.92-167.59-163.92-65.65,0-125.75,37.92-152.79,96.72-9,19.44-13.64,42.24-13.64,67.2,0,18.72,1.61,48.24,15.48,86.64,2.32,6.24-.69,13.2-6.7,15.36a11.34,11.34,0,0,1-14.79-7,276.39,276.39,0,0,1-16.88-95c0-28.8,5.32-55,15.72-77.76,30.75-67,98.94-110.4,173.6-110.4,105.18,0,190.71,84.24,190.71,187.92,0,38.88-31.9,70.56-71.2,70.56s-71.2-31.68-71.2-70.56C303.5,293.92,282,273,255.42,273s-48.08,20.88-48.08,46.56c0,41,15.26,79.44,43.23,108.24,22,22.56,43,35,75.59,44.4,6.24,1.68,9.71,8.4,8.09,14.64A11.39,11.39,0,0,1,323.38,496Z"
                }, null, -1)
            ])
        ]);
    }
    let Rl, Dl, xl, Ml, Fl, Ul, Bl, Wl, $l, Hl, Vl;
    Nl = Xt(Cl, [
        [
            "render",
            Ol
        ]
    ]);
    Rl = {
        key: 0,
        class: "security-lock-overlay"
    };
    Dl = {
        class: "lock-panel"
    };
    xl = {
        class: "lock-header"
    };
    Ml = {
        class: "lock-icon-circle"
    };
    Fl = {
        class: "keypad"
    };
    Ul = [
        "onClick"
    ];
    Bl = {
        class: "lock-footer mt-20"
    };
    Wl = {
        __name: "appLockOverlay",
        setup (e) {
            const { t } = pt(), a = It(), n = nt(), r = Na(), o = we(()=>a.isLocked && r.meta.requiresAuth && !r.meta.skipPinLock), s = O(""), i = O(!1), c = (p)=>{
                W.info(`[PWA-Debug] ${p}`);
            }, u = (p)=>{
                s.value.length < 6 && (s.value += p);
            }, y = ()=>{
                s.value = s.value.slice(0, -1);
            }, g = async (p = !1)=>{
                if (o.value) try {
                    c(p ? "👉 用户手动触发生物识别" : "🤖 系统探测到前台激活，尝试自动唤起"), await a.unlockWithBiometric(p) && (c("✅ 解锁成功"), De.success(t("security.unlocked")));
                } catch (v) {
                    const k = v?.name || v?.message;
                    if (c(`❌ 验证异常: ${k}`), !p && (k === "NotAllowedError" || k === "AbortError")) {
                        W.warn("[PWA-AppLock] Auto-prompt blocked by OS (Expected behavior on iOS)");
                        return;
                    }
                    p && W.error(`Biometric Auth Error: ${v.message || v}`);
                }
            }, d = ()=>{
                document.visibilityState === "visible" && o.value && (c("监测到 App 回到前台"), setTimeout(()=>g(!1), 500));
            };
            Kt(()=>{
                document.addEventListener("visibilitychange", d), o.value && setTimeout(()=>g(!1), 500);
            }), Jr(()=>{
                document.removeEventListener("visibilitychange", d);
            }), Ie(()=>a.isLocked, (p)=>{
                p && (c("系统锁定状态激活"), setTimeout(()=>g(!1), 500));
            }), Ie(s, async (p)=>{
                p.length === 6 && !a.isUnlocking && (await a.unlockWithPin(p) ? (s.value = "", De.success(t("security.unlocked"))) : (i.value = !0, setTimeout(()=>{
                    i.value = !1, s.value = "";
                }, 500)));
            });
            const m = ()=>{
                qn.confirm(t("security.reset_confirm_message"), t("security.reset_confirm_title"), {
                    confirmButtonText: t("common.confirm"),
                    cancelButtonText: t("common.cancel"),
                    type: "warning",
                    customClass: "lock-reset-confirm"
                }).then(async ()=>{
                    await n.logout(), await Promise.all([
                        ke("sys:sec:enc_device_salt"),
                        ke("sys:sec:lock_mode"),
                        ke("sys:sec:bio_cred_id"),
                        ke("sys:sec:bio_enc_salt"),
                        ke("sys:sec:bio_wrap_key")
                    ]), localStorage.clear(), window.location.reload();
                });
            };
            return (p, v)=>{
                const k = Yt, f = Ra;
                return F(), Te(Wn, {
                    name: "el-fade-in"
                }, {
                    default: ce(()=>[
                            o.value ? (F(), re("div", Rl, [
                                B("div", Dl, [
                                    B("div", xl, [
                                        B("div", Ml, [
                                            V(k, {
                                                size: 32
                                            }, {
                                                default: ce(()=>[
                                                        V(C(Vn))
                                                    ]),
                                                _: 1
                                            })
                                        ]),
                                        B("h2", null, ye(p.$t("security.app_locked")), 1),
                                        B("p", null, ye(p.$t("security.enter_pin_to_unlock")), 1)
                                    ]),
                                    B("div", {
                                        class: $t([
                                            "pin-display mb-30",
                                            {
                                                shake: i.value
                                            }
                                        ])
                                    }, [
                                        (F(), re(Wt, null, za(6, (b)=>B("div", {
                                                key: b,
                                                class: $t([
                                                    "pin-dot",
                                                    {
                                                        "is-filled": s.value.length >= b
                                                    }
                                                ])
                                            }, null, 2)), 64))
                                    ], 2),
                                    B("div", Fl, [
                                        (F(), re(Wt, null, za(9, (b)=>B("button", {
                                                key: b,
                                                onClick: (S)=>u(b.toString())
                                            }, ye(b), 9, Ul)), 64)),
                                        [
                                            "biometric",
                                            "biometric_compat"
                                        ].includes(C(a).lockMode) ? (F(), re("button", {
                                            key: 0,
                                            class: "btn-extra btn-biometric",
                                            onClick: v[0] || (v[0] = (b)=>g(!0))
                                        }, [
                                            V(k, null, {
                                                default: ce(()=>[
                                                        V(Nl)
                                                    ]),
                                                _: 1
                                            })
                                        ])) : (F(), re("button", {
                                            key: 1,
                                            class: "btn-extra",
                                            onClick: v[1] || (v[1] = (b)=>s.value = "")
                                        }, "C")),
                                        B("button", {
                                            onClick: v[2] || (v[2] = (b)=>u("0"))
                                        }, "0"),
                                        B("button", {
                                            class: "btn-extra",
                                            onClick: y
                                        }, [
                                            V(k, null, {
                                                default: ce(()=>[
                                                        V(C(po))
                                                    ]),
                                                _: 1
                                            })
                                        ])
                                    ]),
                                    B("div", Bl, [
                                        V(f, {
                                            link: "",
                                            type: "info",
                                            onClick: m
                                        }, {
                                            default: ce(()=>[
                                                    Ge(ye(p.$t("security.forgot_pin")), 1)
                                                ]),
                                            _: 1
                                        })
                                    ])
                                ])
                            ])) : he("", !0)
                        ]),
                    _: 1
                });
            };
        }
    };
    $l = Xt(Wl, [
        [
            "__scopeId",
            "data-v-b45d7f82"
        ]
    ]);
    Hl = "__NODEAUTH_EXT_PUBKEY__";
    Vl = "NODEAUTH_EXT_PAYLOAD";
    function Fn() {
        try {
            return new URL(window.location.href).searchParams.get("source") === "extension" || sessionStorage.getItem("oauth_source") === "extension";
        } catch  {
            return !1;
        }
    }
    function ql() {
        try {
            const e = window[Hl];
            return !e || typeof e != "string" ? null : (JSON.parse(e), e);
        } catch  {
            return null;
        }
    }
    async function Gl(e, t) {
        const a = await crypto.subtle.importKey("jwk", JSON.parse(e), {
            name: "ECDH",
            namedCurve: "P-256"
        }, !1, []), n = await crypto.subtle.generateKey({
            name: "ECDH",
            namedCurve: "P-256"
        }, !0, [
            "deriveKey"
        ]), r = await crypto.subtle.deriveKey({
            name: "ECDH",
            public: a
        }, n.privateKey, {
            name: "AES-GCM",
            length: 256
        }, !1, [
            "encrypt"
        ]), o = crypto.getRandomValues(new Uint8Array(12)), s = new TextEncoder().encode(JSON.stringify(t)), i = await crypto.subtle.encrypt({
            name: "AES-GCM",
            iv: o
        }, r, s), c = await crypto.subtle.exportKey("jwk", n.publicKey);
        return {
            pubKeyJwk: JSON.stringify(c),
            ciphertext: btoa(String.fromCharCode(...new Uint8Array(i))),
            iv: btoa(String.fromCharCode(...o))
        };
    }
    Kl = function() {
        async function e(t, a) {
            if (!Fn()) return !1;
            W.info("[ExtBridge] 检测到扩展程序登录上下文，开始握手...");
            try {
                let n = null;
                for(let c = 0; c < 20 && (n = ql(), !n); c++)await new Promise((u)=>setTimeout(u, 50));
                if (!n) return W.warn("[ExtBridge] 等待超时，未找到插件注入的 ECDH 公钥，握手中止。可能插件未正确安装或权限不足。"), !1;
                let r = a;
                r || (r = new URL(window.location.href).searchParams.get("ext_device_id") || sessionStorage.getItem("oauth_ext_device_id"));
                const o = await Pa.requestExtensionSession(r || crypto.randomUUID());
                if (!o?.success || !o?.token) return W.warn("[ExtBridge] 插件会话申请失败：", o), !1;
                const s = o.token, i = await Gl(n, {
                    token: s,
                    deviceSalt: t
                });
                return window.postMessage({
                    type: Vl,
                    ...i
                }, window.location.origin), W.info("[ExtBridge] 握手成功，加密载荷已广播。"), fo({
                    title: K.global.t("auth.ext_auth_success_title"),
                    message: K.global.t("auth.ext_auth_success_desc"),
                    type: "success",
                    duration: 1e4
                }), !0;
            } catch (n) {
                return W.error(`[ExtBridge] 握手过程发生异常：${n.message || n}`), !1;
            }
        }
        return {
            tryHandshake: e,
            isExtensionContext: Fn
        };
    };
    let Yl, zl, jl;
    Yl = {
        key: 1,
        class: "app-blur-overlay"
    };
    zl = {
        class: "blur-content"
    };
    jl = {
        __name: "app",
        setup (e) {
            const { locale: t } = pt(), a = we(()=>t.value === "zh-CN" ? go : ho), n = Na();
            Bn();
            const r = Pt(), o = _t(), s = It(), i = we(()=>n.meta.layout === "blank" || !n.meta.requiresAuth ? Il : Tl);
            Ie(()=>r.showMobileMenu, (p)=>{
                p ? document.body.style.overflow = "hidden" : document.body.style.overflow = "";
            });
            const c = ()=>{
                r.isMobile = window.innerWidth < 768;
            }, u = O(!1), y = we(()=>o.isPhysicalOffline && !u.value);
            Ie(()=>o.isPhysicalOffline, (p)=>{
                p && (u.value = !1);
            });
            const g = O(!1), d = ()=>{
                g.value = document.hidden;
            }, m = ()=>{
                const p = ()=>{
                    o.isOffline || (W.info("Initiating background prefetching of advanced capabilities..."), Promise.allSettled([
                        te(()=>import("./dataExport-IVPoVwGz.js"), __vite__mapDeps([5,6,4,7,8,9,1,2,0,3,10,11,12,13,14,15,16,17,18,19])),
                        te(()=>import("./dataImport-Dr0V6bl3.js"), __vite__mapDeps([20,6,4,7,9,1,2,0,3,10,11,12,13,14,15,17,18,8,21])),
                        te(()=>import("./dataBackup-DaB1yyXk.js"), __vite__mapDeps([22,6,4,7,9,1,2,0,3,10,11,12,13,14,15,17,18])),
                        te(()=>import("./utilityTools-DgFuq5Bh.js").then(async (m)=>{
                                await m.__tla;
                                return m;
                            }), __vite__mapDeps([23,1,2,6,4,7,24,14,15])),
                        te(()=>import("./dataMigrationService-Se8KbM8H.js").then(async (m)=>{
                                await m.__tla;
                                return m;
                            }), __vite__mapDeps([9,1,2,0,3,4,10,11,6,7,12,13,14,15])),
                        te(()=>import("./passkeySettings-DnC3C_5g.js"), __vite__mapDeps([25,6,4,7,26,1,2,14,17,18,15])),
                        te(()=>import("./emergency-CulsYGzG.js"), __vite__mapDeps([27,6,4,7,1,2,14,15]))
                    ]));
                };
                window.requestIdleCallback ? window.setTimeout(()=>window.requestIdleCallback(p), 5e3) : window.setTimeout(p, 8e3);
            };
            return Kt(()=>{
                c(), o.initNetworkStatus(), s.init(), window.addEventListener("resize", c), document.addEventListener("visibilitychange", d), m();
                const p = nt(), { tryHandshake: v, isExtensionContext: k } = Kl();
                setTimeout(async ()=>{
                    if (k() && p.userInfo?.id) {
                        const f = async ()=>{
                            const b = await s.getDeviceKey();
                            if (b) {
                                const h = new URL(window.location.href).searchParams.get("ext_device_id") || sessionStorage.getItem("oauth_ext_device_id");
                                if (h && (W.info("[App] 捕获到扩展配对请求，且用户已登录，发起热握手..."), await v(b, h))) {
                                    const I = new URL(window.location.href);
                                    I.searchParams.delete("source"), I.searchParams.delete("ext_device_id"), window.history.replaceState({}, document.title, I.toString());
                                }
                            }
                        };
                        if (!s.isLocked) await f();
                        else {
                            const b = Ie(()=>s.isLocked, async (S)=>{
                                S || (b(), await f());
                            });
                        }
                    }
                }, 500);
            }), Zr(()=>{
                window.removeEventListener("resize", c), document.removeEventListener("visibilitychange", d);
            }), (p, v)=>{
                const k = yo, f = Yt, b = mo;
                return F(), Te(b, {
                    locale: a.value,
                    "z-index": 5e3
                }, {
                    default: ce(()=>[
                            B("div", {
                                class: $t([
                                    "app-container",
                                    {
                                        "is-blank-layout": C(n).meta.layout === "blank" || !C(n).meta.requiresAuth
                                    }
                                ])
                            }, [
                                V($l),
                                y.value ? (F(), Te(k, {
                                    key: 0,
                                    title: p.$t("common.offline_mode"),
                                    type: "warning",
                                    "show-icon": "",
                                    center: "",
                                    closable: "",
                                    class: "global-offline-banner",
                                    onClose: v[0] || (v[0] = (S)=>u.value = !0)
                                }, null, 8, [
                                    "title"
                                ])) : he("", !0),
                                C(r).appGhostMode && g.value && !C(s).isLocked ? (F(), re("div", Yl, [
                                    B("div", zl, [
                                        V(f, {
                                            size: 48
                                        }, {
                                            default: ce(()=>[
                                                    V(C(Vn))
                                                ]),
                                            _: 1
                                        }),
                                        B("p", null, ye(p.$t("security.ghost_mode_active")), 1)
                                    ])
                                ])) : he("", !0),
                                (F(), Te(eo(i.value)))
                            ], 2)
                        ]),
                    _: 1
                }, 8, [
                    "locale"
                ]);
            };
        }
    };
    Ql = St({
        name: "AsyncLoading",
        setup () {
            const e = (a)=>{
                try {
                    return K.global.t(a);
                } catch  {
                    return a;
                }
            };
            return Kt(()=>{
                if (document.getElementById("async-loading-styles")) return;
                const a = document.createElement("style");
                a.id = "async-loading-styles", a.textContent = `
                @keyframes async-progress-flow {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                .async-progress-bar {
                    width: 200px;
                    height: 3px;
                    background: rgba(64, 158, 255, 0.1);
                    border-radius: 4px;
                    overflow: hidden;
                    position: relative;
                    margin-top: 16px;
                }
                .async-progress-inner {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 50%;
                    height: 100%;
                    background: var(--el-color-primary);
                    border-radius: 4px;
                    animation: async-progress-flow 1.5s infinite ease-in-out;
                    box-shadow: 0 0 8px var(--el-color-primary);
                }
            `, document.head.appendChild(a);
            }), ()=>Ce("div", {
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        minHeight: "400px",
                        width: "100%",
                        backgroundColor: "transparent"
                    }
                }, [
                    Ce("div", {
                        style: {
                            fontSize: "16px",
                            color: "var(--el-text-color-regular)",
                            fontWeight: "500",
                            letterSpacing: "1px"
                        }
                    }, e("common.resource_loading")),
                    Ce("div", {
                        class: "async-progress-bar"
                    }, [
                        Ce("div", {
                            class: "async-progress-inner"
                        })
                    ])
                ]);
        }
    });
    it = function(e) {
        return to({
            loader: async ()=>{
                W.info("[AsyncComponent] Starting to load component...");
                try {
                    const t = await e();
                    return W.info("[AsyncComponent] Component loaded successfully"), t;
                } catch (t) {
                    throw W.error("[AsyncComponent] Component load failed:", t), t;
                }
            },
            loadingComponent: Ql,
            errorComponent: St({
                name: "AsyncError",
                props: [
                    "error"
                ],
                setup (t) {
                    W.error("[AsyncComponent] Rendering error component:", t.error);
                    const a = (n)=>{
                        try {
                            return K.global.t(n);
                        } catch  {
                            return n;
                        }
                    };
                    return ()=>Ce("div", {
                            style: {
                                padding: "40px",
                                textAlign: "center"
                            }
                        }, [
                            Ce(bo, {
                                description: a("common.loading_failed")
                            }, {
                                default: ()=>Ce(Ra, {
                                        type: "primary",
                                        onClick: ()=>window.location.reload()
                                    }, a("common.refresh"))
                            })
                        ]);
                }
            }),
            delay: 200,
            timeout: 15e3,
            onError (t, a, n, r) {
                r <= 2 ? (W.warn(`[AsyncComponent] Loading failed, retrying (${r}/2)...`, t), setTimeout(()=>a(), 500)) : n();
            }
        });
    };
    const Xl = [
        {
            path: "/",
            name: "Home",
            component: it(()=>te(()=>import("./home-CDOrzepo.js").then(async (m)=>{
                        await m.__tla;
                        return m;
                    }).then((e)=>e.h), __vite__mapDeps([28,6,4,7,24,1,2,29]))),
            meta: {
                requiresAuth: !0
            }
        },
        {
            path: "/login",
            name: "Login",
            component: it(()=>te(()=>import("./login-DWfbpGd1.js").then(async (m)=>{
                        await m.__tla;
                        return m;
                    }), __vite__mapDeps([30,6,4,7,1,2,11,26,14,15]))),
            meta: {
                guestOnly: !0
            }
        },
        {
            path: "/oauth/callback",
            name: "OAuthCallback",
            component: it(()=>te(()=>import("./oauthCallback-D-7MdHAr.js"), __vite__mapDeps([31,6,4,7,1,2,14,15]))),
            meta: {
                requiresAuth: !1
            }
        },
        {
            path: "/callback/:provider",
            name: "ProviderCallback",
            component: it(()=>te(()=>import("./oauthCallback-D-7MdHAr.js"), __vite__mapDeps([31,6,4,7,1,2,14,15]))),
            meta: {
                requiresAuth: !1
            }
        },
        {
            path: "/health",
            name: "HealthCheck",
            component: it(()=>te(()=>import("./healthCheck-qIq64cWj.js"), __vite__mapDeps([32,6,4,7,1,2,14,15,33]))),
            meta: {
                guestOnly: !1,
                requiresAuth: !1
            }
        },
        {
            path: "/emergency",
            name: "Emergency",
            component: it(()=>te(()=>import("./emergency-CulsYGzG.js"), __vite__mapDeps([27,6,4,7,1,2,14,15]))),
            meta: {
                requiresAuth: !0,
                skipPinLock: !0
            }
        }
    ], Ze = ao({
        history: no(),
        routes: Xl
    });
    Ze.beforeEach(async (e)=>{
        const t = nt(), a = !!(t.userInfo && t.userInfo.id);
        if (e.meta.requiresAuth && !a) return "/login";
        if (e.meta.guestOnly && a) return t.isLoggingOut ? !0 : {
            path: "/",
            query: e.query
        };
        if (a) {
            if (t.needsEmergency && e.path !== "/emergency") return "/emergency";
            if (!t.needsEmergency && e.path === "/emergency") return "/";
        }
        return !t.isInitialized && (e.meta.requiresAuth || e.meta.guestOnly) ? (t.startVerifying(), t.fetchUserInfo().then((n)=>{
            t.markInitialized(), t.stopVerifying(), !n && e.meta.requiresAuth && Ze.replace("/login"), n && e.meta.guestOnly && Ze.replace({
                path: "/",
                query: e.query
            });
        }).catch(()=>{
            t.markInitialized(), t.stopVerifying();
        })) : t.isInitialized || t.markInitialized(), !0;
    });
    Ze.onError((e, t)=>{
        W.error("Router navigation error:", e), (e.message.match(/Failed to fetch dynamically imported module/i) || e.message.match(/Importing a module script failed/i) || e.message.match(/Loading chunk/i)) && (navigator.onLine ? window.location.reload() : qn.alert(K.global.t("pwa.offline_feature_error_desc") || "The advanced feature requires a network connection to download its necessary components for the first time. Please connect to the internet and try again.", K.global.t("pwa.offline_feature_error_title") || "Network Required", {
            confirmButtonText: K.global.t("common.confirm") || "OK",
            type: "warning",
            center: !0
        }));
    });
    const Jl = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Ze
    }, Symbol.toStringTag, {
        value: "Module"
    })), Je = ro(jl), Zl = oo();
    Je.use(Zl);
    Je.use(K);
    const eu = Fr();
    eu.initTheme();
    const tu = Ao({
        immediate: !0,
        onNeedRefresh () {
            te(async ()=>{
                const { ElNotification: e } = await import("./element-plus-CCPnjKpy.js").then((t)=>t.av);
                return {
                    ElNotification: e
                };
            }, __vite__mapDeps([6,4,7])).then(({ ElNotification: e })=>{
                e({
                    title: K.global.t("pwa.update_available") || "Update Available",
                    message: `
          <div style="line-height: 1.5; font-size: 14px; margin-bottom: 5px;">
            🎉 ${K.global.t("pwa.update_ready") || "A new version is ready!"}
          </div>
          <div>
            <button 
              style="background: var(--el-color-primary); color: white; border: none; padding: 5px 12px; border-radius: 4px; cursor: pointer; font-size: 13px;"
              id="pwa-refresh-btn"
            >
              ${K.global.t("pwa.pwa_refresh") || "Refresh Now"}
            </button>
          </div>
        `,
                    dangerouslyUseHTMLString: !0,
                    type: "success",
                    duration: 0
                }), setTimeout(()=>{
                    const t = document.getElementById("pwa-refresh-btn");
                    t && (t.onclick = ()=>tu(!0));
                }, 100);
            });
        }
    });
    Je.use(ko, {
        queryClient: Mr
    });
    const au = xr(), nu = nt();
    Promise.all([
        au.init(),
        nu.init()
    ]).then(()=>{
        Je.use(Ze), Je.mount("#app");
    }).catch((e)=>{
        W.error("[Main] Initialization failed:", e), Je.use(Ze), Je.mount("#app");
    });
});
export { Ql as A, Ue as B, de as C, Wc as D, qa as E, Nl as F, Jc as G, It as H, il as I, nt as J, Kl as K, pt as L, Pt as M, _t as N, Fr as O, wu as P, xr as Q, nl as R, Xt as _, To as a, ku as b, hu as c, Qe as d, Pa as e, pu as f, bu as g, yu as h, fu as i, vu as j, gu as k, it as l, Tt as m, me as n, Ca as o, _u as p, Dr as q, xn as r, ne as s, Oa as t, mu as u, K as v, du as w, W as x, $c as y, ke as z, __tla };
