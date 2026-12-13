const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vaultService-oCNnIsWu.js","assets/pdf-utils-dRdNPLPO.js","assets/compression-utils-BzBbrBKd.js","assets/resourceRegistry-sDyJb3qT.js","assets/vue-core-DW8rIolU.js","assets/dataExport-Dcr713Vo.js","assets/element-plus-BXkXtotA.js","assets/element-plus-CqJ-3YyC.css","assets/iconProtonAuth-BJZRHaqr.js","assets/dataMigrationService-CmRwlXan.js","assets/wa-sqlite-CPsif24c.js","assets/qr-utils-DDUo68xP.js","assets/argon2-browser-CauNdgj2.js","assets/hash-wasm-Dup_VHWH.js","assets/simplewebauthn-3qpiAaRi.js","assets/tanstack-query-CWdaVIeG.js","assets/common-C8Qpi9NR.js","assets/dataExport-BViWmYxM.css","assets/dataImport-BFVfVb6I.js","assets/iconLastPassAuth-Dzq1WYNN.js","assets/dataBackup-BR4JuKEs.js","assets/utilityTools-C773pUxT.js","assets/iconToolbox-BseMf491.js","assets/passkeySettings-CIZOM_AR.js","assets/webAuthnService-FRdVkYx_.js","assets/emergency-XZzDZ12O.js","assets/home-Da_7mU3u.js","assets/home-wjBgacGz.css","assets/login-ByvyzhU6.js","assets/oauthCallback-Dt6AkUAY.js","assets/healthCheck-KLg9aew4.js","assets/healthCheck-Bucvp3VH.css"])))=>i.map(i=>d[i]);
import { _ as ie, __tla as __tla_0 } from "./pdf-utils-dRdNPLPO.js";
import { w as cs, aD as ke, O as Zn, aa as O, aj as ls, g as Y, u as xt, a3 as eo, x as us, G as ds, y as _s, a2 as yt, A as Ne, r as N, a as ps, F as mt, v as Qe, a8 as fs, a6 as x, l as W, i as C, av as $a, aw as to, V as ms, at as b, j as _e, k as re, aI as Ba, aF as D, q as pe, al as U, b as Va, W as Tt, Y as wa, R as ao, a4 as no, ac as cn, ad as We, au as gs, o as ln, U as hs, $ as ys, ag as vs, t as bs, n as ws, s as ks, h as Es, m as As } from "./vue-core-DW8rIolU.js";
import { C as Ie, $ as oo, e as vt, X as Wa, aS as Ss, aG as Ts, u as Xe, aB as ka, aO as un, w as so, aK as Ps, d as Is, aD as Jt, a1 as Cs, D as Ha, ac as Ls, m as Os, ay as Ns, t as Rs, aW as Ds, ax as ro, b3 as xs, s as Ms, a as qa, P as Fs, ag as Us, a7 as $s, k as Bs, b4 as Vs, an as Ws, r as Hs } from "./element-plus-BXkXtotA.js";
import { s as dn, a as _n, W as qs, b as pn } from "./simplewebauthn-3qpiAaRi.js";
import { Q as Gs, V as Ks } from "./tanstack-query-CWdaVIeG.js";
import "./compression-utils-BzBbrBKd.js";
let t_, pl, Se, Oe, ge, ou, _l, tn, Rl, Al, wt, it, $e, bt, Mt, ht, es, T_, Jo, Cl, Be, js, nn, P_, k_, tt, Da, y_, A_, E_, v_, S_, w_, dt, Dt, be, Ma, h_, Xo, jn, ce, Ua, b_, te, Su, g_, q;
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
        for (const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);
        new MutationObserver((n)=>{
            for (const s of n)if (s.type === "childList") for (const r of s.addedNodes)r.tagName === "LINK" && r.rel === "modulepreload" && o(r);
        }).observe(document, {
            childList: !0,
            subtree: !0
        });
        function a(n) {
            const s = {};
            return n.integrity && (s.integrity = n.integrity), n.referrerPolicy && (s.referrerPolicy = n.referrerPolicy), n.crossOrigin === "use-credentials" ? s.credentials = "include" : n.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin", s;
        }
        function o(n) {
            if (n.ep) return;
            n.ep = !0;
            const s = a(n);
            fetch(n.href, s);
        }
    })();
    const He = {
        DEBUG: 0,
        INFO: 1,
        WARN: 2,
        ERROR: 3
    }, fn = {
        debug: He.DEBUG,
        info: He.INFO,
        warn: He.WARN,
        error: He.ERROR
    };
    class zs {
        constructor(){
            this.level = He.INFO, this.setLevel("warn");
        }
        setLevel(t) {
            if (typeof t == "string") {
                const a = t.toLowerCase();
                fn[a] !== void 0 && (this.level = fn[a]);
            } else typeof t == "number" && (this.level = t);
        }
        formatMessage(t, a) {
            return `[${new Date().toLocaleTimeString()}] [${t.toUpperCase()}] ${a}`;
        }
        debug(t, ...a) {
            this.level <= He.DEBUG && console.log(this.formatMessage("debug", t), ...a);
        }
        info(t, ...a) {
            this.level <= He.INFO && console.info(this.formatMessage("info", t), ...a);
        }
        warn(t, ...a) {
            this.level <= He.WARN && console.warn(this.formatMessage("warn", t), ...a);
        }
        error(t, ...a) {
            this.level <= He.ERROR && console.error(this.formatMessage("error", t), ...a);
        }
    }
    q = new zs;
    function Ys(e = {}) {
        const { immediate: t = !1, onNeedReload: a, onNeedRefresh: o, onOfflineReady: n, onRegistered: s, onRegisteredSW: r, onRegisterError: i } = e;
        let l, c;
        const m = async (d = !0)=>{
            await c;
        };
        async function f() {
            if ("serviceWorker" in navigator) {
                if (l = await ie(async ()=>{
                    const { Workbox: d } = await import("./workbox-window.prod.es5-BBnX5xw4.js");
                    return {
                        Workbox: d
                    };
                }, []).then(({ Workbox: d })=>new d("/sw.js", {
                        scope: "/",
                        type: "classic"
                    })).catch((d)=>{
                    i?.(d);
                }), !l) return;
                l.addEventListener("activated", (d)=>{
                    (d.isUpdate || d.isExternal) && (a ? a() : window.location.reload());
                }), l.addEventListener("installed", (d)=>{
                    d.isUpdate || n?.();
                }), l.register({
                    immediate: t
                }).then((d)=>{
                    r ? r("/sw.js", d) : s?.(d);
                }).catch((d)=>{
                    i?.(d);
                });
            }
        }
        return c = f(), m;
    }
    js = "/logo.svg";
    const Yt = typeof window < "u", Je = (e, t = !1)=>t ? Symbol.for(e) : Symbol(e), Qs = (e, t, a)=>Xs({
            l: e,
            k: t,
            s: a
        }), Xs = (e)=>JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), fe = (e)=>typeof e == "number" && isFinite(e), io = (e)=>Ka(e) === "[object Date]", st = (e)=>Ka(e) === "[object RegExp]", Ga = (e)=>ae(e) && Object.keys(e).length === 0, le = Object.assign, Js = Object.create, Q = (e = null)=>Js(e);
    let mn;
    const je = ()=>mn || (mn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : Q()), Zs = Object.prototype.hasOwnProperty;
    function Re(e, t) {
        return Zs.call(e, t);
    }
    function he(e, t) {
        const a = e[t];
        return Re(e, t) ? a : void 0;
    }
    function co(e) {
        return Re(Object.prototype, e);
    }
    const oe = Array.isArray, ne = (e)=>typeof e == "function", R = (e)=>typeof e == "string", Z = (e)=>typeof e == "boolean", G = (e)=>e !== null && typeof e == "object", er = (e)=>G(e) && ne(e.then) && ne(e.catch), lo = Object.prototype.toString, Ka = (e)=>lo.call(e), ae = (e)=>Ka(e) === "[object Object]", uo = (e)=>e == null ? "" : oe(e) || ae(e) && e.toString === lo ? JSON.stringify(e, null, 2) : String(e);
    function za(e, t = "") {
        return e.reduce((a, o, n)=>n === 0 ? a + o : a + t + o, "");
    }
    function tr(e, t) {
        typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
    }
    function Ea(e) {
        return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
    }
    function ar(e) {
        return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    const nr = /^javascript:/i, or = /^(?:href|xlink:href|src|action|formaction)$/i, _o = /&#(?:x([0-9a-f]+)|(\d+));?/gi, sr = /&(?:Tab|NewLine);/g, rr = /&colon;?/gi, ir = /[\u0000-\u0020\u007f-\u009f]/g, cr = /^on\w/i, lr = /^srcdoc$/i, ur = /^(?:base|animate|set|script|plaintext)$/i, dr = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, da = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, _a = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, Vt = /<!--(?:>|->|[\s\S]*?--!?>)/y;
    function po(e, t, a) {
        const o = t || a;
        if (!o) return e;
        const n = Number.parseInt(o, t ? 16 : 10);
        return n <= 127 ? String.fromCharCode(n) : e;
    }
    function fo(e) {
        const t = e.replace(_o, po).replace(sr, "").replace(rr, ":").replace(ir, "");
        return nr.test(t);
    }
    function _r(e) {
        const t = /url\s*\(/gi;
        let a = "", o = 0, n;
        for(; (n = t.exec(e)) !== null;){
            const s = n.index, r = t.lastIndex - 1;
            let i = r + 1, l = 1, c = null;
            for(; i < e.length; i++){
                const d = e[i];
                if (c) {
                    d === c && (c = null);
                    continue;
                }
                if (d === '"' || d === "'") c = d;
                else if (d === "(") l++;
                else if (d === ")" && (l--, l === 0)) break;
            }
            if (l !== 0) break;
            const m = e.slice(r + 1, i).trim(), f = m.startsWith('"') && m.endsWith('"') || m.startsWith("'") && m.endsWith("'") ? m.slice(1, -1).trim() : m;
            a += e.slice(o, s), a += fo(f) ? "url(about:blank)" : e.slice(s, i + 1), o = i + 1;
        }
        return a + e.slice(o);
    }
    function pr(e, t) {
        if (or.test(e) && fo(t)) return "about:blank";
        const a = e.toLowerCase() === "style" ? _r(t) : t;
        return ar(a);
    }
    function at(e) {
        return e.replace(/</g, "&lt;");
    }
    function fr(e, t, a, o) {
        let n = e;
        if (cr.test(e) ? (o.eventHandler = !0, n = `&#111;n${e.slice(2)}`) : lr.test(e) && (o.srcdoc = !0, n = `&#115;${e.slice(1)}`), t === void 0) return n;
        const s = a || "";
        return `${n}=${s}${pr(e, t)}${s}`;
    }
    const Fe = 0, gn = 1, mr = 2, gr = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, hr = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, yr = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, vr = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, br = /^(?:foreignobject|desc|title)$/, wr = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, mo = /^(?:mi|mo|mn|ms|mtext)$/, kr = /^(?:text\/html|application\/xhtml\+xml)$/i;
    function Aa(e) {
        return e.replace(/[A-Z]+/g, (t)=>t.toLowerCase());
    }
    function Er(e, t) {
        return !!e && e.namespace !== Fe && (!e.integration || mo.test(e.name) && (t === "mglyph" || t === "malignmark")) && !(e.name === "annotation-xml" && t === "svg");
    }
    function Ar(e, t) {
        return hr.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
    }
    function Ya(e, t, a) {
        let o = "";
        for(let n = e.length - 1; n >= t; n--){
            const s = e[n];
            s.namespace === Fe && s.name === "form" ? a[s.part] = at(a[s.part]) : o += `</${s.name}>`;
        }
        return e.length = t, o;
    }
    function go(e, t) {
        let a = e.length;
        for(; a > 0 && e[a - 1].namespace !== Fe && !e[a - 1].integration;)a--;
        return Ya(e, a, t);
    }
    function Sr(e, t, a, o, n) {
        const s = t.length + 1;
        let r = "";
        const i = e[e.length - 1];
        if (Er(i, a)) {
            if (!Ar(a, o)) return n || e.push({
                name: a,
                namespace: i.namespace,
                integration: i.namespace === gn ? br.test(a) : mo.test(a) || a === "annotation-xml" && kr.test((o.get("encoding") || "").replace(_o, po)),
                part: s
            }), r;
            r = go(e, t);
        }
        if (yr.test(a)) for(let l = e.length - 1; l >= 0; l--){
            const c = e[l];
            if (c.namespace === Fe ? vr.test(c.name) : c.integration) break;
            if (c.namespace === Fe && c.name === "p") {
                r += Ya(e, l, t);
                break;
            }
        }
        if (!wr.test(a)) return a === "svg" || a === "math" ? n || e.push({
            name: a,
            namespace: a === "svg" ? gn : mr,
            integration: !1,
            part: s
        }) : gr.test(a) || e.push({
            name: a,
            namespace: Fe,
            integration: !1,
            part: s
        }), r;
    }
    function Tr(e, t, a) {
        let o = "";
        (a === "p" || a === "br") && (o = go(e, t));
        let n = e.length - 1;
        for(; n >= 0 && e[n].namespace !== Fe && e[n].name !== a;)n--;
        if (!(n >= 0 && e[n].namespace !== Fe)) for(; n >= 0 && !(e[n].namespace === Fe && e[n].name === a);)n--;
        return n < 0 ? a === "br" || a === "p" ? o : void 0 : (o += Ya(e, n + 1, t), e.length = n, o);
    }
    function ho(e, t, a) {
        da.lastIndex = t;
        const o = da.exec(e);
        if (!o) return;
        const [, n, s] = o;
        let r = o[0];
        const i = new Map;
        let l;
        for(_a.lastIndex = da.lastIndex; l = _a.exec(e);){
            const [c, m, f, d, h, g, w, E] = l;
            if (f) {
                const p = _a.lastIndex;
                return [
                    n ? e.slice(t, p) : r + c,
                    s,
                    p,
                    !n && m.endsWith("/"),
                    i
                ];
            }
            if (h && !w) break;
            if (!n) {
                const p = h ? g : E, v = Aa(d);
                i.has(v) || i.set(v, p || ""), r += m + fr(d, p, h, a);
            }
        }
        return [
            r,
            s,
            -1,
            !1,
            i
        ];
    }
    function Pr(e, t, a) {
        for(let o = e.indexOf("</", t); o !== -1; o = e.indexOf("</", o + 2)){
            const n = ho(e, o, {});
            if (n && n[1].toLowerCase() === a.toLowerCase()) return n[2] === -1 ? -1 : o;
        }
        return -1;
    }
    function Ir(e) {
        const t = {}, a = [], o = [];
        let n = 0, s;
        for(; (s = e.indexOf("<", n)) !== -1;){
            a.push(e.slice(n, s)), n = s + 1;
            const r = ho(e, s, t);
            if (r) {
                const [i, l, c, m, f] = r;
                if (c === -1) {
                    t.unclosed = !0, a.push(at(e.slice(s))), n = e.length;
                    break;
                }
                if (n = c, i[1] === "/") {
                    const d = Tr(o, a, Aa(l));
                    d === void 0 ? t.closed = !0 : (d && (t.closed = !0), a.push(d + i));
                } else if (ur.test(l)) t.element = !0, a.push(at(i));
                else {
                    let d = "";
                    if (dr.test(l)) {
                        const g = Pr(e, c, l);
                        if (g === -1) {
                            t.unclosed = !0, a.push(at(i));
                            continue;
                        }
                        d = at(e.slice(c, g)), n = g;
                    }
                    const h = Sr(o, a, Aa(l), f, m);
                    h === void 0 ? (t.closed = !0, a.push(at(i) + d)) : a.push(h, i + d);
                }
                continue;
            }
            if (Vt.lastIndex = s, Vt.test(e)) {
                a.push(e.slice(s, Vt.lastIndex)), n = Vt.lastIndex;
                continue;
            }
            e.startsWith("<!--", s) && (t.unclosed = !0), a.push("&lt;");
        }
        a.push(e.slice(n));
        for(let r = o.length - 1; r >= 0; r--){
            const i = o[r];
            t.closed = !0, i.namespace === Fe && i.name === "form" ? a[i.part] = at(a[i.part]) : a.push(`</${i.name}>`);
        }
        return a.join("");
    }
    const hn = (e)=>!G(e) || oe(e);
    function zt(e, t) {
        if (hn(e) || hn(t) || t === Object.prototype) throw new Error("Invalid value");
        const a = [
            {
                src: e,
                des: t
            }
        ];
        for(; a.length;){
            const { src: o, des: n } = a.pop();
            Object.keys(o).forEach((s)=>{
                if (s === "__proto__") return;
                const r = o[s];
                if (oe(r)) {
                    const i = [];
                    i.length = r.length, n[s] = i, a.push({
                        src: r,
                        des: i
                    });
                } else G(r) ? ((!G(n[s]) || oe(n[s])) && (n[s] = Q()), a.push({
                    src: r,
                    des: n[s]
                })) : n[s] = r;
            });
        }
    }
    function Cr(e, t, a) {
        return {
            line: e,
            column: t,
            offset: a
        };
    }
    function Sa(e, t, a) {
        return {
            start: e,
            end: t
        };
    }
    const z = {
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
    }, Lr = 17;
    function Zt(e, t, a = {}) {
        const { domain: o, messages: n, args: s } = a, r = e, i = new SyntaxError(String(r));
        return i.code = e, t && (i.location = t), i.domain = o, i;
    }
    function Or(e) {
        throw e;
    }
    const xe = " ", Nr = "\r", we = `
`, Rr = "\u2028", Dr = "\u2029";
    function xr(e) {
        const t = e;
        let a = 0, o = 1, n = 1, s = 0;
        const r = (S)=>t[S] === Nr && t[S + 1] === we, i = (S)=>t[S] === we, l = (S)=>t[S] === Dr, c = (S)=>t[S] === Rr, m = (S)=>r(S) || i(S) || l(S) || c(S), f = ()=>a, d = ()=>o, h = ()=>n, g = ()=>s, w = (S)=>r(S) || l(S) || c(S) ? we : t[S], E = ()=>w(a), p = ()=>w(a + s);
        function v() {
            return s = 0, m(a) && (o++, n = 0), r(a) && a++, a++, n++, t[a];
        }
        function P() {
            return r(a + s) && s++, s++, t[a + s];
        }
        function y() {
            a = 0, o = 1, n = 1, s = 0;
        }
        function T(S = 0) {
            s = S;
        }
        function A() {
            const S = a + s;
            for(; S !== a;)v();
            s = 0;
        }
        return {
            index: f,
            line: d,
            column: h,
            peekOffset: g,
            charAt: w,
            currentChar: E,
            currentPeek: p,
            next: v,
            peek: P,
            reset: y,
            resetPeek: T,
            skipToPeek: A
        };
    }
    const Ve = void 0, yn = "	", vn = "'", Mr = "tokenizer";
    function Fr(e, t = {}) {
        const a = t.location !== !1, o = xr(e), n = ()=>o.index(), s = ()=>Cr(o.line(), o.column(), o.index()), r = s(), i = n(), l = {
            currentType: 13,
            offset: i,
            startLoc: r,
            endLoc: r,
            lastType: 13,
            lastOffset: i,
            lastStartLoc: r,
            lastEndLoc: r,
            braceNest: 0,
            inLinked: !1,
            text: ""
        }, c = ()=>l, { onError: m } = t;
        function f(u, _, I, ...F) {
            const se = c();
            if (_.column += I, _.offset += I, m) {
                const ue = a ? Sa(se.startLoc, _) : null, Pe = Zt(u, ue, {
                    domain: Mr,
                    args: F
                });
                m(Pe);
            }
        }
        function d(u, _, I) {
            u.endLoc = s(), u.currentType = _;
            const F = {
                type: _
            };
            return a && (F.loc = Sa(u.startLoc, u.endLoc)), I != null && (F.value = I), F;
        }
        const h = (u)=>d(u, 13);
        function g(u, _) {
            return u.currentChar() === _ ? (u.next(), _) : (f(z.EXPECTED_TOKEN, s(), 0, _), "");
        }
        function w(u) {
            let _ = "";
            for(; u.currentPeek() === xe || u.currentPeek() === we;)_ += u.currentPeek(), u.peek();
            return _;
        }
        function E(u) {
            const _ = w(u);
            return u.skipToPeek(), _;
        }
        function p(u) {
            if (u === Ve) return !1;
            const _ = u.charCodeAt(0);
            return _ >= 97 && _ <= 122 || _ >= 65 && _ <= 90 || _ === 95;
        }
        function v(u) {
            if (u === Ve) return !1;
            const _ = u.charCodeAt(0);
            return _ >= 48 && _ <= 57;
        }
        function P(u, _) {
            const { currentType: I } = _;
            if (I !== 2) return !1;
            w(u);
            const F = p(u.currentPeek());
            return u.resetPeek(), F;
        }
        function y(u, _) {
            const { currentType: I } = _;
            if (I !== 2) return !1;
            w(u);
            const F = u.currentPeek() === "-" ? u.peek() : u.currentPeek(), se = v(F);
            return u.resetPeek(), se;
        }
        function T(u, _) {
            const { currentType: I } = _;
            if (I !== 2) return !1;
            w(u);
            const F = u.currentPeek() === vn;
            return u.resetPeek(), F;
        }
        function A(u, _) {
            const { currentType: I } = _;
            if (I !== 7) return !1;
            w(u);
            const F = u.currentPeek() === ".";
            return u.resetPeek(), F;
        }
        function S(u, _) {
            const { currentType: I } = _;
            if (I !== 8) return !1;
            w(u);
            const F = p(u.currentPeek());
            return u.resetPeek(), F;
        }
        function V(u, _) {
            const { currentType: I } = _;
            if (!(I === 7 || I === 11)) return !1;
            w(u);
            const F = u.currentPeek() === ":";
            return u.resetPeek(), F;
        }
        function H(u, _) {
            const { currentType: I } = _;
            if (I !== 9) return !1;
            const F = ()=>{
                const ue = u.currentPeek();
                return ue === "{" ? p(u.peek()) : ue === "@" || ue === "|" || ue === ":" || ue === "." || ue === xe || !ue ? !1 : ue === we ? (u.peek(), F()) : X(u, !1);
            }, se = F();
            return u.resetPeek(), se;
        }
        function ee(u) {
            w(u);
            const _ = u.currentPeek() === "|";
            return u.resetPeek(), _;
        }
        function X(u, _ = !0) {
            const I = (se = !1, ue = "")=>{
                const Pe = u.currentPeek();
                return Pe === "{" || Pe === "@" || !Pe ? se : Pe === "|" ? !(ue === xe || ue === we) : Pe === xe ? (u.peek(), I(!0, xe)) : Pe === we ? (u.peek(), I(!0, we)) : !0;
            }, F = I();
            return _ && u.resetPeek(), F;
        }
        function J(u, _) {
            const I = u.currentChar();
            return I === Ve ? Ve : _(I) ? (u.next(), I) : null;
        }
        function De(u) {
            const _ = u.charCodeAt(0);
            return _ >= 97 && _ <= 122 || _ >= 65 && _ <= 90 || _ >= 48 && _ <= 57 || _ === 95 || _ === 36;
        }
        function $(u) {
            return J(u, De);
        }
        function B(u) {
            const _ = u.charCodeAt(0);
            return _ >= 97 && _ <= 122 || _ >= 65 && _ <= 90 || _ >= 48 && _ <= 57 || _ === 95 || _ === 36 || _ === 45;
        }
        function M(u) {
            return J(u, B);
        }
        function K(u) {
            const _ = u.charCodeAt(0);
            return _ >= 48 && _ <= 57;
        }
        function j(u) {
            return J(u, K);
        }
        function Ae(u) {
            const _ = u.charCodeAt(0);
            return _ >= 48 && _ <= 57 || _ >= 65 && _ <= 70 || _ >= 97 && _ <= 102;
        }
        function Ce(u) {
            return J(u, Ae);
        }
        function Le(u) {
            let _ = "", I = "";
            for(; _ = j(u);)I += _;
            return I;
        }
        function Ft(u) {
            let _ = "";
            for(;;){
                const I = u.currentChar();
                if (I === "\\") {
                    const F = u.peek();
                    F === "{" || F === "}" || F === "@" || F === "|" || F === "\\" ? (_ += I + F, u.next(), u.next()) : (u.resetPeek(), _ += I, u.next());
                } else {
                    if (I === "{" || I === "}" || I === "@" || I === "|" || !I) break;
                    if (I === xe || I === we) if (X(u)) _ += I, u.next();
                    else {
                        if (ee(u)) break;
                        _ += I, u.next();
                    }
                    else _ += I, u.next();
                }
            }
            return _;
        }
        function na(u) {
            E(u);
            let _ = "", I = "";
            for(; _ = M(u);)I += _;
            const F = u.currentChar();
            if (F && F !== "}" && F !== Ve && F !== xe && F !== we && F !== "　") {
                const se = $t(u);
                return f(z.INVALID_TOKEN_IN_PLACEHOLDER, s(), 0, I + se), I + se;
            }
            return u.currentChar() === Ve && f(z.UNTERMINATED_CLOSING_BRACE, s(), 0), I;
        }
        function oa(u) {
            E(u);
            let _ = "";
            return u.currentChar() === "-" ? (u.next(), _ += `-${Le(u)}`) : _ += Le(u), u.currentChar() === Ve && f(z.UNTERMINATED_CLOSING_BRACE, s(), 0), _;
        }
        function sa(u) {
            return u !== vn && u !== we;
        }
        function ra(u) {
            E(u), g(u, "'");
            let _ = "", I = "";
            for(; _ = J(u, sa);)_ === "\\" ? I += rn(u) : I += _;
            const F = u.currentChar();
            return F === we || F === Ve ? (f(z.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, s(), 0), F === we && (u.next(), g(u, "'")), I) : (g(u, "'"), I);
        }
        function rn(u) {
            const _ = u.currentChar();
            switch(_){
                case "\\":
                case "'":
                    return u.next(), `\\${_}`;
                case "u":
                    return Ut(u, _, 4);
                case "U":
                    return Ut(u, _, 6);
                default:
                    return f(z.UNKNOWN_ESCAPE_SEQUENCE, s(), 0, _), "";
            }
        }
        function Ut(u, _, I) {
            g(u, _);
            let F = "";
            for(let se = 0; se < I; se++){
                const ue = Ce(u);
                if (!ue) {
                    f(z.INVALID_UNICODE_ESCAPE_SEQUENCE, s(), 0, `\\${_}${F}${u.currentChar()}`);
                    break;
                }
                F += ue;
            }
            return `\\${_}${F}`;
        }
        function ia(u) {
            return u !== "{" && u !== "}" && u !== xe && u !== we;
        }
        function $t(u) {
            E(u);
            let _ = "", I = "";
            for(; _ = J(u, ia);)I += _;
            return I;
        }
        function ca(u) {
            let _ = "", I = "";
            for(; _ = $(u);)I += _;
            return I;
        }
        function la(u) {
            return !(u === "{" || u === "@" || u === "|" || u === "(" || u === ")" || u === xe || u === yn || u === we);
        }
        function Bt(u) {
            for(; u.currentChar() === yn;)u.next();
            let _ = "", I;
            for(; (I = u.currentChar()) && la(I);)_ += I, u.next();
            return _;
        }
        function kt(u) {
            E(u);
            const _ = g(u, "|");
            return E(u), _;
        }
        function Et(u, _) {
            let I = null;
            switch(u.currentChar()){
                case "{":
                    return _.braceNest >= 1 && f(z.NOT_ALLOW_NEST_PLACEHOLDER, s(), 0), u.next(), I = d(_, 2, "{"), E(u), _.braceNest++, I;
                case "}":
                    return _.braceNest > 0 && _.currentType === 2 && f(z.EMPTY_PLACEHOLDER, s(), 0), u.next(), I = d(_, 3, "}"), _.braceNest--, _.braceNest > 0 && E(u), _.inLinked && _.braceNest === 0 && (_.inLinked = !1), I;
                case "@":
                    return _.braceNest > 0 && f(z.UNTERMINATED_CLOSING_BRACE, s(), 0), I = ct(u, _) || h(_), _.braceNest = 0, I;
                default:
                    {
                        let se = !0, ue = !0, Pe = !0;
                        if (ee(u)) return _.braceNest > 0 && f(z.UNTERMINATED_CLOSING_BRACE, s(), 0), I = d(_, 1, kt(u)), _.braceNest = 0, _.inLinked = !1, I;
                        if (_.braceNest > 0 && (_.currentType === 4 || _.currentType === 5 || _.currentType === 6)) return f(z.UNTERMINATED_CLOSING_BRACE, s(), 0), _.braceNest = 0, lt(u, _);
                        if (se = P(u, _)) return I = d(_, 4, na(u)), E(u), I;
                        if (ue = y(u, _)) return I = d(_, 5, oa(u)), E(u), I;
                        if (Pe = T(u, _)) return I = d(_, 6, ra(u)), E(u), I;
                        if (!se && !ue && !Pe) return I = d(_, 12, $t(u)), f(z.INVALID_TOKEN_IN_PLACEHOLDER, s(), 0, I.value), E(u), I;
                        break;
                    }
            }
            return I;
        }
        function ct(u, _) {
            const { currentType: I } = _;
            let F = null;
            const se = u.currentChar();
            switch((I === 7 || I === 8 || I === 11 || I === 9) && (se === we || se === xe) && f(z.INVALID_LINKED_FORMAT, s(), 0), se){
                case "@":
                    return u.next(), F = d(_, 7, "@"), _.inLinked = !0, F;
                case ".":
                    return E(u), u.next(), d(_, 8, ".");
                case ":":
                    return E(u), u.next(), d(_, 9, ":");
                default:
                    return ee(u) ? (F = d(_, 1, kt(u)), _.braceNest = 0, _.inLinked = !1, F) : A(u, _) || V(u, _) ? (E(u), ct(u, _)) : S(u, _) ? (E(u), d(_, 11, ca(u))) : H(u, _) ? (E(u), se === "{" ? Et(u, _) || F : d(_, 10, Bt(u))) : (I === 7 && f(z.INVALID_LINKED_FORMAT, s(), 0), _.braceNest = 0, _.inLinked = !1, lt(u, _));
            }
        }
        function lt(u, _) {
            let I = {
                type: 13
            };
            if (_.braceNest > 0) return Et(u, _) || h(_);
            if (_.inLinked) return ct(u, _) || h(_);
            switch(u.currentChar()){
                case "{":
                    return Et(u, _) || h(_);
                case "}":
                    return f(z.UNBALANCED_CLOSING_BRACE, s(), 0), u.next(), d(_, 3, "}");
                case "@":
                    return ct(u, _) || h(_);
                default:
                    {
                        if (ee(u)) return I = d(_, 1, kt(u)), _.braceNest = 0, _.inLinked = !1, I;
                        if (X(u)) return d(_, 0, Ft(u));
                        break;
                    }
            }
            return I;
        }
        function ua() {
            const { currentType: u, offset: _, startLoc: I, endLoc: F } = l;
            return l.lastType = u, l.lastOffset = _, l.lastStartLoc = I, l.lastEndLoc = F, l.offset = n(), l.startLoc = s(), o.currentChar() === Ve ? d(l, 13) : lt(o, l);
        }
        return {
            nextToken: ua,
            currentOffset: n,
            currentPosition: s,
            context: c
        };
    }
    const Ur = "parser", $r = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, Br = /\\([\\@{}|])/g;
    function Vr(e, t) {
        return t;
    }
    function Wr(e, t, a) {
        switch(e){
            case "\\\\":
                return "\\";
            case "\\'":
                return "'";
            default:
                {
                    const o = parseInt(t || a, 16);
                    return o <= 55295 || o >= 57344 ? String.fromCodePoint(o) : "�";
                }
        }
    }
    function Hr(e = {}) {
        const t = e.location !== !1, { onError: a } = e;
        function o(p, v, P, y, ...T) {
            const A = p.currentPosition();
            if (A.offset += y, A.column += y, a) {
                const S = t ? Sa(P, A) : null, V = Zt(v, S, {
                    domain: Ur,
                    args: T
                });
                a(V);
            }
        }
        function n(p, v, P) {
            const y = {
                type: p
            };
            return t && (y.start = v, y.end = v, y.loc = {
                start: P,
                end: P
            }), y;
        }
        function s(p, v, P, y) {
            t && (p.end = v, p.loc && (p.loc.end = P));
        }
        function r(p, v) {
            const P = p.context(), y = n(3, P.offset, P.startLoc);
            return y.value = v.replace(Br, Vr), s(y, p.currentOffset(), p.currentPosition()), y;
        }
        function i(p, v) {
            const P = p.context(), { lastOffset: y, lastStartLoc: T } = P, A = n(5, y, T);
            return A.index = parseInt(v, 10), p.nextToken(), s(A, p.currentOffset(), p.currentPosition()), A;
        }
        function l(p, v) {
            const P = p.context(), { lastOffset: y, lastStartLoc: T } = P, A = n(4, y, T);
            return A.key = v, p.nextToken(), s(A, p.currentOffset(), p.currentPosition()), A;
        }
        function c(p, v) {
            const P = p.context(), { lastOffset: y, lastStartLoc: T } = P, A = n(9, y, T);
            return A.value = v.replace($r, Wr), p.nextToken(), s(A, p.currentOffset(), p.currentPosition()), A;
        }
        function m(p) {
            const v = p.nextToken(), P = p.context(), { lastOffset: y, lastStartLoc: T } = P, A = n(8, y, T);
            return v.type !== 11 ? (o(p, z.UNEXPECTED_EMPTY_LINKED_MODIFIER, P.lastStartLoc, 0), A.value = "", s(A, y, T), {
                nextConsumeToken: v,
                node: A
            }) : (v.value == null && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, P.lastStartLoc, 0, Me(v)), A.value = v.value || "", s(A, p.currentOffset(), p.currentPosition()), {
                node: A
            });
        }
        function f(p, v) {
            const P = p.context(), y = n(7, P.offset, P.startLoc);
            return y.value = v, s(y, p.currentOffset(), p.currentPosition()), y;
        }
        function d(p) {
            const v = p.context(), P = n(6, v.offset, v.startLoc);
            let y = p.nextToken();
            if (y.type === 8) {
                const T = m(p);
                P.modifier = T.node, y = T.nextConsumeToken || p.nextToken();
            }
            switch(y.type !== 9 && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, v.lastStartLoc, 0, Me(y)), y = p.nextToken(), y.type === 2 && (y = p.nextToken()), y.type){
                case 10:
                    y.value == null && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, v.lastStartLoc, 0, Me(y)), P.key = f(p, y.value || "");
                    break;
                case 4:
                    y.value == null && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, v.lastStartLoc, 0, Me(y)), P.key = l(p, y.value || "");
                    break;
                case 5:
                    y.value == null && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, v.lastStartLoc, 0, Me(y)), P.key = i(p, y.value || "");
                    break;
                case 6:
                    y.value == null && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, v.lastStartLoc, 0, Me(y)), P.key = c(p, y.value || "");
                    break;
                default:
                    {
                        o(p, z.UNEXPECTED_EMPTY_LINKED_KEY, v.lastStartLoc, 0);
                        const T = p.context(), A = n(7, T.offset, T.startLoc);
                        return A.value = "", s(A, T.offset, T.startLoc), P.key = A, s(P, T.offset, T.startLoc), {
                            nextConsumeToken: y,
                            node: P
                        };
                    }
            }
            return s(P, p.currentOffset(), p.currentPosition()), {
                node: P
            };
        }
        function h(p) {
            const v = p.context(), P = v.currentType === 1 ? p.currentOffset() : v.offset, y = v.currentType === 1 ? v.endLoc : v.startLoc, T = n(2, P, y);
            T.items = [];
            let A = null;
            do {
                const H = A || p.nextToken();
                switch(A = null, H.type){
                    case 0:
                        H.value == null && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, v.lastStartLoc, 0, Me(H)), T.items.push(r(p, H.value || ""));
                        break;
                    case 5:
                        H.value == null && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, v.lastStartLoc, 0, Me(H)), T.items.push(i(p, H.value || ""));
                        break;
                    case 4:
                        H.value == null && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, v.lastStartLoc, 0, Me(H)), T.items.push(l(p, H.value || ""));
                        break;
                    case 6:
                        H.value == null && o(p, z.UNEXPECTED_LEXICAL_ANALYSIS, v.lastStartLoc, 0, Me(H)), T.items.push(c(p, H.value || ""));
                        break;
                    case 7:
                        {
                            const ee = d(p);
                            T.items.push(ee.node), A = ee.nextConsumeToken || null;
                            break;
                        }
                }
            }while (v.currentType !== 13 && v.currentType !== 1);
            const S = v.currentType === 1 ? v.lastOffset : p.currentOffset(), V = v.currentType === 1 ? v.lastEndLoc : p.currentPosition();
            return s(T, S, V), T;
        }
        function g(p, v, P, y) {
            const T = p.context();
            let A = y.items.length === 0;
            const S = n(1, v, P);
            S.cases = [], S.cases.push(y);
            do {
                const V = h(p);
                A || (A = V.items.length === 0), S.cases.push(V);
            }while (T.currentType !== 13);
            return A && o(p, z.MUST_HAVE_MESSAGES_IN_PLURAL, P, 0), s(S, p.currentOffset(), p.currentPosition()), S;
        }
        function w(p) {
            const v = p.context(), { offset: P, startLoc: y } = v, T = h(p);
            return v.currentType === 13 ? T : g(p, P, y, T);
        }
        function E(p) {
            const v = Fr(p, le({}, e)), P = v.context(), y = n(0, P.offset, P.startLoc);
            return t && y.loc && (y.loc.source = p), y.body = w(v), e.onCacheKey && (y.cacheKey = e.onCacheKey(p)), P.currentType !== 13 && o(v, z.UNEXPECTED_LEXICAL_ANALYSIS, P.lastStartLoc, 0, p[P.offset] || ""), s(y, v.currentOffset(), v.currentPosition()), y;
        }
        return {
            parse: E
        };
    }
    function Me(e) {
        if (e.type === 13) return "EOF";
        const t = (e.value || "").replace(/\r?\n/gu, "\\n");
        return t.length > 10 ? t.slice(0, 9) + "…" : t;
    }
    function qr(e, t = {}) {
        const a = {
            ast: e,
            helpers: new Set
        };
        return {
            context: ()=>a,
            helper: (s)=>(a.helpers.add(s), s)
        };
    }
    function bn(e, t) {
        for(let a = 0; a < e.length; a++)ja(e[a], t);
    }
    function ja(e, t) {
        switch(e.type){
            case 1:
                bn(e.cases, t), t.helper("plural");
                break;
            case 2:
                bn(e.items, t);
                break;
            case 6:
                {
                    ja(e.key, t), t.helper("linked"), t.helper("type");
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
    function Gr(e, t = {}) {
        const a = qr(e);
        a.helper("normalize"), e.body && ja(e.body, a);
        const o = a.context();
        e.helpers = Array.from(o.helpers);
    }
    function Kr(e) {
        const t = e.body;
        return t.type === 2 ? wn(t) : t.cases.forEach((a)=>wn(a)), e;
    }
    function wn(e) {
        if (e.items.length === 1) {
            const t = e.items[0];
            (t.type === 3 || t.type === 9) && (e.static = t.value, delete t.value);
        } else {
            const t = [];
            for(let a = 0; a < e.items.length; a++){
                const o = e.items[a];
                if (!(o.type === 3 || o.type === 9) || o.value == null) break;
                t.push(o.value);
            }
            if (t.length === e.items.length) {
                e.static = za(t);
                for(let a = 0; a < e.items.length; a++){
                    const o = e.items[a];
                    (o.type === 3 || o.type === 9) && delete o.value;
                }
            }
        }
    }
    function _t(e) {
        switch(e.t = e.type, e.type){
            case 0:
                {
                    const t = e;
                    _t(t.body), t.b = t.body, delete t.body;
                    break;
                }
            case 1:
                {
                    const t = e, a = t.cases;
                    for(let o = 0; o < a.length; o++)_t(a[o]);
                    t.c = a, delete t.cases;
                    break;
                }
            case 2:
                {
                    const t = e, a = t.items;
                    for(let o = 0; o < a.length; o++)_t(a[o]);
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
                    _t(t.key), t.k = t.key, delete t.key, t.modifier && (_t(t.modifier), t.m = t.modifier, delete t.modifier);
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
    function zr(e, t) {
        const { filename: a, breakLineCode: o, needIndent: n } = t, s = t.location !== !1, r = {
            filename: a,
            code: "",
            column: 1,
            line: 1,
            offset: 0,
            map: void 0,
            breakLineCode: o,
            needIndent: n,
            indentLevel: 0
        };
        s && e.loc && (r.source = e.loc.source);
        const i = ()=>r;
        function l(w, E) {
            r.code += w;
        }
        function c(w, E = !0) {
            const p = E ? o : "";
            l(n ? p + "  ".repeat(w) : p);
        }
        function m(w = !0) {
            const E = ++r.indentLevel;
            w && c(E);
        }
        function f(w = !0) {
            const E = --r.indentLevel;
            w && c(E);
        }
        function d() {
            c(r.indentLevel);
        }
        return {
            context: i,
            push: l,
            indent: m,
            deindent: f,
            newline: d,
            helper: (w)=>`_${w}`,
            needIndent: ()=>r.needIndent
        };
    }
    function Yr(e, t) {
        const { helper: a } = e;
        e.push(`${a("linked")}(`), gt(e, t.key), t.modifier ? (e.push(", "), gt(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
    }
    function jr(e, t) {
        const { helper: a, needIndent: o } = e;
        e.push(`${a("normalize")}([`), e.indent(o());
        const n = t.items.length;
        for(let s = 0; s < n && (gt(e, t.items[s]), s !== n - 1); s++)e.push(", ");
        e.deindent(o()), e.push("])");
    }
    function Qr(e, t) {
        const { helper: a, needIndent: o } = e;
        if (t.cases.length > 1) {
            e.push(`${a("plural")}([`), e.indent(o());
            const n = t.cases.length;
            for(let s = 0; s < n && (gt(e, t.cases[s]), s !== n - 1); s++)e.push(", ");
            e.deindent(o()), e.push("])");
        }
    }
    function Xr(e, t) {
        t.body ? gt(e, t.body) : e.push("null");
    }
    function gt(e, t) {
        const { helper: a } = e;
        switch(t.type){
            case 0:
                Xr(e, t);
                break;
            case 1:
                Qr(e, t);
                break;
            case 2:
                jr(e, t);
                break;
            case 6:
                Yr(e, t);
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
    const Jr = (e, t = {})=>{
        const a = R(t.mode) ? t.mode : "normal", o = R(t.filename) ? t.filename : "message.intl";
        t.sourceMap;
        const n = t.breakLineCode != null ? t.breakLineCode : a === "arrow" ? ";" : `
`, s = t.needIndent ? t.needIndent : a !== "arrow", r = e.helpers || [], i = zr(e, {
            filename: o,
            breakLineCode: n,
            needIndent: s
        });
        i.push(a === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), i.indent(s), r.length > 0 && (i.push(`const { ${za(r.map((m)=>`${m}: _${m}`), ", ")} } = ctx`), i.newline()), i.push("return "), gt(i, e), i.deindent(s), i.push("}"), delete e.helpers;
        const { code: l, map: c } = i.context();
        return {
            ast: e,
            code: l,
            map: c ? c.toJSON() : void 0
        };
    };
    function Zr(e, t = {}) {
        const a = le({}, t), o = !!a.jit, n = !!a.minify, s = a.optimize == null ? !0 : a.optimize, i = Hr(a).parse(e);
        return o ? (s && Kr(i), n && _t(i), {
            ast: i,
            code: ""
        }) : (Gr(i, a), Jr(i, a));
    }
    function ei() {
        typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (je().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (je().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
    }
    function rt(e) {
        return G(e) && Qa(e) === 0 && (Re(e, "b") || Re(e, "body"));
    }
    const yo = [
        "b",
        "body"
    ];
    function ti(e) {
        return Ze(e, yo);
    }
    const vo = [
        "c",
        "cases"
    ];
    function ai(e) {
        return Ze(e, vo, []);
    }
    const bo = [
        "s",
        "static"
    ];
    function ni(e) {
        return Ze(e, bo);
    }
    const wo = [
        "i",
        "items"
    ];
    function oi(e) {
        return Ze(e, wo, []);
    }
    const ko = [
        "t",
        "type"
    ];
    function Qa(e) {
        return Ze(e, ko);
    }
    const Eo = [
        "v",
        "value"
    ];
    function Wt(e, t) {
        const a = Ze(e, Eo);
        if (a != null) return a;
        throw Pt(t);
    }
    const Ao = [
        "m",
        "modifier"
    ];
    function si(e) {
        return Ze(e, Ao);
    }
    const So = [
        "k",
        "key"
    ];
    function ri(e) {
        const t = Ze(e, So);
        if (t) return t;
        throw Pt(6);
    }
    function Ze(e, t, a) {
        for(let o = 0; o < t.length; o++){
            const n = t[o];
            if (Re(e, n) && e[n] != null) return e[n];
        }
        return a;
    }
    const To = [
        ...yo,
        ...vo,
        ...bo,
        ...wo,
        ...So,
        ...Ao,
        ...Eo,
        ...ko
    ];
    function Pt(e) {
        return new Error(`unhandled node type: ${e}`);
    }
    function pa(e) {
        return (a)=>ii(a, e);
    }
    function ii(e, t) {
        const a = ti(t);
        if (a == null) throw Pt(0);
        if (Qa(a) === 1) {
            const s = ai(a);
            return e.plural(s.reduce((r, i)=>[
                    ...r,
                    kn(e, i)
                ], []));
        } else return kn(e, a);
    }
    function kn(e, t) {
        const a = ni(t);
        if (a != null) return e.type === "text" ? a : e.normalize([
            a
        ]);
        {
            const o = oi(t).reduce((n, s)=>[
                    ...n,
                    Ta(e, s)
                ], []);
            return e.normalize(o);
        }
    }
    function Ta(e, t) {
        const a = Qa(t);
        switch(a){
            case 3:
                return Wt(t, a);
            case 9:
                return Wt(t, a);
            case 4:
                {
                    const o = t;
                    if (Re(o, "k") && o.k) return e.interpolate(e.named(o.k));
                    if (Re(o, "key") && o.key) return e.interpolate(e.named(o.key));
                    throw Pt(a);
                }
            case 5:
                {
                    const o = t;
                    if (Re(o, "i") && fe(o.i)) return e.interpolate(e.list(o.i));
                    if (Re(o, "index") && fe(o.index)) return e.interpolate(e.list(o.index));
                    throw Pt(a);
                }
            case 6:
                {
                    const o = t, n = si(o), s = ri(o);
                    return e.linked(Ta(e, s), n ? Ta(e, n) : void 0, e.type);
                }
            case 7:
                return Wt(t, a);
            case 8:
                return Wt(t, a);
            default:
                throw new Error(`unhandled node on format message part: ${a}`);
        }
    }
    const ci = (e)=>e;
    let Ht = Q();
    function li(e, t = {}) {
        let a = !1;
        const o = t.onError || Or;
        return t.onError = (n)=>{
            a = !0, o(n);
        }, {
            ...Zr(e, t),
            detectError: a
        };
    }
    function ui(e, t) {
        if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && R(e)) {
            Z(t.warnHtmlMessage) && t.warnHtmlMessage;
            const o = (t.onCacheKey || ci)(e), n = Ht[o];
            if (n) return n;
            const { ast: s, detectError: r } = li(e, {
                ...t,
                location: !1,
                jit: !0
            }), i = pa(s);
            return r ? i : Ht[o] = i;
        } else {
            if (!rt(e)) return (()=>e);
            const a = e.cacheKey;
            if (a) {
                const o = Ht[a];
                return o || (Ht[a] = pa(e));
            } else return pa(e);
        }
    }
    let It = null;
    function di(e) {
        It = e;
    }
    function _i(e, t, a) {
        It && It.emit("i18n:init", {
            timestamp: Date.now(),
            i18n: e,
            version: t,
            meta: a
        });
    }
    const pi = fi("function:translate");
    function fi(e) {
        return (t)=>It && It.emit(e, t);
    }
    const qe = {
        INVALID_ARGUMENT: Lr,
        INVALID_DATE_ARGUMENT: 18,
        INVALID_ISO_DATE_ARGUMENT: 19,
        NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
        NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
        NOT_SUPPORT_LOCALE_TYPE: 23
    }, mi = 24;
    function Ge(e) {
        return Zt(e, null, void 0);
    }
    function Xa(e, t) {
        return t.locale != null ? En(t.locale) : En(e.locale);
    }
    let fa;
    function En(e) {
        if (R(e)) return e;
        if (ne(e)) {
            if (e.resolvedOnce && fa != null) return fa;
            if (e.constructor.name === "Function") {
                const t = e();
                if (er(t)) throw Ge(qe.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
                return fa = t;
            } else throw Ge(qe.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
        } else throw Ge(qe.NOT_SUPPORT_LOCALE_TYPE);
    }
    function gi(e, t, a) {
        return [
            ...new Set([
                a,
                ...oe(t) ? t : G(t) ? Object.keys(t).filter((o)=>o !== "default") : R(t) ? [
                    t
                ] : [
                    a
                ]
            ])
        ];
    }
    function hi(e, t, a) {
        const o = R(a) ? a : Ct, n = e;
        let s;
        G(t) ? (n.__localeChainObjectCache || (n.__localeChainObjectCache = new WeakMap), s = n.__localeChainObjectCache.get(t), s || (s = new Map, n.__localeChainObjectCache.set(t, s))) : (n.__localeChainCache || (n.__localeChainCache = new Map), s = n.__localeChainCache.get(t), s || (s = new Map, n.__localeChainCache.set(t, s)));
        const r = s.get(o);
        if (r) return r;
        const i = [];
        let l = [
            a
        ];
        for(; oe(l);)l = An(i, l, t);
        const c = oe(t) || !ae(t) ? t : t.default ? t.default : null;
        return l = R(c) ? [
            c
        ] : c, oe(l) && An(i, l, !1), s.set(o, i), i;
    }
    function An(e, t, a) {
        let o = !0;
        for(let n = 0; n < t.length && Z(o); n++){
            const s = t[n];
            R(s) && (o = yi(e, t[n], a));
        }
        return o;
    }
    function yi(e, t, a) {
        let o;
        const n = t.split("-");
        do {
            const s = n.join("-");
            o = vi(e, s, a), n.splice(-1, 1);
        }while (n.length && o === !0);
        return o;
    }
    function vi(e, t, a) {
        let o = !1;
        if (!e.includes(t) && (o = !0, t)) {
            o = t[t.length - 1] !== "!";
            const n = t.replace(/!/g, "");
            e.push(n), (oe(a) || ae(a)) && a[n] && (o = a[n]);
        }
        return o;
    }
    const et = [];
    et[0] = {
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
    et[1] = {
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
    et[2] = {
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
    et[3] = {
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
    et[4] = {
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
    et[5] = {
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
    et[6] = {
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
    const bi = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
    function wi(e) {
        return bi.test(e);
    }
    function ki(e) {
        const t = e.charCodeAt(0), a = e.charCodeAt(e.length - 1);
        return t === a && (t === 34 || t === 39) ? e.slice(1, -1) : e;
    }
    function Ei(e) {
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
    function Ai(e) {
        const t = e.trim();
        return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : wi(t) ? ki(t) : "*" + t;
    }
    function Si(e) {
        const t = [];
        let a = -1, o = 0, n = 0, s, r, i, l, c, m, f;
        const d = [];
        d[0] = ()=>{
            r === void 0 ? r = i : r += i;
        }, d[1] = ()=>{
            r !== void 0 && (t.push(r), r = void 0);
        }, d[2] = ()=>{
            d[0](), n++;
        }, d[3] = ()=>{
            if (n > 0) n--, o = 4, d[0]();
            else {
                if (n = 0, r === void 0 || (r = Ai(r), r === !1)) return !1;
                d[1]();
            }
        };
        function h() {
            const g = e[a + 1];
            if (o === 5 && g === "'" || o === 6 && g === '"') return a++, i = "\\" + g, d[0](), !0;
        }
        for(; o !== null;)if (a++, s = e[a], !(s === "\\" && h())) {
            if (l = Ei(s), f = et[o], c = f[l] || f.l || 8, c === 8 || (o = c[0], c[1] !== void 0 && (m = d[c[1]], m && (i = s, m() === !1)))) return;
            if (o === 7) return t;
        }
    }
    const Sn = new Map;
    function Ti(e, t) {
        return G(e) ? he(e, t) : null;
    }
    function Pi(e, t) {
        if (!G(e)) return null;
        let a = Sn.get(t);
        if (a || (a = Si(t), a && Sn.set(t, a)), !a) return null;
        const o = a.length;
        let n = e, s = 0;
        for(; s < o;){
            const r = a[s];
            if (To.includes(r) && rt(n) || !G(n)) return null;
            const i = he(n, r);
            if (i === void 0 || ne(n)) return null;
            n = i, s++;
        }
        return n;
    }
    const Ii = "11.4.24", ea = -1, Ct = "en-US", jt = "", Tn = (e)=>`${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
    function Ci() {
        return {
            upper: (e, t)=>t === "text" && R(e) ? e.toUpperCase() : t === "vnode" && G(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
            lower: (e, t)=>t === "text" && R(e) ? e.toLowerCase() : t === "vnode" && G(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
            capitalize: (e, t)=>t === "text" && R(e) ? Tn(e) : t === "vnode" && G(e) && "__v_isVNode" in e ? Tn(e.children) : e
        };
    }
    let Po;
    function Li(e) {
        Po = e;
    }
    let Io;
    function Oi(e) {
        Io = e;
    }
    let Co;
    function Ni(e) {
        Co = e;
    }
    let Lo = null;
    const Ri = (e)=>{
        Lo = e;
    }, Di = ()=>Lo;
    let Oo = null;
    const Pn = (e)=>{
        Oo = e;
    }, xi = ()=>Oo;
    let In = 0;
    function Mi(e = {}) {
        const t = ne(e.onWarn) ? e.onWarn : tr, a = R(e.version) ? e.version : Ii, o = R(e.locale) || ne(e.locale) ? e.locale : Ct, n = ne(o) ? Ct : o, s = oe(e.fallbackLocale) || ae(e.fallbackLocale) || R(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : n, r = ae(e.messages) ? e.messages : ma(n), i = ae(e.datetimeFormats) ? e.datetimeFormats : ma(n), l = ae(e.numberFormats) ? e.numberFormats : ma(n), c = le(Q(), e.modifiers, Ci()), m = e.pluralRules || Q(), f = ne(e.missing) ? e.missing : null, d = Z(e.missingWarn) || st(e.missingWarn) ? e.missingWarn : !0, h = Z(e.fallbackWarn) || st(e.fallbackWarn) ? e.fallbackWarn : !0, g = !!e.fallbackFormat, w = !!e.unresolving, E = ne(e.postTranslation) ? e.postTranslation : null, p = ae(e.processor) ? e.processor : null, v = Z(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, P = !!e.escapeParameter, y = ne(e.messageCompiler) ? e.messageCompiler : Po, T = ne(e.messageResolver) ? e.messageResolver : Io || Ti, A = ne(e.localeFallbacker) ? e.localeFallbacker : Co || gi, S = G(e.fallbackContext) ? e.fallbackContext : void 0, V = e, H = G(V.__datetimeFormatters) ? V.__datetimeFormatters : new Map, ee = G(V.__numberFormatters) ? V.__numberFormatters : new Map, X = G(V.__meta) ? V.__meta : {};
        In++;
        const J = {
            version: a,
            cid: In,
            locale: o,
            fallbackLocale: s,
            messages: r,
            modifiers: c,
            pluralRules: m,
            missing: f,
            missingWarn: d,
            fallbackWarn: h,
            fallbackFormat: g,
            unresolving: w,
            postTranslation: E,
            processor: p,
            warnHtmlMessage: v,
            escapeParameter: P,
            messageCompiler: y,
            messageResolver: T,
            localeFallbacker: A,
            fallbackContext: S,
            onWarn: t,
            __meta: X
        };
        return J.datetimeFormats = i, J.numberFormats = l, J.__datetimeFormatters = H, J.__numberFormatters = ee, __INTLIFY_PROD_DEVTOOLS__ && _i(J, a, X), J;
    }
    const ma = (e)=>({
            [e]: Q()
        });
    function No(e, t, a, o, n) {
        const { missing: s, onWarn: r } = e;
        if (s !== null) {
            const i = s(e, a, t, n);
            return R(i) ? i : t;
        } else return t;
    }
    function Cn(e, t) {
        const a = e;
        G(t) ? a.__localeChainObjectCache?.delete(t) : a.__localeChainCache?.delete(t);
    }
    function qt(e, t, a) {
        Cn(e, a), e.fallbackContext && Cn(e.fallbackContext, a), e.localeFallbacker(e, a, t);
    }
    function Fi(e, t) {
        return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
    }
    function Ui(e, t) {
        const a = t.indexOf(e);
        if (a === -1) return !1;
        for(let o = a + 1; o < t.length; o++)if (Fi(e, t[o])) return !0;
        return !1;
    }
    function Ro(e, t, a, o, n, s, r) {
        const { fallbackLocale: i, localeFallbacker: l, onWarn: c } = e, m = l(e, i, a);
        for(let f = 0; f < m.length; f++){
            const d = m[f], h = he(he(o, d) || {}, t);
            if (ae(h) && R(d)) return d;
            No(e, t, d, n, r);
        }
        return null;
    }
    function Do(e, t, a) {
        let o = `${e}__${t}`;
        return ae(a) && !Ga(a) && (o = `${o}__${JSON.stringify(a)}`), o;
    }
    function xo(e, t, a) {
        for(const o in a){
            const n = `${t}__${o}`;
            for (const s of e.keys())(s === n || s.startsWith(`${n}__`)) && e.delete(s);
        }
    }
    function Mo(e, t, a, o) {
        const [, n, s, r] = e;
        let i = a;
        return R(n) ? t.key = n : ae(n) && Object.keys(n).forEach((l)=>{
            o.includes(l) ? i[l] = n[l] : t[l] = n[l];
        }), R(s) ? t.locale = s : ae(s) && (i = s), ae(r) && (i = r), i;
    }
    function Ln(e, ...t) {
        const { datetimeFormats: a, unresolving: o, onWarn: n } = e, { __datetimeFormatters: s } = e;
        if (!R(t[0]) && !io(t[0]) && !fe(t[0])) return jt;
        const [r, i, l, c] = Pa(...t), m = Z(l.missingWarn) ? l.missingWarn : e.missingWarn, f = Z(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, d = !!l.part, h = Xa(e, l);
        if (!R(r) || r === "") {
            const v = new Intl.DateTimeFormat(h.replace(/!/g, ""), c);
            return d ? v.formatToParts(i) : v.format(i);
        }
        const g = Ro(e, r, h, a, m, f, "datetime format");
        if (!R(g)) return o ? ea : r;
        const w = a[g][r], E = Do(g, r, c);
        let p = s.get(E);
        return p || (p = new Intl.DateTimeFormat(g, le({}, w, c)), s.set(E, p)), d ? p.formatToParts(i) : p.format(i);
    }
    const Fo = [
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
    function Pa(...e) {
        const [t] = e, a = Q(), o = Q();
        let n;
        if (R(t)) {
            const r = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
            if (!r) throw Ge(qe.INVALID_ISO_DATE_ARGUMENT);
            const i = r[3] ? r[3].trim().startsWith("T") ? `${r[1].trim()}${r[3].trim()}` : `${r[1].trim()}T${r[3].trim()}` : r[1].trim();
            n = new Date(i);
            try {
                n.toISOString();
            } catch  {
                throw Ge(qe.INVALID_ISO_DATE_ARGUMENT);
            }
        } else if (io(t)) {
            if (isNaN(t.getTime())) throw Ge(qe.INVALID_DATE_ARGUMENT);
            n = t;
        } else if (fe(t)) n = t;
        else throw Ge(qe.INVALID_ARGUMENT);
        const s = Mo(e, a, o, Fo);
        return [
            a.key || "",
            n,
            a,
            s
        ];
    }
    function On(e, t, a) {
        xo(e.__datetimeFormatters, t, a);
    }
    function Nn(e, ...t) {
        const { numberFormats: a, unresolving: o, onWarn: n } = e, { __numberFormatters: s } = e;
        if (!fe(t[0])) return jt;
        const [r, i, l, c] = Ia(...t), m = Z(l.missingWarn) ? l.missingWarn : e.missingWarn, f = Z(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, d = !!l.part, h = Xa(e, l);
        if (!R(r) || r === "") {
            const v = new Intl.NumberFormat(h.replace(/!/g, ""), c);
            return d ? v.formatToParts(i) : v.format(i);
        }
        const g = Ro(e, r, h, a, m, f, "number format");
        if (!R(g)) return o ? ea : r;
        const w = a[g][r], E = Do(g, r, c);
        let p = s.get(E);
        return p || (p = new Intl.NumberFormat(g, le({}, w, c)), s.set(E, p)), d ? p.formatToParts(i) : p.format(i);
    }
    const Uo = [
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
    function Ia(...e) {
        const [t] = e, a = Q(), o = Q();
        if (!fe(t)) throw Ge(qe.INVALID_ARGUMENT);
        const n = t, s = Mo(e, a, o, Uo);
        return [
            a.key || "",
            n,
            a,
            s
        ];
    }
    function Rn(e, t, a) {
        xo(e.__numberFormatters, t, a);
    }
    const $i = (e)=>e, Bi = (e)=>"", Vi = "text", Wi = (e)=>e.length === 0 ? "" : za(e), Hi = uo;
    function ga(e, t) {
        return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
    }
    function qi(e) {
        const t = fe(e.pluralIndex) ? e.pluralIndex : -1;
        return fe(e.named?.count) ? e.named.count : fe(e.named?.n) ? e.named.n : t;
    }
    function Gi(e = {}) {
        const t = e.locale, a = qi(e), o = R(t) && e.pluralRules && ne(he(e.pluralRules, t)) ? e.pluralRules[t] : ga, n = o === ga ? void 0 : ga, s = (v)=>v[o(a, v.length, n)], r = e.list || [], i = (v)=>r[v], l = e.named || Q(), c = fe(e.pluralIndex), m = (v)=>{
            const P = co(v) ? he(l, v) : l[v];
            return c && !P && (v === "count" || v === "n") ? e.pluralIndex : P;
        };
        function f(v, P) {
            const y = ne(e.messages) ? e.messages(v, !!P) : G(e.messages) ? e.messages[v] : !1;
            return y || (e.parent ? e.parent.message(v) : Bi);
        }
        const d = (v)=>e.modifiers ? he(e.modifiers, v) : $i, h = ne(e.processor?.normalize) ? e.processor.normalize : Wi, g = ne(e.processor?.interpolate) ? e.processor.interpolate : Hi, w = R(e.processor?.type) ? e.processor.type : Vi, p = {
            list: i,
            named: m,
            plural: s,
            linked: (v, ...P)=>{
                const [y, T] = P;
                let A = "text", S = "";
                P.length === 1 ? G(y) ? (S = y.modifier || S, A = y.type || A) : R(y) && (S = y || S) : P.length === 2 && (R(y) && (S = y || S), R(T) && (A = T || A));
                const V = f(v, !0)(p), H = V === "" || V === void 0 ? v : V, ee = A === "vnode" && oe(H) && S ? H[0] : H;
                if (!S) return ee;
                const X = d(S);
                return ne(X) ? X(ee, A) : ee;
            },
            message: f,
            type: w,
            interpolate: g,
            normalize: h,
            values: le(Q(), r, l, c ? {
                count: m("count"),
                n: m("n")
            } : {})
        };
        return p;
    }
    const Dn = ()=>"", Ke = (e)=>ne(e), Qt = (e)=>R(e) || rt(e) || Ke(e);
    function xn(e, ...t) {
        const { fallbackFormat: a, postTranslation: o, unresolving: n, messageCompiler: s, fallbackLocale: r, messages: i } = e, [l, c] = Ca(...t), m = Z(c.missingWarn) ? c.missingWarn : e.missingWarn, f = Z(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, d = Z(c.escapeParameter) ? c.escapeParameter : e.escapeParameter, h = !!c.resolvedMessage, g = R(c.default) || Z(c.default) ? Z(c.default) ? s ? l : ()=>l : c.default : a ? s ? l : ()=>l : null, w = a || g != null && (R(g) || ne(g)), E = Xa(e, c);
        d && Ki(c);
        let [p, v, P] = h ? [
            l,
            E,
            he(i, E) || Q()
        ] : $o(e, l, E, r, f, m), y = p, T = l;
        if (!h && !Qt(y) && w && (y = g, T = y), !h && (!Qt(y) || !R(v))) return n ? ea : l;
        let A = !1;
        const S = ()=>{
            A = !0;
        }, V = Ke(y) ? y : Bo(e, l, v, y, T, S);
        if (A) return y;
        const H = Xi(e, v, P, c, d), ee = Gi(H), X = ji(e, V, ee);
        let J = o ? o(X, l) : X;
        if (d && R(J) && (J = Ir(J)), __INTLIFY_PROD_DEVTOOLS__) {
            const De = {
                timestamp: Date.now(),
                key: R(l) ? l : Ke(y) ? y.key : "",
                locale: v || (Ke(y) ? y.locale : ""),
                format: R(y) ? y : Ke(y) ? y.source : "",
                message: J
            };
            De.meta = le({}, e.__meta, Di() || {}), pi(De);
        }
        return J;
    }
    function Ki(e) {
        if (oe(e.list) && (e.list = e.list.map((t)=>R(t) ? Ea(t) : t)), G(e.named)) {
            const t = e.named, a = Q();
            for (const o of Object.keys(t)){
                const n = t[o];
                a[o] = R(n) ? Ea(n) : n;
            }
            e.named = a;
        }
    }
    function zi(e) {
        return R(e) ? e : Ea(uo(e));
    }
    function Yi(e, t) {
        return !t || ne(e?.interpolate) ? e : le({}, e, {
            interpolate: zi
        });
    }
    function $o(e, t, a, o, n, s) {
        const { messages: r, onWarn: i, messageResolver: l, localeFallbacker: c } = e, m = c(e, o, a);
        let f = Q(), d, h = null;
        const g = "translate";
        for(let w = 0; w < m.length && (d = m[w], f = he(r, d) || Q(), (h = l(f, t)) === null && (h = he(f, t)), !Qt(h)); w++)if (!Ui(d, m)) {
            const E = No(e, t, d, s, g);
            E !== t && (h = E);
        }
        return [
            h,
            d,
            f
        ];
    }
    function Bo(e, t, a, o, n, s) {
        const { messageCompiler: r, warnHtmlMessage: i } = e;
        if (Ke(o)) {
            const c = o;
            return c.locale = c.locale || a, c.key = c.key || t, c;
        }
        if (r == null) {
            const c = (()=>o);
            return c.locale = a, c.key = t, c;
        }
        const l = r(o, Qi(e, a, n, o, i, s));
        return l.locale = a, l.key = t, l.source = o, l;
    }
    function ji(e, t, a) {
        return t(a);
    }
    function Ca(...e) {
        const [t, a, o] = e, n = Q();
        if (!R(t) && !fe(t) && !Ke(t) && !rt(t)) throw Ge(qe.INVALID_ARGUMENT);
        const s = fe(t) ? String(t) : (Ke(t), t);
        return fe(a) ? n.plural = a : R(a) ? n.default = a : ae(a) && !Ga(a) ? n.named = a : oe(a) && (n.list = a), fe(o) ? n.plural = o : R(o) ? n.default = o : ae(o) && le(n, o), [
            s,
            n
        ];
    }
    function Qi(e, t, a, o, n, s) {
        return {
            locale: t,
            key: a,
            warnHtmlMessage: n,
            onError: (r)=>{
                throw s && s(r), r;
            },
            onCacheKey: (r)=>Qs(t, a, r)
        };
    }
    function Xi(e, t, a, o, n) {
        const { modifiers: s, pluralRules: r, messageResolver: i, fallbackLocale: l, fallbackWarn: c, missingWarn: m, fallbackContext: f } = e, h = {
            locale: t,
            modifiers: s,
            pluralRules: r,
            messages: (w, E)=>{
                let p = i(a, w);
                if (p == null && (f || E)) {
                    const [v, , P] = $o(f || e, w, t, l, c, m);
                    p = v ?? i(P, w);
                }
                if (R(p) || rt(p)) {
                    let v = !1;
                    const y = Bo(e, w, t, p, w, ()=>{
                        v = !0;
                    });
                    return v ? Dn : y;
                } else return Ke(p) ? p : Dn;
            }
        }, g = Yi(e.processor, n);
        return g && (h.processor = g), o.list && (h.list = o.list), o.named && (h.named = o.named), fe(o.plural) && (h.pluralIndex = o.plural), h;
    }
    ei();
    const Ji = "11.4.24";
    function Zi() {
        typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (je().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (je().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (je().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (je().__INTLIFY_PROD_DEVTOOLS__ = !1);
    }
    const Ee = {
        UNEXPECTED_RETURN_TYPE: mi,
        INVALID_ARGUMENT: 25,
        MUST_BE_CALL_SETUP_TOP: 26,
        NOT_INSTALLED: 27,
        REQUIRED_VALUE: 28,
        INVALID_VALUE: 29,
        NOT_INSTALLED_WITH_PROVIDE: 31,
        UNEXPECTED_ERROR: 32,
        NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34
    };
    function Te(e, ...t) {
        return Zt(e, null, void 0);
    }
    const La = Je("__translateVNode"), Oa = Je("__datetimeParts"), Na = Je("__numberParts"), Vo = Je("__setPluralRules"), Wo = Je("__injectWithOption"), pt = Je("__dispose");
    let Ho = null;
    {
        const e = je().__VUE_INSTANCE_SETTERS__;
        oe(e) && e.push((t)=>{
            Ho = t;
        });
    }
    function Ye(e) {
        return !!co(e);
    }
    function Lt(e) {
        if (!G(e) || rt(e)) return e;
        for(const t in e)if (Re(e, t)) if (!t.includes(".")) G(e[t]) && Lt(e[t]);
        else {
            const a = t.split("."), o = a.length - 1;
            let n = e, s = !1;
            for(let i = 0; i < o; i++){
                if (a[i] === "__proto__") throw new Error(`unsafe key: ${a[i]}`);
                if (a[i] in n || (n[a[i]] = Q()), !G(n[a[i]])) {
                    s = !0;
                    break;
                }
                if (rt(n[a[i]]) && (To.includes(a[i + 1]) || a[i + 1] === "cacheKey")) {
                    s = !0;
                    break;
                }
                n = n[a[i]];
            }
            s || (n[a[o]] = e[t], delete e[t]);
            const r = n[a[o]];
            G(r) && Lt(r);
        }
        return e;
    }
    function Ja(e, t) {
        const { messages: a, __i18n: o, messageResolver: n, flatJson: s } = t, r = ae(a) ? a : oe(o) ? Q() : {
            [e]: Q()
        };
        if (oe(o) && o.forEach((i)=>{
            if ("locale" in i && "resource" in i) {
                const { locale: l, resource: c } = i;
                if (l) {
                    if (Ye(l)) return;
                    r[l] = he(r, l) || Q(), zt(c, r[l]);
                } else zt(c, r);
            } else R(i) && zt(JSON.parse(i), r);
        }), n == null && s) for(const i in r)Re(r, i) && Lt(r[i]);
        return r;
    }
    function qo(e) {
        return e.type;
    }
    function Go(e, t, a) {
        let o = G(t.messages) ? t.messages : Q();
        "__i18nGlobal" in a && (o = Ja(e.locale.value, {
            messages: o,
            __i18n: a.__i18nGlobal
        }));
        const n = Object.keys(o);
        n.length && n.forEach((s)=>{
            e.mergeLocaleMessage(s, o[s]);
        });
        {
            if (G(t.datetimeFormats)) {
                const s = Object.keys(t.datetimeFormats);
                s.length && s.forEach((r)=>{
                    e.mergeDateTimeFormat(r, t.datetimeFormats[r]);
                });
            }
            if (G(t.numberFormats)) {
                const s = Object.keys(t.numberFormats);
                s.length && s.forEach((r)=>{
                    e.mergeNumberFormat(r, t.numberFormats[r]);
                });
            }
        }
    }
    function Mn(e) {
        return N(ps, null, e, 0);
    }
    function Ot() {
        return Ho ?? us();
    }
    function Ko(e) {
        return e.scope;
    }
    function zo(e, t) {
        const a = Ko(e);
        a.active ? a.run(()=>eo(t)) : t();
    }
    const Fn = "__INTLIFY_META__", Un = ()=>[], ec = ()=>!1;
    let $n = 0;
    function Bn(e) {
        return ((t, a, o, n)=>e(a, o, Ot() || void 0, n));
    }
    const tc = ()=>{
        const e = Ot();
        let t = null;
        return e && (t = qo(e)[Fn]) ? {
            [Fn]: t
        } : null;
    };
    function Xt(e = {}) {
        const { __root: t, __injectWithOption: a } = e, o = t === void 0, n = e.flatJson, s = Yt ? O : ls;
        let r = Z(e.inheritLocale) ? e.inheritLocale : !0;
        const i = s(t && r ? t.locale.value : R(e.locale) ? e.locale : Ct), l = s(t && r ? t.fallbackLocale.value : R(e.fallbackLocale) || oe(e.fallbackLocale) || ae(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : i.value), c = s(Ja(i.value, e)), m = s(ae(e.datetimeFormats) ? e.datetimeFormats : {
            [i.value]: {}
        }), f = s(ae(e.numberFormats) ? e.numberFormats : {
            [i.value]: {}
        });
        let d = t ? t.missingWarn : Z(e.missingWarn) || st(e.missingWarn) ? e.missingWarn : !0, h = t ? t.fallbackWarn : Z(e.fallbackWarn) || st(e.fallbackWarn) ? e.fallbackWarn : !0, g = t ? t.fallbackRoot : Z(e.fallbackRoot) ? e.fallbackRoot : !0, w = !!e.fallbackFormat, E = ne(e.missing) ? e.missing : null, p = ne(e.missing) ? Bn(e.missing) : null, v = ne(e.postTranslation) ? e.postTranslation : null, P = t ? t.warnHtmlMessage : Z(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, y = !!e.escapeParameter;
        const T = t ? t.modifiers : ae(e.modifiers) ? e.modifiers : {};
        let A = e.pluralRules || t && t.pluralRules, S;
        S = (()=>{
            o && Pn(null);
            const k = {
                version: Ji,
                locale: i.value,
                fallbackLocale: l.value,
                messages: c.value,
                modifiers: T,
                pluralRules: A,
                missing: p === null ? void 0 : p,
                missingWarn: d,
                fallbackWarn: h,
                fallbackFormat: w,
                unresolving: !0,
                postTranslation: v === null ? void 0 : v,
                warnHtmlMessage: P,
                escapeParameter: y,
                messageResolver: e.messageResolver,
                messageCompiler: e.messageCompiler,
                __meta: {
                    framework: "vue"
                }
            };
            k.datetimeFormats = m.value, k.numberFormats = f.value;
            const L = Mi(k);
            return o && Pn(L), L;
        })(), qt(S, i.value, l.value);
        function H() {
            return [
                i.value,
                l.value,
                c.value,
                m.value,
                f.value
            ];
        }
        const ee = Y({
            get: ()=>i.value,
            set: (k)=>{
                S.locale = k, i.value = k;
            }
        });
        function X(k) {
            o || (S.fallbackContext = xi());
            try {
                return k();
            } finally{
                o || (S.fallbackContext = void 0);
            }
        }
        function J(k) {
            X(()=>qt(S, i.value, k));
        }
        const De = Y({
            get: ()=>l.value,
            set: (k)=>{
                l.value = k, S.fallbackLocale = l.value, J(l.value);
            }
        }), $ = Y(()=>c.value), B = Y(()=>m.value), M = Y(()=>f.value);
        function K() {
            return ne(v) ? v : null;
        }
        function j(k) {
            v = k, S.postTranslation = k;
        }
        function Ae() {
            return E;
        }
        function Ce(k) {
            k !== null && (p = Bn(k)), E = k, S.missing = p;
        }
        const Le = (k, L, de, me, ze, rs)=>{
            H();
            let ut;
            try {
                __INTLIFY_PROD_DEVTOOLS__, ut = X(()=>k(S));
            } finally{
                __INTLIFY_PROD_DEVTOOLS__;
            }
            if (de !== "translate exists" && fe(ut) && ut === ea || de === "translate exists" && !ut) {
                const [is, l_] = L();
                return t && g ? me(t) : ze(is);
            } else {
                if (rs(ut)) return ut;
                throw Te(Ee.UNEXPECTED_RETURN_TYPE);
            }
        };
        function Ft(...k) {
            return Le((L)=>Reflect.apply(xn, null, [
                    L,
                    ...k
                ]), ()=>Ca(...k), "translate", (L)=>Reflect.apply(L.t, L, [
                    ...k
                ]), (L)=>L, (L)=>R(L));
        }
        function na(...k) {
            const [L, de, me] = k;
            if (me && !G(me)) throw Te(Ee.INVALID_ARGUMENT);
            return Ft(L, de, le({
                resolvedMessage: !0
            }, me || {}));
        }
        function oa(...k) {
            return Le((L)=>Reflect.apply(Ln, null, [
                    L,
                    ...k
                ]), ()=>Pa(...k), "datetime format", (L)=>Reflect.apply(L.d, L, [
                    ...k
                ]), ()=>jt, (L)=>R(L) || oe(L));
        }
        function sa(...k) {
            return Le((L)=>Reflect.apply(Nn, null, [
                    L,
                    ...k
                ]), ()=>Ia(...k), "number format", (L)=>Reflect.apply(L.n, L, [
                    ...k
                ]), ()=>jt, (L)=>R(L) || oe(L));
        }
        function ra(k) {
            return k.map((L)=>R(L) || fe(L) || Z(L) ? Mn(String(L)) : L);
        }
        const Ut = {
            normalize: ra,
            interpolate: (k)=>k,
            type: "vnode"
        };
        function ia(...k) {
            return Le((L)=>{
                let de;
                const me = L;
                try {
                    me.processor = Ut, de = Reflect.apply(xn, null, [
                        me,
                        ...k
                    ]);
                } finally{
                    me.processor = null;
                }
                return de;
            }, ()=>Ca(...k), "translate", (L)=>L[La](...k), (L)=>[
                    Mn(L)
                ], (L)=>oe(L));
        }
        function $t(...k) {
            return Le((L)=>Reflect.apply(Nn, null, [
                    L,
                    ...k
                ]), ()=>Ia(...k), "number format", (L)=>L[Na](...k), Un, (L)=>R(L) || oe(L));
        }
        function ca(...k) {
            return Le((L)=>Reflect.apply(Ln, null, [
                    L,
                    ...k
                ]), ()=>Pa(...k), "datetime format", (L)=>L[Oa](...k), Un, (L)=>R(L) || oe(L));
        }
        function la(k) {
            A = k, S.pluralRules = A;
        }
        function Bt(k, L) {
            const de = lt(k), me = S.messageResolver(de, L);
            return me === null ? he(de, L) : me;
        }
        function kt(k, L) {
            return Le(()=>{
                if (!k) return !1;
                const de = R(L) ? L : i.value, me = R(L) ? [
                    de
                ] : S.localeFallbacker(S, l.value, de);
                for(let ze = 0; ze < me.length; ze++)if (Qt(Bt(me[ze], k))) return !0;
                return !1;
            }, ()=>[
                    k
                ], "translate exists", (de)=>Reflect.apply(de.te, de, [
                    k,
                    L
                ]), ec, (de)=>Z(de));
        }
        function Et(k) {
            let L = null;
            const de = S.localeFallbacker(S, l.value, i.value);
            for(let me = 0; me < de.length; me++){
                const ze = Bt(de[me], k);
                if (ze != null) {
                    L = ze;
                    break;
                }
            }
            return L;
        }
        function ct(k) {
            const L = Et(k);
            return L ?? (t ? t.tm(k) || {} : {});
        }
        function lt(k) {
            return he(c.value, k) || {};
        }
        function ua(k, L) {
            Ye(k) || (n && Lt(L), c.value[k] = L, S.messages = c.value);
        }
        function u(k, L) {
            Ye(k) || (c.value[k] = he(c.value, k) || {}, n && Lt(L), zt(L, c.value[k]), S.messages = c.value);
        }
        function _(k) {
            return he(m.value, k) || {};
        }
        function I(k, L) {
            Ye(k) || (m.value[k] = L, S.datetimeFormats = m.value, On(S, k, L));
        }
        function F(k, L) {
            Ye(k) || (m.value[k] = le(he(m.value, k) || {}, L), S.datetimeFormats = m.value, On(S, k, L));
        }
        function se(k) {
            return he(f.value, k) || {};
        }
        function ue(k, L) {
            Ye(k) || (f.value[k] = L, S.numberFormats = f.value, Rn(S, k, L));
        }
        function Pe(k, L) {
            Ye(k) || (f.value[k] = le(he(f.value, k) || {}, L), S.numberFormats = f.value, Rn(S, k, L));
        }
        $n++, ke(l, ()=>J(l.value), {
            deep: !0,
            flush: "sync"
        }), t && Yt && (ke(t.locale, (k)=>{
            r && (i.value = k, S.locale = k, qt(S, i.value, l.value));
        }), ke(t.fallbackLocale, (k)=>{
            r && (l.value = k, S.fallbackLocale = l.value, qt(S, i.value, l.value));
        }));
        const ye = {
            id: $n,
            locale: ee,
            fallbackLocale: De,
            get inheritLocale () {
                return r;
            },
            set inheritLocale (k){
                r = k, k && t && (ee.value = t.locale.value, De.value = t.fallbackLocale.value);
            },
            get availableLocales () {
                return Object.keys(c.value).sort();
            },
            messages: $,
            get modifiers () {
                return T;
            },
            get pluralRules () {
                return A || {};
            },
            get isGlobal () {
                return o;
            },
            get missingWarn () {
                return d;
            },
            set missingWarn (k){
                d = k, S.missingWarn = d;
            },
            get fallbackWarn () {
                return h;
            },
            set fallbackWarn (k){
                h = k, S.fallbackWarn = h;
            },
            get fallbackRoot () {
                return g;
            },
            set fallbackRoot (k){
                g = k;
            },
            get fallbackFormat () {
                return w;
            },
            set fallbackFormat (k){
                w = k, S.fallbackFormat = w;
            },
            get warnHtmlMessage () {
                return P;
            },
            set warnHtmlMessage (k){
                P = k, S.warnHtmlMessage = k;
            },
            get escapeParameter () {
                return y;
            },
            set escapeParameter (k){
                y = k, S.escapeParameter = k;
            },
            t: Ft,
            getLocaleMessage: lt,
            setLocaleMessage: ua,
            mergeLocaleMessage: u,
            getPostTranslationHandler: K,
            setPostTranslationHandler: j,
            getMissingHandler: Ae,
            setMissingHandler: Ce,
            [Vo]: la
        };
        return ye.datetimeFormats = B, ye.numberFormats = M, ye.rt = na, ye.te = kt, ye.tm = ct, ye.d = oa, ye.n = sa, ye.getDateTimeFormat = _, ye.setDateTimeFormat = I, ye.mergeDateTimeFormat = F, ye.getNumberFormat = se, ye.setNumberFormat = ue, ye.mergeNumberFormat = Pe, ye[Wo] = a, ye[La] = ia, ye[Oa] = ca, ye[Na] = $t, ye;
    }
    const ha = new WeakMap;
    function ft(e) {
        if (!st(e)) return !e;
        let t = ha.get(e);
        return t || (t = new RegExp(`^(?![\\s\\S]*(?:${e.source}))`, e.flags.replace(/[gy]/g, "")), ha.set(e, t), ha.set(t, e)), t;
    }
    function ac(e) {
        const t = R(e.locale) ? e.locale : Ct, a = R(e.fallbackLocale) || oe(e.fallbackLocale) || ae(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, o = ne(e.missing) ? e.missing : void 0, n = Z(e.silentTranslationWarn) || st(e.silentTranslationWarn) ? ft(e.silentTranslationWarn) : !0, s = Z(e.silentFallbackWarn) || st(e.silentFallbackWarn) ? ft(e.silentFallbackWarn) : !0, r = Z(e.fallbackRoot) ? e.fallbackRoot : !0, i = !!e.formatFallbackMessages, l = ae(e.modifiers) ? e.modifiers : {}, c = e.pluralizationRules, m = ne(e.postTranslation) ? e.postTranslation : void 0, f = R(e.warnHtmlInMessage) ? e.warnHtmlInMessage !== "off" : !0, d = !!e.escapeParameterHtml, h = Z(e.sync) ? e.sync : !0;
        let g = e.messages;
        if (ae(e.sharedMessages)) {
            const T = e.sharedMessages;
            g = Object.keys(T).reduce((S, V)=>{
                if (Ye(V)) return S;
                const H = he(S, V) || (S[V] = {});
                return le(H, T[V]), S;
            }, g || {});
        }
        const { __i18n: w, __root: E, __injectWithOption: p } = e, v = e.datetimeFormats, P = e.numberFormats, y = e.flatJson;
        return {
            locale: t,
            fallbackLocale: a,
            messages: g,
            flatJson: y,
            datetimeFormats: v,
            numberFormats: P,
            missing: o,
            missingWarn: n,
            fallbackWarn: s,
            fallbackRoot: r,
            fallbackFormat: i,
            modifiers: l,
            pluralRules: c,
            postTranslation: m,
            warnHtmlMessage: f,
            escapeParameter: d,
            messageResolver: e.messageResolver,
            inheritLocale: h,
            __i18n: w,
            __root: E,
            __injectWithOption: p
        };
    }
    function Ra(e = {}) {
        const t = Xt(ac(e)), { __extender: a } = e, o = {
            id: t.id,
            get locale () {
                return t.locale.value;
            },
            set locale (n){
                t.locale.value = n;
            },
            get fallbackLocale () {
                return t.fallbackLocale.value;
            },
            set fallbackLocale (n){
                t.fallbackLocale.value = n;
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
            set missing (n){
                t.setMissingHandler(n);
            },
            get silentTranslationWarn () {
                return ft(t.missingWarn);
            },
            set silentTranslationWarn (n){
                t.missingWarn = ft(n);
            },
            get silentFallbackWarn () {
                return ft(t.fallbackWarn);
            },
            set silentFallbackWarn (n){
                t.fallbackWarn = ft(n);
            },
            get modifiers () {
                return t.modifiers;
            },
            get formatFallbackMessages () {
                return t.fallbackFormat;
            },
            set formatFallbackMessages (n){
                t.fallbackFormat = n;
            },
            get postTranslation () {
                return t.getPostTranslationHandler();
            },
            set postTranslation (n){
                t.setPostTranslationHandler(n);
            },
            get sync () {
                return t.inheritLocale;
            },
            set sync (n){
                t.inheritLocale = n;
            },
            get warnHtmlInMessage () {
                return t.warnHtmlMessage ? "warn" : "off";
            },
            set warnHtmlInMessage (n){
                t.warnHtmlMessage = n !== "off";
            },
            get escapeParameterHtml () {
                return t.escapeParameter;
            },
            set escapeParameterHtml (n){
                t.escapeParameter = n;
            },
            get pluralizationRules () {
                return t.pluralRules || {};
            },
            __composer: t,
            t (...n) {
                return Reflect.apply(t.t, t, [
                    ...n
                ]);
            },
            rt (...n) {
                return Reflect.apply(t.rt, t, [
                    ...n
                ]);
            },
            te (n, s) {
                return t.te(n, s);
            },
            tm (n) {
                return t.tm(n);
            },
            getLocaleMessage (n) {
                return t.getLocaleMessage(n);
            },
            setLocaleMessage (n, s) {
                t.setLocaleMessage(n, s);
            },
            mergeLocaleMessage (n, s) {
                t.mergeLocaleMessage(n, s);
            },
            d (...n) {
                return Reflect.apply(t.d, t, [
                    ...n
                ]);
            },
            getDateTimeFormat (n) {
                return t.getDateTimeFormat(n);
            },
            setDateTimeFormat (n, s) {
                t.setDateTimeFormat(n, s);
            },
            mergeDateTimeFormat (n, s) {
                t.mergeDateTimeFormat(n, s);
            },
            n (...n) {
                return Reflect.apply(t.n, t, [
                    ...n
                ]);
            },
            getNumberFormat (n) {
                return t.getNumberFormat(n);
            },
            setNumberFormat (n, s) {
                t.setNumberFormat(n, s);
            },
            mergeNumberFormat (n, s) {
                t.mergeNumberFormat(n, s);
            }
        };
        return o.__extender = a, o;
    }
    function nc(e, t, a) {
        return {
            beforeCreate () {
                const o = Ot();
                if (!o) throw Te(Ee.UNEXPECTED_ERROR);
                const n = this.$options;
                if (n.i18n) {
                    const r = le({}, n.i18n);
                    if (n.__i18n && (r.__i18n = n.__i18n), r.__root = t, this === this.$root) this.$i18n = Vn(e, r);
                    else {
                        r.__injectWithOption = !0, r.__extender = a.__vueI18nExtend, this.$i18n = Ra(r);
                        const i = this.$i18n;
                        i.__extender && (i.__disposer = i.__extender(this.$i18n));
                    }
                } else if (n.__i18n) if (this === this.$root) this.$i18n = Vn(e, n);
                else {
                    this.$i18n = Ra({
                        __i18n: n.__i18n,
                        __injectWithOption: !0,
                        __extender: a.__vueI18nExtend,
                        __root: t
                    });
                    const r = this.$i18n;
                    r.__extender && (r.__disposer = r.__extender(this.$i18n));
                }
                else this.$i18n = e;
                n.__i18nGlobal && Go(t, n, n), this.$t = (...r)=>this.$i18n.t(...r), this.$rt = (...r)=>this.$i18n.rt(...r), this.$te = (r, i)=>this.$i18n.te(r, i), this.$d = (...r)=>this.$i18n.d(...r), this.$n = (...r)=>this.$i18n.n(...r), this.$tm = (r)=>this.$i18n.tm(r), a.__setInstance(o, this.$i18n);
                const s = this.$i18n;
                zo(o, ()=>{
                    s.__disposer && (s.__disposer(), delete s.__disposer, delete s.__extender), a.__deleteInstance(o);
                });
            },
            mounted () {},
            unmounted () {
                const o = Ot();
                if (!o) throw Te(Ee.UNEXPECTED_ERROR);
                const n = this.$i18n;
                n && (delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, n?.__disposer && (n.__disposer(), delete n.__disposer, delete n.__extender), a.__deleteInstance(o), delete this.$i18n);
            }
        };
    }
    function Vn(e, t) {
        e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[Vo](t.pluralizationRules || e.pluralizationRules);
        const a = Ja(e.locale, {
            messages: t.messages,
            __i18n: t.__i18n
        });
        return Object.keys(a).forEach((o)=>e.mergeLocaleMessage(o, a[o])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((o)=>e.mergeDateTimeFormat(o, t.datetimeFormats[o])), t.numberFormats && Object.keys(t.numberFormats).forEach((o)=>e.mergeNumberFormat(o, t.numberFormats[o])), e;
    }
    const Za = {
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
    function oc({ slots: e }, t) {
        return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((o, n)=>[
                ...o,
                ...n.type === mt ? n.children : [
                    n
                ]
            ], []) : t.reduce((a, o)=>{
            const n = e[o];
            return n && (a[o] = n()), a;
        }, Q());
    }
    function Yo() {
        return mt;
    }
    const sc = xt({
        name: "i18n-t",
        props: le({
            keypath: {
                type: String,
                required: !0
            },
            plural: {
                type: [
                    Number,
                    String
                ],
                validator: (e)=>fe(e) || !isNaN(e)
            }
        }, Za),
        setup (e, t) {
            const { slots: a, attrs: o } = t, n = e.i18n || $e({
                useScope: e.scope,
                __useComponent: !0
            });
            return ()=>{
                const s = ()=>{
                    const l = Object.keys(a).filter((f)=>f[0] !== "_"), c = Q();
                    e.locale && (c.locale = e.locale), e.plural !== void 0 && (c.plural = R(e.plural) ? +e.plural : e.plural);
                    const m = oc(t, l);
                    return n[La](e.keypath, m, c);
                }, r = le(Q(), o), i = R(e.tag) || G(e.tag) ? e.tag : Yo();
                return G(i) ? Ne(i, r, {
                    default: s
                }) : Ne(i, r, s());
            };
        }
    }), Wn = sc;
    function rc(e) {
        return oe(e) && !R(e[0]);
    }
    function jo(e, t, a, o) {
        const { slots: n, attrs: s } = t;
        return ()=>{
            const r = ()=>{
                const c = {
                    part: !0
                };
                let m = Q();
                e.locale && (c.locale = e.locale), R(e.format) ? c.key = e.format : G(e.format) && (R(e.format.key) && (c.key = e.format.key), m = Object.keys(e.format).reduce((h, g)=>a.includes(g) ? le(Q(), h, {
                        [g]: e.format[g]
                    }) : h, Q()));
                const f = o(e.value, c, m);
                let d = [
                    c.key
                ];
                return oe(f) ? d = f.map((h, g)=>{
                    const w = n[h.type], E = w ? w({
                        [h.type]: h.value,
                        index: g,
                        parts: f
                    }) : [
                        h.value
                    ];
                    return rc(E) && (E[0].key = `${h.type}-${g}`), E;
                }) : R(f) && (d = [
                    f
                ]), d;
            }, i = le(Q(), s), l = R(e.tag) || G(e.tag) ? e.tag : Yo();
            return G(l) ? Ne(l, i, {
                default: r
            }) : Ne(l, i, r());
        };
    }
    const ic = xt({
        name: "i18n-n",
        props: le({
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
        }, Za),
        setup (e, t) {
            const a = e.i18n || $e({
                useScope: e.scope,
                __useComponent: !0
            });
            return jo(e, t, Uo, (...o)=>a[Na](...o));
        }
    }), Hn = ic;
    function cc(e, t) {
        const a = e;
        if (e.mode === "composition") return a.__getInstance(t) || e.global;
        {
            const o = a.__getInstance(t);
            return o != null ? o.__composer : e.global.__composer;
        }
    }
    function lc(e) {
        const t = (r)=>{
            const { instance: i, value: l } = r;
            if (!i || !i.$) throw Te(Ee.UNEXPECTED_ERROR);
            const c = cc(e, i.$), m = qn(l);
            return [
                Reflect.apply(c.t, c, [
                    ...Gn(m)
                ]),
                c
            ];
        };
        return {
            created: (r, i)=>{
                const [l, c] = t(i);
                if (Yt) {
                    const m = Ko(i.instance.$);
                    m.active && (r.__i18nWatcher = m.run(()=>ke(c.locale, ()=>{
                            i.instance && i.instance.$forceUpdate();
                        })));
                }
                r.__composer = c, r.textContent = l;
            },
            unmounted: (r)=>{
                Yt && r.__i18nWatcher && (r.__i18nWatcher(), r.__i18nWatcher = void 0, delete r.__i18nWatcher), r.__composer && (r.__composer = void 0, delete r.__composer);
            },
            beforeUpdate: (r, { value: i })=>{
                if (r.__composer) {
                    const l = r.__composer, c = qn(i);
                    r.textContent = Reflect.apply(l.t, l, [
                        ...Gn(c)
                    ]);
                }
            },
            getSSRProps: (r)=>{
                const [i] = t(r);
                return {
                    textContent: i
                };
            }
        };
    }
    function qn(e) {
        if (R(e)) return {
            path: e
        };
        if (ae(e)) {
            if (!("path" in e)) throw Te(Ee.REQUIRED_VALUE, "path");
            return e;
        } else throw Te(Ee.INVALID_VALUE);
    }
    function Gn(e) {
        const { path: t, locale: a, args: o, choice: n, plural: s } = e, r = {}, i = o || {};
        return R(a) && (r.locale = a), fe(n) && (r.plural = n), fe(s) && (r.plural = s), [
            t,
            i,
            r
        ];
    }
    function uc(e, t, ...a) {
        const o = ae(a[0]) ? a[0] : {};
        (!Z(o.globalInstall) || o.globalInstall) && ([
            Wn.name,
            "I18nT"
        ].forEach((s)=>e.component(s, Wn)), [
            Hn.name,
            "I18nN"
        ].forEach((s)=>e.component(s, Hn)), [
            Yn.name,
            "I18nD"
        ].forEach((s)=>e.component(s, Yn))), e.directive("t", lc(t));
    }
    const dc = Je("global-vue-i18n");
    function _c(e = {}) {
        const t = __VUE_I18N_LEGACY_API__ && Z(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, a = Z(e.globalInjection) ? e.globalInjection : !0, o = new Map, [n, s] = pc(e, t), r = Je("");
        function i(f) {
            return o.get(f) || null;
        }
        function l(f, d) {
            o.set(f, d);
        }
        function c(f) {
            o.delete(f);
        }
        const m = {
            get mode () {
                return __VUE_I18N_LEGACY_API__ && t ? "legacy" : "composition";
            },
            install (f, ...d) {
                if (f.__VUE_I18N_SYMBOL__ = r, f.provide(f.__VUE_I18N_SYMBOL__, m), ae(d[0])) {
                    const w = d[0];
                    m.__composerExtend = w.__composerExtend, m.__vueI18nExtend = w.__vueI18nExtend;
                }
                let h = null;
                !t && a && (h = bc(f, m.global)), __VUE_I18N_FULL_INSTALL__ && uc(f, m, ...d), __VUE_I18N_LEGACY_API__ && t && f.mixin(nc(s, s.__composer, m));
                const g = f.unmount;
                f.unmount = ()=>{
                    h && h(), m.dispose(), g();
                };
            },
            get global () {
                return s;
            },
            dispose () {
                n.stop();
            },
            __instances: o,
            __getInstance: i,
            __setInstance: l,
            __deleteInstance: c
        };
        return m;
    }
    $e = function(e = {}) {
        const t = Ot();
        if (t == null) throw Te(Ee.MUST_BE_CALL_SETUP_TOP);
        if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__) throw Te(Ee.NOT_INSTALLED);
        const a = fc(t), o = gc(a), n = qo(t), s = mc(e, n);
        if (s === "global") return Go(o, e, n), o;
        if (s === "parent") {
            let l = Kn(a, t, e.__useComponent);
            return l == null && (l = o), l;
        }
        if (s === "isolated") {
            if (a.mode !== "composition") throw Te(Ee.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
            const l = a, c = le({}, e), m = Kn(a, t);
            c.__root = m || o;
            const f = Xt(c);
            return l.__composerExtend && (f[pt] = l.__composerExtend(f)), _s() && eo(()=>{
                const h = f[pt];
                h && (h(), delete f[pt]);
            }), f;
        }
        const r = a;
        let i = r.__getInstance(t);
        if (i == null) {
            const l = le({}, e);
            "__i18n" in n && (l.__i18n = n.__i18n), o && (l.__root = o), i = Xt(l), r.__composerExtend && (i[pt] = r.__composerExtend(i)), r.__setInstance(t, i), yc(r, t, i);
        }
        return i;
    };
    function pc(e, t) {
        const a = cs(), o = __VUE_I18N_LEGACY_API__ && t ? a.run(()=>Ra(e)) : a.run(()=>Xt(e));
        if (o == null) throw Te(Ee.UNEXPECTED_ERROR);
        return [
            a,
            o
        ];
    }
    function fc(e) {
        const t = ds(e.isCE ? dc : e.appContext.app.__VUE_I18N_SYMBOL__);
        if (!t) throw Te(e.isCE ? Ee.NOT_INSTALLED_WITH_PROVIDE : Ee.UNEXPECTED_ERROR);
        return t;
    }
    function mc(e, t) {
        return Ga(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
    }
    function gc(e) {
        return e.mode === "composition" ? e.global : e.global.__composer;
    }
    function Kn(e, t, a = !1) {
        let o = null;
        const n = t.root;
        let s = hc(t, a);
        for(; s != null;){
            const r = e;
            if (e.mode === "composition") o = r.__getInstance(s);
            else if (__VUE_I18N_LEGACY_API__) {
                const i = r.__getInstance(s);
                i != null && (o = i.__composer, a && o && !o[Wo] && (o = null));
            }
            if (o != null || n === s) break;
            s = s.parent;
        }
        return o;
    }
    function hc(e, t = !1) {
        return e == null ? null : t && e.vnode.ctx || e.parent;
    }
    function yc(e, t, a) {
        yt(()=>{}, t), zo(t, ()=>{
            const o = a;
            e.__deleteInstance(t);
            const n = o[pt];
            n && (n(), delete o[pt]);
        });
    }
    const vc = [
        "locale",
        "fallbackLocale",
        "availableLocales"
    ], zn = [
        "t",
        "rt",
        "d",
        "n",
        "tm",
        "te"
    ];
    function bc(e, t) {
        const a = Object.create(null);
        return vc.forEach((n)=>{
            const s = Object.getOwnPropertyDescriptor(t, n);
            if (!s) throw Te(Ee.UNEXPECTED_ERROR);
            const r = Zn(s.value) ? {
                get () {
                    return s.value.value;
                },
                set (i) {
                    s.value.value = i;
                }
            } : {
                get () {
                    return s.get && s.get();
                }
            };
            Object.defineProperty(a, n, r);
        }), e.config.globalProperties.$i18n = a, zn.forEach((n)=>{
            const s = Object.getOwnPropertyDescriptor(t, n);
            if (!s || !s.value) throw Te(Ee.UNEXPECTED_ERROR);
            Object.defineProperty(e.config.globalProperties, `$${n}`, s);
        }), ()=>{
            delete e.config.globalProperties.$i18n, zn.forEach((n)=>{
                delete e.config.globalProperties[`$${n}`];
            });
        };
    }
    const wc = xt({
        name: "i18n-d",
        props: le({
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
        }, Za),
        setup (e, t) {
            const a = e.i18n || $e({
                useScope: e.scope,
                __useComponent: !0
            });
            return jo(e, t, Fo, (...o)=>a[Oa](...o));
        }
    }), Yn = wc;
    Zi();
    Li(ui);
    Oi(Pi);
    Ni(hi);
    if (__INTLIFY_PROD_DEVTOOLS__) {
        const e = je();
        e.__INTLIFY__ = !0, di(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
    }
    let kc, Ec, Ac, Sc, Tc, Pc, Ic, Cc, Lc, Oc, Nc, Rc, Dc, xc, Mc, Fc, Uc, $c, Bc, Vc, Wc, Hc, qc, Gc, Kc, zc, Yc, jc, Qc, Xc, Jc, Zc, el, tl, al, nl, ol, sl, rl, il, cl, ll, ul, dl, fl, Ue, ml;
    kc = {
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
        copied: "已复制",
        finish: "完成"
    };
    Ec = {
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
    Ac = {
        placeholder: "搜索服务名称、账号或分类...",
        no_matching_accounts: "没有找到匹配的账号",
        selected_items: "已选 {count} 项",
        select_all_loaded: "全选已加载"
    };
    Sc = {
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
    Tc = {
        title: "关于",
        version: "版本",
        commit: "构建提交",
        platform: "运行环境",
        tagline: "一个十分安全的 2FA 服务管理工具",
        open_source_github: "GitHub",
        documentation: "Wiki"
    };
    Pc = {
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
    Ic = {
        appearance_desc: "个性化您的界面风格、语言以及布局显示。",
        theme_desc: "选择适合您的视觉风格",
        language_desc: "选择您偏好的界面语言",
        display_layout: "列表布局",
        layout_desc: "选择适合您的列表布局",
        layout_standard: "标准布局",
        layout_compact: "紧凑布局",
        language_changed: "语言已切换"
    };
    Cc = {
        dialog_title: "激活 NodeAuth Pro",
        dialog_intro: "激活后，即可将当前私有节点的数据加密同步至多端：",
        benefit_mobile_title: "移动端 App 加密同步",
        benefit_mobile_desc: "iOS / Android 扫码接入，端到端加密",
        benefit_ext_title: "浏览器扩展数据同步与自动填充",
        benefit_ext_desc: "Chrome / Safari / Firefox / Edge",
        shared_with_app_hint: "可直接使用已购买的 NodeAuth Pro 授权码激活",
        code_label: "授权码",
        code_placeholder: "NA-XXXX-XXXX-XXXX",
        domain_label: "绑定域名",
        domain_tip: "已自动锁定当前访问域名，激活后将与此域名绑定",
        local_host_warning: "当前为本地/内网地址，建议在正式公网域名下激活，避免占用域名额度",
        get_pro_link: "获取授权码",
        activate_btn: "立即激活",
        activate_success: "Pro 授权激活成功，已解锁跨端同步，现在可以配对设备。",
        activate_failed: "激活失败，请检查授权码或网络连接",
        card_title: "NodeAuth Pro 授权",
        pro_brand_title: "NodeAuth Pro",
        upgrade_title: "升级到 NodeAuth Pro",
        sidebar_upgrade_title: "升级到 Pro",
        sidebar_manage_desc: "已解锁跨端同步",
        card_desc_free: "解锁与 App、浏览器扩展的加密数据同步",
        card_desc_active: "已解锁跨端同步 · 查看或管理授权",
        free_tier_tag: "社区免费版",
        status_dialog_title: "NodeAuth Pro 授权状态",
        status_active: "已激活",
        status_active_desc: "当前节点已解锁跨端同步，与移动端 App 或浏览器扩展配对后即可进行端到端加密同步。",
        status_code_label: "授权码",
        status_source_label: "授权来源",
        env_configured_label: "NODEAUTH_LICENSE",
        env_readonly_tip: "当前授权通过服务端环境变量 NODEAUTH_LICENSE 生效，如需更换请在部署平台的环境变量中修改。",
        deactivate_btn: "解绑授权",
        deactivate_confirm_title: "确认解绑 Pro 授权？",
        deactivate_confirm_desc: "解绑后将清除本节点保存的授权凭据，新设备将无法接入同步（已连接设备不受影响，可随时重新输入授权码恢复）。",
        deactivate_success: "已解绑当前节点的 Pro 授权",
        deactivate_failed: "解绑失败，请稍后重试",
        errors: {
            INVALID_CODE: "授权码格式无效，请检查后重试。",
            MAX_BYOS_LIMIT_REACHED: "该授权码绑定的 BYOS 节点数量已达上限，请先在 App 或授权中心解绑旧节点。",
            LICENSE_NOT_FOUND: "未找到该授权码，请核对输入是否有误。",
            LICENSE_EXPIRED: "该 Pro 授权已过期，请续费后重新激活。",
            LICENSE_REVOKED: "该授权码已被吊销或停用，请联系支持团队。",
            INVALID_ISSUED_LICENSE: "签发的授权凭据签名校验未通过，请确认当前访问域名正确。",
            LICENSE_SERVER_INVALID_RESPONSE: "授权中心暂时响应异常，请稍后重试。",
            NETWORK_OR_SERVER_ERROR: "无法连接到授权中心，请检查节点网络连通性后重试。",
            LICENSE_ACTIVATION_FAILED: "激活失败，请检查授权码状态后重试。"
        }
    };
    Lc = {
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
        pair_mobile_app_desc: "扫码连接移动端 App，将私有节点数据端到端加密同步至手机。",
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
    Oc = {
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
    Nc = {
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
    Rc = {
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
    Dc = {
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
        web3_try_system_reopen: "尝试系统唤醒",
        ext_pairing_title: "浏览器扩展配对授权",
        ext_pairing_subtitle: "授权 NodeAuth 浏览器扩展接入当前节点，开启端到端加密数据同步",
        ext_reject_pairing: "拒绝授权",
        ext_activate_and_continue: "立即激活并继续配对",
        ext_device_id_label: "请求设备指纹",
        ext_security_protocol: "安全通道协议",
        ext_e2ee_protocol: "ECDH P-256 + AES-GCM 端到端加密",
        ext_pairing_security_note: "确认授权后，该扩展程序将能同步读取您的两步验证令牌数据。请确保请求来源为您信任的本地扩展。",
        ext_confirm_pairing: "确认授权",
        ext_pairing_modal_title: "浏览器扩展配对授权",
        ext_unknown_device: "未知浏览器扩展设备",
        ext_handshake_failed: "扩展程序握手配对失败，请重试",
        ext_error_no_device_key: "本地设备解密密钥不可用，请重新登录当前节点后再发起配对",
        ext_error_no_pubkey: "未检测到浏览器扩展程序响应，请确认扩展已启用并从扩展内重新点击「开始配对」"
    };
    xc = {
        not_supported: "您的浏览器不支持摄像头功能",
        no_access: "无法访问摄像头，请检查权限设置",
        no_qr_found: "未能从图片中识别出有效的二维码"
    };
    Mc = {
        feature_pro_required: "跨端数据同步需要 Pro 授权",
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
    Fc = {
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
            license_passed: "NODEAUTH_LICENSE 授权已激活",
            license_free_community: "社区免费模式（核心功能已就绪，Pro 配对特权可按需激活）"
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
    Uc = {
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
    $c = {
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
        pdf_usage_desc: "如果您的服务器环境变量丢失，请在重新部署时将此核心密钥填入环境变量 ENCRYPTION_KEY 即可恢复数据。",
        pdf_warning: "警告：切勿遗失此密钥，这是恢复您数据的唯一途径。",
        pdf_footer: "NodeAuth  A Secure 2FA Management Tool"
    };
    Bc = {
        light: "浅色模式",
        dark: "深色模式",
        auto: "跟随系统"
    };
    Vc = {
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
    Wc = {
        common: kc,
        pwa: Ec,
        search: Ac,
        menu: Sc,
        about: Tc,
        vault: Pc,
        settings: Ic,
        license: Cc,
        security: Lc,
        backup: Oc,
        migration: Nc,
        tools: Rc,
        auth: Dc,
        camera: xc,
        api_errors: Mc,
        healthCheck: Fc,
        passkey: Uc,
        emergency: $c,
        theme: Bc,
        decryption_error: Vc
    };
    Hc = {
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
        copied: "Copied",
        finish: "Finish"
    };
    qc = {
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
    Gc = {
        placeholder: "Search service, account, or category...",
        no_matching_accounts: "No matching accounts found",
        selected_items: "Selected {count} items",
        select_all_loaded: "Select all loaded"
    };
    Kc = {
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
    zc = {
        title: "About",
        version: "Version",
        commit: "Commit Hash",
        platform: "Platform",
        tagline: "A Secure 2FA Management Tool",
        open_source_github: "GitHub",
        documentation: "Wiki"
    };
    Yc = {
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
    jc = {
        appearance_desc: "Personalize your interface style, language and layout display.",
        theme_desc: "Choose the visual style that suits you",
        language_desc: "Select your preferred interface language",
        display_layout: "List Layout",
        layout_desc: "Choose the list layout that suits you",
        layout_standard: "Standard Layout",
        layout_compact: "Compact Layout",
        language_changed: "Language changed"
    };
    Qc = {
        dialog_title: "Activate NodeAuth Pro",
        dialog_intro: "Activate Pro to sync your vault across devices with end-to-end encryption:",
        benefit_mobile_title: "Mobile App Sync",
        benefit_mobile_desc: "iOS & Android · QR pairing, end-to-end encrypted",
        benefit_ext_title: "Browser Extension Sync & Autofill",
        benefit_ext_desc: "Chrome / Safari / Firefox / Edge",
        shared_with_app_hint: "You can activate using an existing NodeAuth Pro license key.",
        code_label: "License Key",
        code_placeholder: "NA-XXXX-XXXX-XXXX",
        domain_label: "Bound Domain",
        domain_tip: "Automatically locked to the current domain and bound upon activation",
        local_host_warning: "Local or private host detected. Activate on your production domain to avoid using a domain slot.",
        get_pro_link: "Get Pro License",
        activate_btn: "Activate Now",
        activate_success: "Pro activated. Cross-device sync is unlocked and ready to pair.",
        activate_failed: "Activation failed. Please check your license key or network connection.",
        card_title: "NodeAuth Pro License",
        pro_brand_title: "NodeAuth Pro",
        upgrade_title: "Upgrade to NodeAuth Pro",
        sidebar_upgrade_title: "Upgrade to Pro",
        sidebar_manage_desc: "Sync unlocked",
        card_desc_free: "Unlock encrypted sync for mobile apps & browser extensions",
        card_desc_active: "Cross-device sync unlocked · Manage license",
        free_tier_tag: "Community Free",
        status_dialog_title: "NodeAuth Pro License Status",
        status_active: "Active",
        status_active_desc: "Cross-device sync is unlocked on this node. Pair your mobile app or browser extension to start end-to-end encrypted sync.",
        status_code_label: "License Key",
        status_source_label: "License Source",
        env_configured_label: "NODEAUTH_LICENSE",
        env_readonly_tip: "This license is provided via the server NODEAUTH_LICENSE environment variable. Update it in your deployment settings if needed.",
        deactivate_btn: "Deactivate License",
        deactivate_confirm_title: "Deactivate Pro license?",
        deactivate_confirm_desc: "This removes the license from this node and pauses syncing new devices. Already connected devices remain unaffected, and you can reactivate anytime.",
        deactivate_success: "Pro license deactivated for this node",
        deactivate_failed: "Failed to deactivate license. Please try again.",
        errors: {
            INVALID_CODE: "Invalid license key format. Please check and try again.",
            MAX_BYOS_LIMIT_REACHED: "This license key has reached its BYOS node limit. Please unbind an old node in the app or license portal first.",
            LICENSE_NOT_FOUND: "License key not found. Please double-check your entry.",
            LICENSE_EXPIRED: "This Pro license has expired. Please renew to reactivate.",
            LICENSE_REVOKED: "This license key has been revoked. Please contact support.",
            INVALID_ISSUED_LICENSE: "Local signature verification failed. Please verify your node domain.",
            LICENSE_SERVER_INVALID_RESPONSE: "The license server returned an unexpected response. Please try again later.",
            NETWORK_OR_SERVER_ERROR: "Unable to reach the license server. Please check your server network connectivity.",
            LICENSE_ACTIVATION_FAILED: "Activation failed. Please verify your license key and try again."
        }
    };
    Xc = {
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
        pair_mobile_app_desc: "Pair the mobile app via QR code to sync your vault with end-to-end encryption.",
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
    Jc = {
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
    Zc = {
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
    el = {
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
    tl = {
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
        web3_try_system_reopen: "Try system re-open",
        ext_pairing_title: "Browser Extension Pairing Authorization",
        ext_pairing_subtitle: "Connect the NodeAuth browser extension to this node for end-to-end encrypted sync",
        ext_reject_pairing: "Reject",
        ext_activate_and_continue: "Activate & Continue",
        ext_device_id_label: "Requested Device Fingerprint",
        ext_security_protocol: "Security Protocol",
        ext_e2ee_protocol: "ECDH P-256 + AES-GCM End-to-End Encryption",
        ext_pairing_security_note: "Once authorized, this extension will be able to synchronize and read your two-factor tokens. Ensure the request comes from your trusted local extension.",
        ext_confirm_pairing: "Authorize",
        ext_pairing_modal_title: "Browser Extension Pairing Authorization",
        ext_unknown_device: "Unknown Extension Device",
        ext_handshake_failed: "Extension handshake pairing failed. Please try again.",
        ext_error_no_device_key: "Local device key is unavailable. Please sign in again before pairing.",
        ext_error_no_pubkey: "Browser extension was not detected. Please ensure the extension is enabled and click 'Start Pairing' from the extension again."
    };
    al = {
        not_supported: "Your browser does not support camera access.",
        no_access: "Cannot access camera. Please review your permission settings.",
        no_qr_found: "No valid QR code was detected in the image."
    };
    nl = {
        feature_pro_required: "Cross-device sync requires NodeAuth Pro",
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
    ol = {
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
            license_passed: "NODEAUTH_LICENSE is activated",
            license_free_community: "Community Free Mode (core features ready; Pro pairing can be activated on demand)"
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
    sl = {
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
    rl = {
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
    il = {
        light: "Light",
        dark: "Dark",
        auto: "Follow System"
    };
    cl = {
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
    ll = {
        common: Hc,
        pwa: qc,
        search: Gc,
        menu: Kc,
        about: zc,
        vault: Yc,
        settings: jc,
        license: Qc,
        security: Xc,
        backup: Jc,
        migration: Zc,
        tools: el,
        auth: tl,
        camera: al,
        api_errors: nl,
        healthCheck: ol,
        passkey: sl,
        emergency: rl,
        theme: il,
        decryption_error: cl
    };
    ul = ()=>(navigator.language || navigator.userLanguage).startsWith("zh") ? "zh-CN" : "en-US";
    dl = localStorage.getItem("app_locale") || ul();
    te = _c({
        legacy: !1,
        locale: dl,
        fallbackLocale: "en-US",
        messages: {
            "zh-CN": Wc,
            "en-US": ll
        }
    });
    _l = (e)=>{
        te.global.locale.value = e, localStorage.setItem("app_locale", e), document.documentElement.lang = e === "zh-CN" ? "zh-CN" : "en";
    };
    bt = Qe("layout", ()=>{
        const e = O(typeof window < "u" ? window.innerWidth < 768 : !1), t = O(!1), a = O(0), o = O(sessionStorage.getItem("app_active_tab") || "vault"), n = O(sessionStorage.getItem("app_active_category") || ""), s = O(null), r = O(""), i = O(!1), l = O(null), c = O("fade"), m = typeof window < "u" && window.innerWidth < 768 ? "compact" : "card", f = O(localStorage.getItem("app_vault_view_mode") || m), d = O(localStorage.getItem("app_ghost_mode") === "true"), h = localStorage.getItem("app_trash_mode"), g = O(h === null ? !0 : h === "true"), w = O(localStorage.getItem("app_sidebar_collapse") !== "false"), E = (M)=>{
            d.value = M, localStorage.setItem("app_ghost_mode", String(M));
        }, p = (M)=>{
            g.value = M, localStorage.setItem("app_trash_mode", String(M));
        }, v = localStorage.getItem("app_trash_retention"), P = O(v === null ? 30 : parseInt(v, 10)), y = (M)=>{
            P.value = M, localStorage.setItem("app_trash_retention", String(M));
        }, T = O(!1), A = {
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
        }, S = (M)=>{
            i.value = M !== void 0 ? M : !i.value, i.value || (r.value = "");
        }, V = Y(()=>s.value ? !0 : !!A[o.value]), H = ()=>{
            if (s.value) {
                s.value = null, c.value = "slide-right";
                return;
            }
            const M = A[o.value];
            M && (c.value = "slide-right", ee(M));
        }, ee = (M)=>{
            const K = o.value;
            s.value = null, A[K] === M ? c.value = "slide-right" : A[M] === K ? c.value = "slide-left" : c.value = "fade", o.value = M, sessionStorage.setItem("app_active_tab", M), i.value = !1, r.value = "";
        }, X = (M)=>{
            l.value = M;
        }, J = (M)=>{
            n.value = M, sessionStorage.setItem("app_active_category", M);
        }, De = ()=>{
            o.value = "vault", sessionStorage.setItem("app_active_tab", "vault"), a.value++;
        }, $ = ()=>{
            w.value = !w.value, localStorage.setItem("app_sidebar_collapse", w.value);
        }, B = (M)=>{
            f.value = M, localStorage.setItem("app_vault_view_mode", M);
        };
        return ke(d, (M)=>{
            M ? Ie.success({
                message: te.global.t("security.ghost_mode_active") || "Ghost Mode Enabled",
                grouping: !0
            }) : Ie.success({
                message: te.global.t("security.ghost_mode_inactive") || "Ghost Mode Disabled",
                grouping: !0
            });
        }), {
            isMobile: e,
            showMobileMenu: t,
            homeTabReset: a,
            app_active_tab: o,
            app_active_category: n,
            setActiveCategory: J,
            activeSubTool: s,
            searchQuery: r,
            isSearchVisible: i,
            isLoadingSearching: T,
            canGoBack: V,
            pageTransition: c,
            toggleSearch: S,
            setActiveTab: ee,
            goBack: H,
            resetHomeTab: De,
            appVaultViewMode: f,
            setVaultViewMode: B,
            appGhostMode: d,
            setGhostMode: E,
            appTrashMode: g,
            setTrashMode: p,
            appTrashRetention: P,
            setTrashRetention: y,
            isSidebarCollapsed: w,
            toggleSidebar: $,
            initialAddVaultParams: l,
            setAddVaultParams: X
        };
    });
    g_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        useLayoutStore: bt
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    ht = Qe("offline", ()=>{
        const e = O(localStorage.getItem("app_offline_mode") === "true"), t = O(typeof navigator < "u" ? !navigator.onLine : !1), a = Y(()=>e.value), o = Y(()=>t.value || a.value), n = O(new Set), s = (m)=>{
            e.value = m, localStorage.setItem("app_offline_mode", String(m));
        }, r = (m)=>{
            const f = new Set(n.value);
            f.add(m), n.value = f;
        }, i = (m)=>{
            const f = new Set(n.value);
            f.delete(m), n.value = f;
        }, l = (m)=>n.value.has(m), c = ()=>{
            typeof window > "u" || (window.addEventListener("online", ()=>{
                t.value = !1;
            }), window.addEventListener("offline", ()=>{
                t.value = !0;
            }), typeof navigator < "u" && (t.value = !navigator.onLine));
        };
        return ke(e, (m)=>{
            m ? Ie.success({
                message: te.global.t("security.offline_mode_active") || "Air-Gapped Mode Enabled",
                grouping: !0
            }) : Ie.success({
                message: te.global.t("security.offline_mode_inactive") || "Air-Gapped Mode Disabled. Syncing...",
                grouping: !0
            });
        }), {
            appOfflineMode: e,
            isPhysicalOffline: t,
            isManualOffline: a,
            isOffline: o,
            setOfflineMode: s,
            initNetworkStatus: c,
            conflictIds: n,
            registerConflict: r,
            removeConflict: i,
            isItemInConflict: l
        };
    });
    pl = Object.freeze(Object.defineProperty({
        __proto__: null,
        useOfflineStore: ht
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    fl = "NodeAuthDB";
    Ue = "app_key_store";
    ml = 1;
    function ta() {
        return new Promise((e, t)=>{
            const a = setTimeout(()=>{
                t(new Error("IndexedDB initialization timeout. The database may be locked by another instance."));
            }, 5e3), o = indexedDB.open(fl, ml);
            o.onblocked = ()=>{
                q.warn("[IDB] Database access is blocked by another session.");
            }, o.onerror = ()=>{
                clearTimeout(a), t(o.error);
            }, o.onsuccess = ()=>{
                clearTimeout(a), e(o.result);
            }, o.onupgradeneeded = (n)=>{
                const s = n.target.result;
                s.objectStoreNames.contains(Ue) || s.createObjectStore(Ue);
            };
        });
    }
    ge = async function(e, t) {
        const a = await ta();
        return new Promise((o, n)=>{
            const i = a.transaction(Ue, "readwrite").objectStore(Ue).put(t, e);
            i.onsuccess = ()=>o(), i.onerror = ()=>n(i.error);
        });
    };
    ce = async function(e) {
        const t = await ta();
        return new Promise((a, o)=>{
            const r = t.transaction(Ue, "readonly").objectStore(Ue).get(e);
            r.onsuccess = ()=>a(r.result), r.onerror = ()=>o(r.error);
        });
    };
    Se = async function(e) {
        const t = await ta();
        return new Promise((a, o)=>{
            const r = t.transaction(Ue, "readwrite").objectStore(Ue).delete(e);
            r.onsuccess = ()=>a(), r.onerror = ()=>o(r.error);
        });
    };
    async function gl() {
        const e = await ta();
        return new Promise((t, a)=>{
            const s = e.transaction(Ue, "readwrite").objectStore(Ue).clear();
            s.onsuccess = ()=>t(), s.onerror = ()=>a(s.error);
        });
    }
    function hl(e) {
        const a = `; ${document.cookie}`.split(`; ${e}=`);
        if (a.length === 2) return a.pop().split(";").shift();
    }
    let ya = !1;
    Oe = async function(e, t = {}) {
        if (ht().isManualOffline && !(e.includes("/api/oauth/login") || e.includes("/api/oauth/verify") || e.includes("/api/oauth/me") || e.includes("/api/health"))) {
            q.warn(`[Air-Gapped] Request blocked: ${e}`);
            const c = new Error("offline_mode_active");
            throw c.isOffline = !0, c;
        }
        const o = {
            "Content-Type": "application/json",
            ...t.headers
        }, n = hl("csrf_token");
        n && (o["X-CSRF-Token"] = n);
        const s = t.timeout || 3e4, r = new AbortController, i = setTimeout(()=>r.abort(), s);
        try {
            const l = await fetch(e, {
                ...t,
                headers: o,
                credentials: "include",
                signal: r.signal
            });
            if (clearTimeout(i), l.status === 204) return {
                success: !0
            };
            const c = await l.json();
            if (c.message && typeof c.message == "string" && c.message.includes("oauth_token_revoked")) {
                const m = new Error("oauth_token_revoked");
                throw m.isOAuthRevoked = !0, m;
            }
            if (l.status === 403 && c.message === "health_check_failed") {
                window.location.pathname !== "/health" && (window.location.href = "/health");
                const m = new Error("Security Check Failed");
                throw m.data = c.data, m.isSecurity = !0, m;
            }
            if (l.status === 401 || c.code === 401) {
                if (t.silent) throw new Error(c.message || c.error || "Unauthorized/Forbidden");
                if (!ya) {
                    ya = !0;
                    let m = c.message || c.error || "session_expired", f = "";
                    if (typeof m == "string" && m.includes(":")) {
                        const h = m.split(":");
                        m = h[0].trim(), f = h.slice(1).join(":").trim();
                    }
                    let d = te.global.te(`api_errors.${m}`) ? te.global.t(`api_errors.${m}`) : m;
                    if (f) {
                        let h = f.split(":"), g = h[0].trim();
                        te.global.te(`api_errors.${g}`) && (h[0] = te.global.t(`api_errors.${g}`), f = h.join(": ")), d = `${d}: ${f}`;
                    }
                    Ie.error(d);
                    try {
                        const h = new Promise((w, E)=>setTimeout(()=>E(new Error("clear timeout")), 3e3)), g = async ()=>{
                            try {
                                await it().clearUserInfo();
                            } catch  {
                                await Se("auth:user:profile"), await Se("vault:data:main"), await Se("vault:conf:backups"), await Se("sys:sec:device_salt");
                            }
                        };
                        await Promise.race([
                            g(),
                            h
                        ]);
                    } catch (h) {
                        q.error("[Request] Timeout or error during 401 cleanup", h);
                    } finally{
                        sessionStorage.removeItem("app_vault_session_key");
                    }
                    window.location.pathname !== "/login" ? window.location.href = "/login" : setTimeout(()=>{
                        ya = !1;
                    }, 1e3);
                }
                throw new Error(c.message || c.error || "Unauthorized/Forbidden");
            }
            if (!l.ok || c.success === !1) {
                if (!t.silent) {
                    let m = c.message || c.error || "request_failed", f = "";
                    if (typeof m == "string" && m.includes(":")) {
                        const h = m.split(":");
                        m = h[0].trim(), f = h.slice(1).join(":").trim();
                    }
                    let d = te.global.te(`api_errors.${m}`) ? te.global.t(`api_errors.${m}`) : m;
                    if (f) {
                        let h = f.split(":"), g = h[0].trim();
                        te.global.te(`api_errors.${g}`) && (h[0] = te.global.t(`api_errors.${g}`), f = h.join(": ")), d = `${d}: ${f}`;
                    }
                    Ie.error(d);
                }
                throw new Error(c.message || c.error || te.global.t("api_errors.request_failed"));
            }
            return c.data !== void 0 && Object.keys(c).includes("code") ? {
                success: !0,
                ...c.data
            } : c;
        } catch (l) {
            throw l.message !== "Unauthorized/Forbidden" && !t.silent && !l.isOAuthRevoked && !l.isOffline && (q.error("API Request Error:", l), (l.name === "TypeError" || l.message.includes("fetch") || l.name === "AbortError") && Ie.error(te.global.te("api_errors.network_error") ? te.global.t("api_errors.network_error") : te.global.t("auth.network_abnormal"))), l;
        }
    };
    tt = class extends Error {
        constructor(t, a = "AUTH_ERR"){
            super(t), this.name = "authError", this.code = a;
        }
    };
    let Qo, yl, St, xa, en, vl;
    Qo = ()=>{
        let e = localStorage.getItem("app_device_id");
        return e || (e = crypto.randomUUID ? crypto.randomUUID() : "dev-" + Math.random().toString(36).substring(2, 15), localStorage.setItem("app_device_id", e)), e;
    };
    h_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        getDeviceId: Qo
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    Da = {
        async getProviders () {
            try {
                return await Oe("/api/oauth/providers");
            } catch (e) {
                throw new tt(e.message || "获取登录方式失败", e.status);
            }
        },
        async getAuthorizeUrl (e) {
            try {
                return await Oe(`/api/oauth/authorize/${e}`);
            } catch (t) {
                throw new tt(t.message || "获取授权链接失败", t.status);
            }
        },
        async loginWithToken (e, t, a = null) {
            try {
                const o = {
                    ...t,
                    deviceId: await Qo()
                };
                return a && (o.publicKey = a), await Oe(`/api/oauth/callback/${e}`, {
                    method: "POST",
                    body: JSON.stringify(o)
                });
            } catch (o) {
                throw new tt(o.message || "登录验证失败", o.status);
            }
        },
        async logout () {
            try {
                return await Oe("/api/oauth/logout", {
                    method: "POST",
                    keepalive: !0
                });
            } catch (e) {
                return q.error(`Logout request failed: ${e.message || e}`), {
                    success: !1
                };
            }
        },
        async fetchMe (e = null) {
            try {
                const t = e ? {
                    "X-Public-Key": e
                } : {};
                return await Oe(`/api/oauth/me?_t=${Date.now()}`, {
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
                return await Oe("/api/emergency/confirm", {
                    method: "POST",
                    body: JSON.stringify({
                        lastFour: e
                    })
                });
            } catch (t) {
                throw new tt(t.message || "系统确认失败", t.status);
            }
        },
        async requestExtensionSession (e) {
            try {
                return await Oe("/api/oauth/extension-session", {
                    method: "POST",
                    body: JSON.stringify({
                        deviceId: e
                    }),
                    silent: !0
                });
            } catch (t) {
                throw new tt(t.message || "插件会话创建失败", t.status);
            }
        },
        async requestPairIntent () {
            try {
                return await Oe("/api/oauth/pair-intent", {
                    method: "POST"
                });
            } catch (e) {
                throw new tt(e.message || "配对意图生成失败", e.status);
            }
        },
        async checkPairStatus (e) {
            try {
                return await Oe(`/api/oauth/pair-status?ticketId=${e}`, {
                    method: "GET"
                });
            } catch (t) {
                throw new tt(t.message || "配对状态检查失败", t.status);
            }
        }
    };
    yl = 1e5;
    St = 16;
    xa = 12;
    en = "AES-GCM";
    vl = "SHA-256";
    be = typeof window < "u" ? window.crypto || window.msCrypto : globalThis.crypto;
    tn = function(e = "Using development fallback.") {
        if (be && be.subtle) return !1;
        if (typeof location < "u") {
            const t = location.hostname.startsWith("192.168.") || location.hostname.startsWith("10."), a = location.protocol === "http:";
            if (t && a) return q.warn(`Running locally via HTTP: ${e}`), !0;
        }
        throw new Error("Web Crypto API (window.crypto.subtle) is not available. Please ensure the context is secure (HTTPS).");
    };
    async function an(e, t) {
        const a = new TextEncoder, o = await be.subtle.importKey("raw", a.encode(e), {
            name: "PBKDF2"
        }, !1, [
            "deriveKey"
        ]);
        return be.subtle.deriveKey({
            name: "PBKDF2",
            salt: t,
            iterations: yl,
            hash: vl
        }, o, {
            name: en,
            length: 256
        }, !1, [
            "encrypt",
            "decrypt"
        ]);
    }
    Xo = async function(e, t, a = null) {
        if (tn("Skipping real encryption for Vault data.")) {
            const f = new TextEncoder().encode(JSON.stringify({
                __dev_mock_encryption: !0,
                data: e
            }));
            return Nt(f);
        }
        const o = a || be.getRandomValues(new Uint8Array(St)), n = be.getRandomValues(new Uint8Array(xa));
        let s;
        typeof t == "string" ? s = await an(t, o) : s = t;
        const i = new TextEncoder().encode(JSON.stringify(e)), l = await be.subtle.encrypt({
            name: en,
            iv: n
        }, s, i), c = new Uint8Array(o.length + n.length + l.byteLength);
        return c.set(o, 0), c.set(n, o.length), c.set(new Uint8Array(l), o.length + n.length), Nt(c);
    };
    Ma = async function(e, t) {
        if (tn("Skipping real decryption for Vault data.")) {
            try {
                const a = Rt(e), o = new TextDecoder, n = JSON.parse(o.decode(a));
                if (n.__dev_mock_encryption) return n.data;
            } catch  {}
            throw new Error("Web Crypto API missing: Cannot decrypt real secure data without HTTPS");
        }
        try {
            const a = Rt(e), o = a.slice(0, St), n = a.slice(St, St + xa), s = a.slice(St + xa);
            let r;
            typeof t == "string" ? r = await an(t, o) : r = t;
            const i = await be.subtle.decrypt({
                name: en,
                iv: n
            }, r, s), l = new TextDecoder;
            return JSON.parse(l.decode(i));
        } catch (a) {
            throw q.error("Decryption failed:", a), new Error("密码错误或数据损坏");
        }
    };
    async function bl(e, t) {
        return await an(e, t);
    }
    function Nt(e) {
        const t = new Uint8Array(e);
        let a = "";
        for(let o = 0; o < t.byteLength; o++)a += String.fromCharCode(t[o]);
        return typeof window < "u" ? window.btoa(a) : Buffer.from(a, "binary").toString("base64");
    }
    function Rt(e) {
        let t;
        typeof window < "u" ? t = window.atob(e) : t = Buffer.from(e, "base64").toString("binary");
        const a = t.length, o = new Uint8Array(a);
        for(let n = 0; n < a; n++)o[n] = t.charCodeAt(n);
        return o;
    }
    async function wl() {
        const e = await be.subtle.generateKey({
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
        ]), t = await be.subtle.exportKey("spki", e.publicKey);
        return {
            publicKey: Nt(t),
            privateKey: e.privateKey
        };
    }
    async function kl(e, t) {
        const a = Rt(e), o = await be.subtle.decrypt({
            name: "RSA-OAEP"
        }, t, a);
        return new TextDecoder().decode(o);
    }
    async function El(e) {
        const a = new TextEncoder().encode(e);
        return await be.subtle.digest("SHA-256", a);
    }
    Al = async function(e, t) {
        if (!e || !e.startsWith("nodeauth:")) return e;
        const a = e.slice(9), o = Rt(a);
        if (o.byteLength < 12) throw new Error("invalid_payload_length");
        const n = o.slice(0, 12), s = o.slice(12), r = Array.isArray(t) ? t : [
            t
        ];
        let i;
        for (const l of r)try {
            const c = await be.subtle.importKey("raw", l, "AES-GCM", !1, [
                "decrypt"
            ]), m = await be.subtle.decrypt({
                name: "AES-GCM",
                iv: n
            }, c, s);
            return new TextDecoder().decode(m);
        } catch (c) {
            i = c;
        }
        throw i || new Error("Decryption failed with all provided keys");
    };
    async function Sl(e, t) {
        if (!e || e.startsWith("nodeauth:")) return e;
        const a = be.getRandomValues(new Uint8Array(12)), n = new TextEncoder().encode(e), s = await be.subtle.importKey("raw", t, "AES-GCM", !1, [
            "encrypt"
        ]), r = await be.subtle.encrypt({
            name: "AES-GCM",
            iv: a
        }, s, n), i = new Uint8Array(a.length + r.byteLength);
        return i.set(a, 0), i.set(new Uint8Array(r), a.length), `nodeauth:${Nt(i.buffer)}`;
    }
    let Tl, Pl, Il, Gt, ve, Fa;
    Dt = Object.freeze(Object.defineProperty({
        __proto__: null,
        arrayBufferToBase64: Nt,
        base64ToArrayBuffer: Rt,
        cryptoObj: be,
        decryptDataWithPassword: Ma,
        decryptWithRSAPrivateKey: kl,
        deriveKeyDirectly: bl,
        deriveMaskingKeyFront: El,
        encryptDataWithPassword: Xo,
        generateRSAKeyPair: wl,
        maskSecretFront: Sl,
        shouldUseDevCryptoFallback: tn,
        unmaskSecretFront: Al
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    Tl = 1e5;
    Pl = 16;
    Il = 12;
    Gt = window.location.hostname;
    ve = {
        isBiometricSupported () {
            return pn() ? !!(window.PublicKeyCredential?.getClientExtensionCapabilities?.() || {}).prf : !1;
        },
        isLegacyBiometricSupported () {
            return pn();
        },
        cancelCurrentCeremony () {
            try {
                qs.cancelCeremony();
            } catch  {}
        },
        async enrollBiometricCompatible (e = {}) {
            const t = {
                challenge: "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE",
                rp: {
                    name: "NodeAuth",
                    id: Gt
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
                return (await _n(t)).id;
            } catch (a) {
                throw q.error(`[AppLockService] Compat enrollment failed: ${a.message || a}`), a;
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
                rpId: Gt
            };
            try {
                return !!await dn(a);
            } catch (o) {
                throw o?.name !== "AbortError" && q.error(`[AppLockService] Compat auth failed: ${o.name}`), o;
            }
        },
        async enrollBiometric (e = {}) {
            const t = {
                challenge: "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE",
                rp: {
                    name: "NodeAuth",
                    id: Gt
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
                const a = await _n(t);
                if (!a.clientExtensionResults?.prf) throw new Error("E_PRF_NOT_SUPPORTED");
                const o = await this.getBiometricKey(a.id);
                if (!o) throw new Error("E_DERIVATION_FAILED");
                return {
                    key: o,
                    credId: a.id
                };
            } catch (a) {
                throw q.error(`[AppLockService] Enrollment failed: ${a.message || a}`), a;
            }
        },
        async getBiometricKey (e, t = !1) {
            t && this.cancelCurrentCeremony();
            const a = "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE", o = {
                challenge: a,
                allowCredentials: e ? [
                    {
                        id: e,
                        type: "public-key"
                    }
                ] : [],
                userVerification: "required",
                rpId: Gt,
                extensions: {
                    prf: {
                        eval: {
                            first: a
                        }
                    }
                }
            };
            try {
                const s = (await dn(o)).clientExtensionResults?.prf;
                if (s?.results?.first) return new Uint8Array(s.results.first);
                throw new Error("PRF key not returned by hardware");
            } catch (n) {
                throw n?.name !== "AbortError" && q.error(`[AppLockService] Auth failed: ${n.name}`), n;
            }
        },
        async deriveKeyFromPin (e, t) {
            if (e.length !== 6) throw new Error("PIN must be 6 digits");
            const a = new TextEncoder, o = await crypto.subtle.importKey("raw", a.encode(e), {
                name: "PBKDF2"
            }, !1, [
                "deriveKey"
            ]);
            return await crypto.subtle.deriveKey({
                name: "PBKDF2",
                salt: t,
                iterations: Tl,
                hash: "SHA-256"
            }, o, {
                name: "AES-GCM",
                length: 256
            }, !1, [
                "encrypt",
                "decrypt"
            ]);
        },
        async encryptDeviceSalt (e, t) {
            const a = crypto.getRandomValues(new Uint8Array(Il)), o = new TextEncoder, n = await crypto.subtle.encrypt({
                name: "AES-GCM",
                iv: a
            }, t, o.encode(e));
            return {
                encrypted: new Uint8Array(n),
                iv: a,
                salt: null
            };
        },
        async decryptDeviceSalt (e, t, a) {
            try {
                const o = await crypto.subtle.decrypt({
                    name: "AES-GCM",
                    iv: t
                }, a, e);
                return new TextDecoder().decode(o);
            } catch  {
                return null;
            }
        },
        generateSalt () {
            return crypto.getRandomValues(new Uint8Array(Pl));
        }
    };
    Fa = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    y_ = function(e) {
        let t = 0, a = 0, o = 0;
        const n = e.toUpperCase().replace(/=+$/, "").replace(/[^A-Z2-7]/g, ""), s = new Uint8Array(Math.ceil(n.length * 5 / 8));
        for(let r = 0; r < n.length; r++){
            const i = Fa.indexOf(n[r]);
            i !== -1 && (a = a << 5 | i, t += 5, t >= 8 && (s[o++] = a >>> t - 8 & 255, t -= 8));
        }
        return s.slice(0, o);
    };
    v_ = function(e) {
        let t = 0, a = 0, o = "";
        const n = new Uint8Array(e);
        for(let s = 0; s < n.length; s++)for(a = a << 8 | n[s], t += 8; t >= 5;)o += Fa[a >>> t - 5 & 31], t -= 5;
        return t > 0 && (o += Fa[a << 5 - t & 31]), o;
    };
    b_ = function(e) {
        const t = e.replace(/[^0-9a-fA-F]/g, "");
        if (t.length % 2 !== 0) return new Uint8Array(0);
        const a = new Uint8Array(t.length / 2);
        for(let o = 0; o < t.length; o += 2)a[o / 2] = parseInt(t.substr(o, 2), 16);
        return a;
    };
    w_ = function(e) {
        return Array.from(new Uint8Array(e)).map((t)=>t.toString(16).padStart(2, "0")).join("");
    };
    k_ = function(e) {
        const t = new Uint8Array(e.length);
        for(let a = 0; a < e.length; a++)t[a] = e.charCodeAt(a);
        return t;
    };
    E_ = function(e) {
        return String.fromCharCode.apply(null, new Uint8Array(e));
    };
    A_ = function(e) {
        try {
            const t = atob(e.trim()), a = new Uint8Array(t.length);
            for(let o = 0; o < t.length; o++)a[o] = t.charCodeAt(o);
            return a;
        } catch  {
            return new Uint8Array(0);
        }
    };
    S_ = function(e) {
        const t = new Uint8Array(e);
        let a = "";
        for(let o = 0; o < t.byteLength; o++)a += String.fromCharCode(t[o]);
        return btoa(a);
    };
    jn = function() {
        const e = localStorage.getItem("app_time_offset"), t = e ? parseInt(e, 10) : 0;
        return Date.now() + t;
    };
    const va = O(Date.now() / 1e3);
    let At = null, Kt = 0, Qn = !1;
    Ua = fs(new Map);
    T_ = function() {
        return {
            currentTime: va,
            startTimer: ()=>{
                if (Kt++, Qn || (va.value = jn() / 1e3, Qn = !0), !At) {
                    const a = ()=>{
                        va.value = jn() / 1e3;
                    };
                    a(), At = setInterval(a, 1e3);
                }
            },
            stopTimer: ()=>{
                Kt--, Kt <= 0 && At && (clearInterval(At), At = null, Kt = 0);
            }
        };
    };
    let Zo, Ll, Ol;
    wt = Qe("appLock", ()=>{
        const e = O(!1), t = O(!1), a = O("none"), o = O(0), n = O(0), s = O(!1), r = O(0), i = O(0), l = O(!1), c = O(!1), m = O(null), f = O(null), d = O(null), h = O(null), g = async ()=>{
            if ([
                "biometric",
                "biometric_compat"
            ].includes(a.value)) try {
                const $ = await ce("sys:sec:bio_enc_salt"), B = await ce("sys:sec:bio_cred_id");
                $ && B && (m.value = {
                    encData: $,
                    credId: B
                });
            } catch ($) {
                q.error(`[AppLockStore] Pre-warm failed: ${$.message || $}`);
            }
        }, w = async ()=>{
            if (e.value) return;
            s.value = ve.isBiometricSupported() || ve.isLegacyBiometricSupported();
            const $ = await ce("sys:sec:lock_mode") || "none";
            a.value = $;
            const B = !!await ce("sys:sec:enc_device_salt");
            $ !== "none" && B && (t.value = !0, localStorage.removeItem("app_lock_last_hidden"), i.value = 0, g()), r.value = await ce("sys:sec:auto_lock_delay") || 0, document.addEventListener("visibilitychange", ()=>{
                if (a.value !== "none" && e.value && !l.value) {
                    if (document.visibilityState === "hidden") {
                        const M = Date.now();
                        i.value = M, localStorage.setItem("app_lock_last_hidden", M.toString()), Number(r.value) === 0 && ee();
                    } else if (document.visibilityState === "visible") {
                        const M = localStorage.getItem("app_lock_last_hidden"), K = i.value || Number(M || 0);
                        !t.value && Number(r.value) > 0 && K > 0 && !c.value && (Date.now() - K) / 1e3 > Number(r.value) && ee(), i.value = 0, localStorage.removeItem("app_lock_last_hidden");
                    }
                }
            }), e.value = !0;
        }, E = async ($)=>{
            const B = await ce("sys:sec:lock_mode");
            if (B && B !== "none") {
                t.value && (t.value = !0), g();
                return;
            }
            await ge("sys:sec:device_salt", $), f.value = $, a.value = "none", t.value = !1;
        }, p = async ()=>{
            if (f.value) return f.value;
            if (!t.value && a.value === "none") {
                const $ = await ce("sys:sec:device_salt");
                return $ && (f.value = $), $;
            }
            return null;
        }, v = async ()=>{
            const $ = await P();
            return $ ? $[0] : null;
        }, P = async ()=>{
            if (d.value) return d.value;
            const $ = await p();
            if (!$) return null;
            const { deriveMaskingKeyFront: B } = await ie(async ()=>{
                const { deriveMaskingKeyFront: j } = await Promise.resolve().then(()=>Dt);
                return {
                    deriveMaskingKeyFront: j
                };
            }, void 0), M = $.split(","), K = await Promise.all(M.map((j)=>B(j.trim())));
            return d.value = K, K;
        }, y = async ()=>{
            if (h.value) return h.value;
            const $ = await p();
            if (!$) return null;
            try {
                const { deriveKeyDirectly: B } = await ie(async ()=>{
                    const { deriveKeyDirectly: j } = await Promise.resolve().then(()=>Dt);
                    return {
                        deriveKeyDirectly: j
                    };
                }, void 0);
                let M = await ce("sys:sec:vault_stable_salt");
                M || (M = crypto.getRandomValues(new Uint8Array(16)), await ge("sys:sec:vault_stable_salt", M)), q.info("[AppLockStore] Deriving session vault key (PBKDF2 100k once)...");
                const K = await B($, M);
                return h.value = K, K;
            } catch (B) {
                return q.error("[AppLockStore] Failed to derive vault key:", B), null;
            }
        }, T = async ($)=>{
            if (!$ || $.length !== 6) throw new Error("PIN must be 6 digits");
            let B = f.value || await ce("sys:sec:device_salt");
            if (!B) throw new Error("System salt not found");
            const M = ve.generateSalt(), K = await ve.deriveKeyFromPin($, M), j = await ve.encryptDeviceSalt(B, K);
            await ge("sys:sec:enc_device_salt", {
                ...j,
                salt: M
            }), await ge("sys:sec:lock_mode", "pin"), a.value = "pin", t.value = !1, await Se("sys:sec:device_salt");
        }, A = async ($)=>{
            if (o.value >= 3) {
                const j = Date.now(), Ae = o.value >= 5 ? 3e5 : 3e4;
                if (j - n.value < Ae) {
                    const Ce = Math.ceil((Ae - (j - n.value)) / 1e3);
                    throw new Error(`Too many attempts. Wait ${Ce}s`);
                }
            }
            const B = await ce("sys:sec:enc_device_salt");
            if (!B) return !1;
            const M = await ve.deriveKeyFromPin($, B.salt), K = await ve.decryptDeviceSalt(B.encrypted, B.iv, M);
            return K ? (f.value = K, t.value = !1, o.value = 0, c.value = !0, setTimeout(()=>{
                c.value = !1;
            }, 1e3), !0) : (o.value++, n.value = Date.now(), !1);
        }, S = async ($ = {})=>{
            const B = ve.isBiometricSupported(), M = ve.isLegacyBiometricSupported();
            if (!B && !M) throw new Error("Biometric not supported");
            const K = await ce("sys:sec:device_salt") || f.value;
            if (!K) throw new Error("Unlocked state required");
            if (B) {
                const j = await ve.enrollBiometric($);
                if (!j) return !1;
                const Ae = await crypto.subtle.importKey("raw", j.key, {
                    name: "AES-GCM"
                }, !1, [
                    "encrypt"
                ]), Ce = await ve.encryptDeviceSalt(K, Ae);
                return await ge("sys:sec:bio_enc_salt", Ce), await ge("sys:sec:bio_cred_id", j.credId), await X("biometric"), g(), !0;
            } else {
                const j = await ve.enrollBiometricCompatible($);
                if (!j) return !1;
                const Ae = crypto.getRandomValues(new Uint8Array(32)), Ce = await crypto.subtle.importKey("raw", Ae, {
                    name: "AES-GCM"
                }, !1, [
                    "encrypt"
                ]), Le = await ve.encryptDeviceSalt(K, Ce);
                return await ge("sys:sec:bio_wrap_key", Ae), await ge("sys:sec:bio_enc_salt", Le), await ge("sys:sec:bio_cred_id", j), await X("biometric_compat"), g(), !0;
            }
        }, V = async ($ = !1)=>{
            if (l.value && !$) return !1;
            const B = $;
            if (m.value || await g(), !m.value) return !1;
            l.value = !0;
            const { encData: M, credId: K } = m.value;
            try {
                let j = null;
                if (a.value === "biometric" ? j = await ve.getBiometricKey(K, B) : a.value === "biometric_compat" && await ve.verifyBiometricCompatible(K, B) && (j = await ce("sys:sec:bio_wrap_key")), j) {
                    const Ae = await crypto.subtle.importKey("raw", j, {
                        name: "AES-GCM"
                    }, !1, [
                        "decrypt"
                    ]), Ce = await ve.decryptDeviceSalt(M.encrypted, M.iv, Ae);
                    if (Ce) return f.value = Ce, t.value = !1, o.value = 0, c.value = !0, setTimeout(()=>{
                        c.value = !1;
                    }, 1e3), !0;
                }
                return !1;
            } catch (j) {
                throw j;
            } finally{
                l.value = !1;
            }
        }, H = async ($)=>{
            const B = await ce("sys:sec:enc_device_salt");
            if (!B) return !1;
            const M = await ve.deriveKeyFromPin($, B.salt), K = await ve.decryptDeviceSalt(B.encrypted, B.iv, M);
            return K ? (await ge("sys:sec:device_salt", K), f.value = K, await Se("sys:sec:enc_device_salt"), await Se("sys:sec:bio_enc_salt"), await Se("sys:sec:bio_cred_id"), await X("none"), t.value = !1, !0) : !1;
        }, ee = ()=>{
            f.value = null, d.value = null, h.value = null, Ua.clear(), t.value = !0, g();
        }, X = async ($)=>{
            await ge("sys:sec:lock_mode", $), a.value = $;
        };
        return {
            isInitialized: e,
            isLocked: t,
            lockMode: a,
            autoLockDelay: r,
            failedAttempts: o,
            isBiometricAvailable: s,
            isUnlocking: l,
            ignoreAutoLockTemporarily: c,
            init: w,
            setDeviceKey: E,
            getDeviceKey: p,
            getMaskingKey: v,
            getAllMaskingKeys: P,
            getCachedVaultKey: y,
            setupPin: T,
            unlockWithPin: A,
            enableBiometric: S,
            unlockWithBiometric: V,
            disableLock: H,
            updateLockMode: X,
            setAutoLockDelay: async ($)=>{
                r.value = $, await ge("sys:sec:auto_lock_delay", $);
                const B = te.global.t("security.auto_lock_delay_updated");
                Ie.success({
                    message: B,
                    grouping: !0
                });
            },
            lock: ee,
            reset: ()=>{
                t.value = !1, a.value = "none", f.value = null, d.value = null, h.value = null, o.value = 0, m.value = null, Ua.clear();
            }
        };
    });
    P_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        useAppLockStore: wt
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    Jo = Qe("vault", ()=>{
        const e = wt(), t = O(!1), a = O(!1), o = O(!1), n = async ()=>{
            const d = await ce("vault:data:main");
            t.value = !!d;
        }, s = async ()=>{
            const d = await e.getDeviceKey();
            if (!d) {
                if (e.isLocked) return {
                    vault: []
                };
                throw new Error("设备授权信息已失效，请重新登录");
            }
            const h = await ce("vault:data:main");
            if (!h) return {
                vault: []
            };
            try {
                const g = await e.getCachedVaultKey(), w = await ce("sys:sec:vault_stable_salt"), p = (typeof h == "string" ? (await ie(async ()=>{
                    const { base64ToArrayBuffer: P } = await Promise.resolve().then(()=>Dt);
                    return {
                        base64ToArrayBuffer: P
                    };
                }, void 0)).base64ToArrayBuffer(h) : h).slice(0, 16);
                return w && p.every((P, y)=>P === w[y]) && g ? await Ma(h, g) : await Ma(h, d);
            } catch  {
                return {
                    vault: []
                };
            }
        }, r = async ({ serverTotal: d, delta: h = 0, localCount: g = void 0 } = {})=>{
            if (g !== void 0) await ge("vault:meta:local_count", g);
            else if (await ce("vault:meta:local_count") === void 0) {
                const p = await s();
                await ge("vault:meta:local_count", p.vault?.length || 0);
            }
            let w = await ce("vault:meta:server_total") || 0;
            d !== void 0 ? w = d : h !== 0 && (w = Math.max(0, w + h)), await ge("vault:meta:server_total", w);
        }, i = async (d)=>{
            const h = await e.getDeviceKey();
            if (!h) throw new Error("设备授权信息已失效，请重新登录");
            const g = await e.getCachedVaultKey(), w = await ce("sys:sec:vault_stable_salt"), E = await Xo(d, g || h, w);
            await ge("vault:data:main", E), await r({
                localCount: d.vault?.length || 0
            }), t.value = !0;
        };
        return {
            hasVault: t,
            isDirty: a,
            hasDecryptionError: o,
            init: n,
            getData: s,
            markDirty: ()=>{
                a.value = !0;
            },
            clearDirty: ()=>{
                a.value = !1;
            },
            saveData: i,
            updateMetadata: r,
            deleteItems: async (d)=>{
                if (!d || d.length === 0) return;
                const h = await s();
                if (h && h.vault) {
                    const g = h.vault.filter((w)=>!d.includes(w.id));
                    await i({
                        vault: g,
                        categoryStats: h.categoryStats || []
                    });
                }
            },
            unlock: async ()=>!0,
            setup: async ()=>{},
            reset: ()=>{
                a.value = !1, t.value = !1, o.value = !1, Ua.clear();
            }
        };
    });
    Cl = Qe("vaultSync", ()=>{
        const e = O([]), t = O(!1), a = O(!1), o = async ()=>{
            if (!a.value) try {
                const d = await ce("vault:sync:queue");
                if (d && Array.isArray(d)) {
                    e.value = d;
                    const h = ht();
                    d.forEach((g)=>{
                        g.status === "conflict" && h.registerConflict(g.id);
                    });
                }
            } finally{
                a.value = !0;
            }
        }, n = async ()=>{
            await ge("vault:sync:queue", JSON.parse(JSON.stringify(e.value)));
        }, s = Y(()=>e.value.length > 0), r = (d)=>e.value.some((h)=>h.id === d), i = async (d, h, g)=>{
            a.value || await o(), c(d, h, g), await n();
        }, l = async (d)=>{
            a.value || await o();
            for (const h of d)c(h.type, h.id, h.data);
            await n();
        }, c = (d, h, g)=>{
            const w = e.value.findIndex((E)=>E.id === h);
            if (w > -1) {
                const E = e.value[w];
                if (E.type === "create" && d === "delete") {
                    e.value.splice(w, 1);
                    return;
                }
                if (E.type === "delete" && d === "delete") return;
                E.type === "create" && d === "update" ? E.data = {
                    ...E.data,
                    ...g
                } : E.type === "update" && d === "update" ? E.data = {
                    ...E.data,
                    ...g
                } : e.value[w] = {
                    id: h,
                    type: d,
                    data: g,
                    timestamp: Date.now()
                };
            } else {
                const E = g?.updatedAt;
                e.value.push({
                    id: h,
                    type: d,
                    data: g,
                    baselineUpdatedAt: E,
                    timestamp: Date.now()
                });
            }
        };
        typeof window < "u" && window.addEventListener("online", async ()=>{
            const { useOfflineStore: d } = await ie(async ()=>{
                const { useOfflineStore: g } = await Promise.resolve().then(()=>pl);
                return {
                    useOfflineStore: g
                };
            }, void 0), h = d();
            if (s.value && !h.isOffline) try {
                const { vaultService: g } = await ie(async ()=>{
                    const { vaultService: w } = await import("./vaultService-oCNnIsWu.js").then(async (m)=>{
                        await m.__tla;
                        return m;
                    }).then((E)=>E.a);
                    return {
                        vaultService: w
                    };
                }, __vite__mapDeps([0,1,2,3,4]));
                await g.syncOfflineActions();
            } catch (g) {
                console.warn("[Sync-Store] Remote trigger failed:", g);
            }
        });
        const m = async ()=>{
            e.value = [], await Se("vault:sync:queue");
        };
        return o(), {
            syncQueue: e,
            isSyncing: t,
            isInitialized: a,
            hasPendingChanges: s,
            isItemPending: r,
            enqueueAction: i,
            enqueueActions: l,
            clearQueue: m,
            initQueue: o,
            saveQueue: n,
            resolveConflict: async (d, h)=>{
                const g = e.value.findIndex((E)=>E.id === d);
                if (g === -1) return;
                h === "force" ? (e.value[g].data.force = !0, e.value[g].status = "pending") : h === "discard" && e.value.splice(g, 1), ht().removeConflict(d), await n();
            }
        };
    });
    Zo = new Gs({
        defaultOptions: {
            queries: {
                retry: 1,
                refetchOnWindowFocus: !1,
                staleTime: 1e3 * 60 * 5
            }
        }
    });
    it = Qe("authUserInfo", ()=>{
        const e = wt(), t = Cl(), a = O({}), o = O(!1), n = O(!1), s = O(!1), r = O(""), i = O(""), l = O(!1), c = O(null), m = async ()=>{
            try {
                const { generateRSAKeyPair: y } = await ie(async ()=>{
                    const { generateRSAKeyPair: A } = await Promise.resolve().then(()=>Dt);
                    return {
                        generateRSAKeyPair: A
                    };
                }, void 0), T = await y();
                return c.value = T.privateKey, T.publicKey;
            } catch  {
                return null;
            }
        }, f = async (y)=>{
            if (!y || y.length <= 64 || !c.value) return y;
            try {
                const { decryptWithRSAPrivateKey: T } = await ie(async ()=>{
                    const { decryptWithRSAPrivateKey: A } = await Promise.resolve().then(()=>Dt);
                    return {
                        decryptWithRSAPrivateKey: A
                    };
                }, void 0);
                if (y.includes(".")) {
                    const A = y.split(".");
                    return (await Promise.all(A.map((V)=>T(V, c.value)))).join("");
                } else return await T(y, c.value);
            } catch  {
                return y;
            }
        }, d = ()=>{
            l.value = !0;
        }, h = ()=>{
            l.value = !1;
        }, g = ()=>{
            o.value = !0;
        }, w = async (y, T = !1, A = "", S = "", V = "")=>{
            a.value = y, s.value = T, r.value = A, i.value = V, await ge("auth:user:profile", y), await ge("auth:user:needsEmergency", T), S && await e.setDeviceKey(S);
        }, E = async ()=>{
            const y = await ce("auth:user:profile");
            y && (a.value = y);
            const T = await ce("auth:user:needsEmergency");
            T != null && (s.value = T);
        }, p = async ()=>{
            const y = Jo();
            e.reset(), y.reset(), await gl(), await t.clearQueue(), Zo.clear(), a.value = {}, s.value = !1, r.value = "", i.value = "", o.value = !0;
        };
        return {
            userInfo: a,
            isInitialized: o,
            isVerifying: l,
            needsEmergency: s,
            tempEncryptionKey: r,
            tempLicenseKey: i,
            isLoggingOut: n,
            setUserInfo: w,
            clearUserInfo: p,
            logout: async ()=>{
                n.value = !0;
                let y = null;
                try {
                    y = (await ie(()=>Promise.resolve().then(()=>n_), void 0)).default;
                } catch  {}
                Da.logout().catch(()=>{});
                try {
                    const T = new Promise((A, S)=>setTimeout(()=>S(new Error("clearUserInfo timeout")), 3e3));
                    await Promise.race([
                        p(),
                        T
                    ]);
                } catch (T) {
                    q.error("[Logout] Error clearing user info:", T), sessionStorage.removeItem("app_vault_session_key");
                }
                try {
                    y ? await y.push("/login") : window.location.href = "/login";
                } catch  {
                    window.location.href = "/login";
                } finally{
                    n.value = !1;
                }
            },
            fetchUserInfo: async ()=>{
                const y = await m(), T = await Da.fetchMe(y);
                if (T && T.success) {
                    let A = T.deviceKey || "";
                    return A && (A = await f(A)), await w(T.userInfo, !!T.needsEmergency, T.encryptionKey || "", A, T.license || ""), !0;
                } else return await p(), !1;
            },
            init: E,
            startVerifying: d,
            stopVerifying: h,
            markInitialized: g,
            generateAndSetRSAKeys: m,
            decryptDeviceKey: f
        };
    });
    es = Qe("theme", ()=>{
        const e = O(localStorage.getItem("app_theme_mode") || "auto"), t = O(!1), a = ()=>{
            s(), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ()=>{
                e.value === "auto" && s();
            });
        }, o = (r)=>{
            e.value = r, localStorage.setItem("app_theme_mode", r), s();
        }, n = ()=>{
            const r = t.value ? "light" : "dark";
            o(r);
        }, s = ()=>{
            let r = !1;
            e.value === "auto" ? r = window.matchMedia("(prefers-color-scheme: dark)").matches : r = e.value === "dark", t.value = r, r ? document.documentElement.classList.add("dark") : document.documentElement.classList.remove("dark");
            const i = r ? "#131313" : "#ffffff";
            document.querySelectorAll('meta[name="theme-color"]').forEach((c)=>{
                c.setAttribute("content", i);
            });
        };
        return {
            themeMode: e,
            isDark: t,
            initTheme: a,
            setThemeMode: o,
            toggleTheme: n
        };
    });
    Be = (e, t)=>{
        const a = e.__vccOpts || e;
        for (const [o, n] of t)a[o] = n;
        return a;
    };
    Ll = {
        name: "iconLocales"
    };
    Ol = {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        width: "24",
        height: "24"
    };
    function Nl(e, t, a, o, n, s) {
        return x(), W("svg", Ol, [
            ...t[0] || (t[0] = [
                C("path", {
                    fill: "currentColor",
                    d: "M5 15v2a2 2 0 0 0 2 2h3v2H7a4 4 0 0 1-4-4v-2zm13-5l4.4 11h-2.16l-1.2-3h-4.09l-1.2 3h-2.15L16 10zm-1 2.89L15.75 16h2.5zM8 2v2h4v7H8v3H6v-3H2V4h4V2zm9 1a4 4 0 0 1 4 4v2h-2V7a2 2 0 0 0-2-2h-3V3zM6 6H4v3h2zm4 0H8v3h2z"
                }, null, -1)
            ])
        ]);
    }
    let Dl, xl, Ml, Fl, Ul, $l, Bl, Vl, Wl, ts, Hl, ql, Gl, Kl, zl, Yl, as, jl, Ql, Xl, Jl, Zl, eu, tu, au;
    Rl = Be(Ll, [
        [
            "render",
            Nl
        ]
    ]);
    Dl = {
        class: "header-left"
    };
    xl = {
        key: 0,
        class: "header-center"
    };
    Ml = {
        class: "header-page-title"
    };
    Fl = {
        class: "header-right"
    };
    Ul = {
        key: 0,
        class: "guest-actions"
    };
    $l = {
        key: 1,
        class: "mobile-search-wrapper"
    };
    Bl = {
        key: 2,
        class: "mobile-actions"
    };
    Vl = {
        key: 3,
        class: "user-profile"
    };
    Wl = {
        class: "username"
    };
    ts = {
        __name: "theHeader",
        setup (e) {
            const { locale: t } = $e(), a = $a(), o = to(), n = bt(), s = ht(), r = it(), i = es(), l = O(null);
            ke(()=>n.isSearchVisible, (h)=>{
                h && ms(()=>{
                    l.value?.focus();
                });
            });
            const c = {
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
            }, m = ()=>{
                const h = t.value === "zh-CN" ? "en-US" : "zh-CN";
                _l(h);
            }, f = ()=>{
                a.path === "/" ? n.homeTabReset++ : o.push("/");
            }, d = {
                "totp-secret": "tools.totp_secret_title",
                "apps-review": "tools.apps_review_title",
                password: "tools.password_gen_title",
                "time-sync": "tools.time_sync_title",
                "qr-parser": "tools.qr_parser_title"
            };
            return (h, g)=>{
                const w = vt, E = Wa, p = Xe, v = so, P = Is;
                return x(), W("header", {
                    class: Tt([
                        "header",
                        {
                            "is-mobile-subpage": b(n).isMobile && b(n).canGoBack
                        }
                    ])
                }, [
                    C("div", Dl, [
                        b(n).isMobile && b(n).canGoBack ? (x(), _e(w, {
                            key: 0,
                            circle: "",
                            link: "",
                            icon: b(oo),
                            onClick: g[0] || (g[0] = (y)=>b(n).goBack()),
                            class: "header-back-btn"
                        }, null, 8, [
                            "icon"
                        ])) : re("", !0),
                        !b(n).isMobile || !b(n).canGoBack ? (x(), W("a", {
                            key: 1,
                            href: "#",
                            onClick: Ba(f, [
                                "prevent"
                            ]),
                            class: "header-home-link"
                        }, [
                            C("div", {
                                class: "header-logo",
                                onClick: g[1] || (g[1] = (...y)=>b(n).resetHomeTab && b(n).resetHomeTab(...y))
                            }, [
                                g[7] || (g[7] = C("img", {
                                    src: js,
                                    alt: "NodeAuth",
                                    class: "header-logo-img"
                                }, null, -1)),
                                g[8] || (g[8] = C("h2", {
                                    class: "header-logo-text"
                                }, "NodeAuth", -1)),
                                N(Va, {
                                    name: "tag-fade"
                                }, {
                                    default: D(()=>[
                                            b(s).isManualOffline ? (x(), _e(E, {
                                                key: 0,
                                                size: "small",
                                                type: "warning",
                                                effect: "dark",
                                                class: "status-tag manual-offline"
                                            }, {
                                                default: D(()=>[
                                                        pe(U(h.$t("common.offline_tag")), 1)
                                                    ]),
                                                _: 1
                                            })) : b(s).isPhysicalOffline ? (x(), _e(E, {
                                                key: 1,
                                                size: "small",
                                                type: "danger",
                                                effect: "dark",
                                                class: "status-tag passive-offline"
                                            }, {
                                                default: D(()=>[
                                                        pe(U(h.$t("common.network_error_tag")), 1)
                                                    ]),
                                                _: 1
                                            })) : re("", !0)
                                        ]),
                                    _: 1
                                })
                            ])
                        ])) : re("", !0)
                    ]),
                    b(n).isMobile && b(n).canGoBack ? (x(), W("div", xl, [
                        C("h2", Ml, U(b(n).activeSubTool ? h.$t(d[b(n).activeSubTool]) : h.$t(c[b(n).app_active_tab])), 1)
                    ])) : re("", !0),
                    C("div", Fl, [
                        b(a).meta.requiresAuth ? re("", !0) : (x(), W("div", Ul, [
                            N(w, {
                                circle: "",
                                icon: b(i).isDark ? b(Ss) : b(Ts),
                                onClick: b(i).toggleTheme,
                                class: "header-action-btn"
                            }, null, 8, [
                                "icon",
                                "onClick"
                            ]),
                            N(w, {
                                circle: "",
                                icon: Rl,
                                title: h.$i18n.locale === "zh-CN" ? "English" : "切换语言",
                                onClick: m,
                                class: "header-action-btn"
                            }, null, 8, [
                                "title"
                            ])
                        ])),
                        b(n).isMobile && b(n).isSearchVisible ? (x(), W("div", $l, [
                            N(v, {
                                ref_key: "mobileSearchInput",
                                ref: l,
                                modelValue: b(n).searchQuery,
                                "onUpdate:modelValue": g[2] || (g[2] = (y)=>b(n).searchQuery = y),
                                placeholder: h.$t("search.placeholder"),
                                clearable: "",
                                class: "header-search-input"
                            }, {
                                prefix: D(()=>[
                                        b(n).isLoadingSearching && b(n).searchQuery ? (x(), _e(p, {
                                            key: 0,
                                            class: "is-loading"
                                        }, {
                                            default: D(()=>[
                                                    N(b(ka))
                                                ]),
                                            _: 1
                                        })) : (x(), _e(p, {
                                            key: 1
                                        }, {
                                            default: D(()=>[
                                                    N(b(un))
                                                ]),
                                            _: 1
                                        }))
                                    ]),
                                _: 1
                            }, 8, [
                                "modelValue",
                                "placeholder"
                            ]),
                            N(w, {
                                link: "",
                                onClick: g[3] || (g[3] = (y)=>b(n).toggleSearch(!1)),
                                class: "search-cancel-btn"
                            }, {
                                default: D(()=>[
                                        pe(U(h.$t("common.cancel")), 1)
                                    ]),
                                _: 1
                            })
                        ])) : re("", !0),
                        b(n).isMobile && b(a).meta.requiresAuth && b(n).app_active_tab === "vault" && !b(n).isSearchVisible ? (x(), W("div", Bl, [
                            N(w, {
                                circle: "",
                                onClick: g[4] || (g[4] = (y)=>b(n).toggleSearch(!0)),
                                class: "header-action-btn shadow-btn"
                            }, {
                                default: D(()=>[
                                        b(n).isLoadingSearching ? (x(), _e(p, {
                                            key: 0,
                                            class: "is-loading"
                                        }, {
                                            default: D(()=>[
                                                    N(b(ka))
                                                ]),
                                            _: 1
                                        })) : (x(), _e(p, {
                                            key: 1
                                        }, {
                                            default: D(()=>[
                                                    N(b(un))
                                                ]),
                                            _: 1
                                        }))
                                    ]),
                                _: 1
                            }),
                            N(w, {
                                circle: "",
                                type: "primary",
                                icon: b(Ps),
                                onClick: g[5] || (g[5] = (y)=>b(n).setActiveTab("add-vault")),
                                class: "header-add-btn shadow-btn"
                            }, null, 8, [
                                "icon"
                            ])
                        ])) : re("", !0),
                        !b(n).isMobile && b(a).meta.requiresAuth ? (x(), W("div", Vl, [
                            N(P, {
                                size: 32,
                                src: b(r).userInfo?.avatar || "",
                                onError: g[6] || (g[6] = (y)=>!0)
                            }, {
                                default: D(()=>[
                                        pe(U(b(r).userInfo?.username ? b(r).userInfo.username.charAt(0).toUpperCase() : "?"), 1)
                                    ]),
                                _: 1
                            }, 8, [
                                "src"
                            ]),
                            C("span", Wl, U(b(r).userInfo?.username || "NodeAuth"), 1)
                        ])) : re("", !0)
                    ])
                ], 2);
            };
        }
    };
    Hl = {
        class: "global-footer"
    };
    ql = {
        class: "footer-content"
    };
    Gl = {
        key: 0
    };
    Kl = [
        "title"
    ];
    zl = {
        key: 0,
        class: "commit-hash"
    };
    Yl = {
        __name: "theFooter",
        setup (e) {
            const t = bt(), a = "__DIST_COMMIT_HASH__", o = "3.1.1";
            return (n, s)=>(x(), W("footer", Hl, [
                    C("div", ql, [
                        C("p", null, [
                            pe(" ©" + U(new Date().getFullYear()) + " ", 1),
                            s[2] || (s[2] = C("a", {
                                href: "https://github.com/nodeauth/nodeauth-worker",
                                target: "_blank",
                                rel: "noopener noreferrer"
                            }, "NodeAuth", -1)),
                            b(t).isMobile ? re("", !0) : (x(), W("span", Gl, [
                                ...s[0] || (s[0] = [
                                    C("span", {
                                        class: "divider"
                                    }, "|", -1),
                                    pe(" A Secure 2FA Management Tool ", -1)
                                ])
                            ])),
                            C("span", {
                                class: "version-info",
                                title: `Commit Hash: ${b(a)}`
                            }, [
                                s[1] || (s[1] = C("span", {
                                    class: "divider"
                                }, "|", -1)),
                                pe(" v" + U(b(o)), 1),
                                b(a) && b(a) !== "unknown" ? (x(), W("span", zl, " (" + U(b(a)) + ")", 1)) : re("", !0)
                            ], 8, Kl)
                        ])
                    ])
                ]));
        }
    };
    as = Be(Yl, [
        [
            "__scopeId",
            "data-v-e48f96a8"
        ]
    ]);
    jl = {
        class: "layout-main-content"
    };
    Ql = {
        class: "text-16 ls-1"
    };
    Xl = {
        __name: "mainLayout",
        setup (e) {
            const t = bt(), a = it(), o = Y(()=>t.isMobile ? {
                    minHeight: "440px"
                } : {
                    paddingLeft: t.isSidebarCollapsed ? "64px" : "240px",
                    minHeight: "520px",
                    transition: "padding-left 0.3s"
                });
            let n = 0, s = 0;
            const r = O(0), i = O(!1), l = O(!1), c = (d)=>{
                !t.isMobile || !t.canGoBack || (n = d.touches[0].clientX, s = Date.now(), r.value = 0, l.value = !1, i.value = n < 50);
            }, m = (d)=>{
                if (!i.value) return;
                const h = d.touches[0].clientX;
                if (r.value = Math.max(0, h - n), r.value >= 50 && !l.value) {
                    if ("vibrate" in navigator) try {
                        navigator.vibrate(25);
                    } catch  {}
                    l.value = !0;
                }
                r.value < 40 && (l.value = !1);
            }, f = (d)=>{
                if (!i.value) return;
                const h = d.changedTouches[0].clientX, g = Date.now() - s;
                h - n > 50 && g < 1500 && t.goBack(), i.value = !1, r.value = 0, l.value = !1;
            };
            return (d, h)=>{
                const g = Xe;
                return x(), W("div", {
                    class: "layout-main",
                    onTouchstart: c,
                    onTouchmove: m,
                    onTouchend: f
                }, [
                    b(t).isMobile && b(n) < 50 && r.value > 5 ? (x(), W("div", {
                        key: 0,
                        class: "swipe-back-feedback",
                        style: wa({
                            opacity: Math.min(r.value / 100, .9),
                            transform: `translateY(-50%) translateX(${Math.min(r.value - 45, 15)}px) scale(${.8 + Math.min(r.value / 350, .4)})`
                        })
                    }, [
                        N(g, null, {
                            default: D(()=>[
                                    N(b(oo))
                                ]),
                            _: 1
                        })
                    ], 4)) : re("", !0),
                    N(ts),
                    C("main", jl, [
                        b(a).isVerifying ? (x(), W("div", {
                            key: 0,
                            class: "flex-column flex-center text-secondary content-loading-container",
                            style: wa(b(o))
                        }, [
                            N(g, {
                                class: "is-loading mb-20 text-primary",
                                size: 48
                            }, {
                                default: D(()=>[
                                        N(b(ka))
                                    ]),
                                _: 1
                            }),
                            C("p", Ql, U(d.$t("common.loading_data")), 1)
                        ], 4)) : (x(), _e(b(ao), {
                            key: 1
                        }))
                    ]),
                    b(t).isMobile ? re("", !0) : (x(), _e(as, {
                        key: 1
                    }))
                ], 32);
            };
        }
    };
    Jl = {
        class: "layout-blank"
    };
    Zl = {
        class: "layout-blank-content"
    };
    eu = {
        __name: "blankLayout",
        setup (e) {
            return (t, a)=>(x(), W("div", Jl, [
                    N(ts),
                    C("main", Zl, [
                        N(b(ao))
                    ]),
                    N(as)
                ]));
        }
    };
    tu = {
        name: "iconFingerprint"
    };
    au = {
        fill: "currentColor",
        width: "1em",
        height: "1em",
        viewBox: "0 0 512 512",
        xmlns: "http://www.w3.org/2000/svg"
    };
    function nu(e, t, a, o, n, s) {
        return x(), W("svg", au, [
            ...t[0] || (t[0] = [
                C("path", {
                    d: "M390.42,75.28a10.45,10.45,0,0,1-5.32-1.44C340.72,50.08,302.35,40,256.35,40c-45.77,0-89.23,11.28-128.76,33.84C122,77,115.11,74.8,111.87,69a12.4,12.4,0,0,1,4.63-16.32A281.81,281.81,0,0,1,256.35,16c49.23,0,92.23,11.28,139.39,36.48a12,12,0,0,1,4.85,16.08A11.3,11.3,0,0,1,390.42,75.28Zm-330.79,126a11.73,11.73,0,0,1-6.7-2.16,12.26,12.26,0,0,1-2.78-16.8c22.89-33.6,52-60,86.69-78.48C209.42,65,302.35,64.72,375.16,103.6c34.68,18.48,63.8,44.64,86.69,78a12.29,12.29,0,0,1-2.78,16.8,11.26,11.26,0,0,1-16.18-2.88c-20.8-30.24-47.15-54-78.36-70.56-66.34-35.28-151.18-35.28-217.29.24-31.44,16.8-57.79,40.8-78.59,71A10,10,0,0,1,59.63,201.28ZM204.1,491a10.66,10.66,0,0,1-8.09-3.6C175.9,466.48,165,453,149.55,424c-16-29.52-24.27-65.52-24.27-104.16,0-71.28,58.71-129.36,130.84-129.36S387,248.56,387,319.84a11.56,11.56,0,1,1-23.11,0c0-58.08-48.32-105.36-107.72-105.36S148.4,261.76,148.4,319.84c0,34.56,7.39,66.48,21.49,92.4,14.8,27.6,25,39.36,42.77,58.08a12.67,12.67,0,0,1,0,17A12.44,12.44,0,0,1,204.1,491Zm165.75-44.4c-27.51,0-51.78-7.2-71.66-21.36a129.1,129.1,0,0,1-55-105.36,11.57,11.57,0,1,1,23.12,0,104.28,104.28,0,0,0,44.84,85.44c16.41,11.52,35.6,17,58.72,17a147.41,147.41,0,0,0,24-2.4c6.24-1.2,12.25,3.12,13.4,9.84a11.92,11.92,0,0,1-9.47,13.92A152.28,152.28,0,0,1,369.85,446.56ZM323.38,496a13,13,0,0,1-3-.48c-36.76-10.56-60.8-24.72-86-50.4-32.37-33.36-50.16-77.76-50.16-125.28,0-38.88,31.9-70.56,71.19-70.56s71.2,31.68,71.2,70.56c0,25.68,21.5,46.56,48.08,46.56s48.08-20.88,48.08-46.56c0-90.48-75.13-163.92-167.59-163.92-65.65,0-125.75,37.92-152.79,96.72-9,19.44-13.64,42.24-13.64,67.2,0,18.72,1.61,48.24,15.48,86.64,2.32,6.24-.69,13.2-6.7,15.36a11.34,11.34,0,0,1-14.79-7,276.39,276.39,0,0,1-16.88-95c0-28.8,5.32-55,15.72-77.76,30.75-67,98.94-110.4,173.6-110.4,105.18,0,190.71,84.24,190.71,187.92,0,38.88-31.9,70.56-71.2,70.56s-71.2-31.68-71.2-70.56C303.5,293.92,282,273,255.42,273s-48.08,20.88-48.08,46.56c0,41,15.26,79.44,43.23,108.24,22,22.56,43,35,75.59,44.4,6.24,1.68,9.71,8.4,8.09,14.64A11.39,11.39,0,0,1,323.38,496Z"
                }, null, -1)
            ])
        ]);
    }
    let su, ru, iu, cu, lu, uu, du, _u, pu, fu, mu, gu, hu, yu, vu;
    ou = Be(tu, [
        [
            "render",
            nu
        ]
    ]);
    su = {
        key: 0,
        class: "security-lock-overlay"
    };
    ru = {
        class: "lock-panel"
    };
    iu = {
        class: "lock-header"
    };
    cu = {
        class: "lock-icon-circle"
    };
    lu = {
        class: "keypad"
    };
    uu = [
        "onClick"
    ];
    du = {
        class: "lock-footer mt-20"
    };
    _u = {
        __name: "appLockOverlay",
        setup (e) {
            const { t } = $e(), a = wt(), o = it(), n = $a(), s = Y(()=>a.isLocked && n.meta.requiresAuth && !n.meta.skipPinLock), r = O(""), i = O(!1), l = (g)=>{
                q.info(`[PWA-Debug] ${g}`);
            }, c = (g)=>{
                r.value.length < 6 && (r.value += g);
            }, m = ()=>{
                r.value = r.value.slice(0, -1);
            }, f = async (g = !1)=>{
                if (s.value) try {
                    l(g ? "👉 用户手动触发生物识别" : "🤖 系统探测到前台激活，尝试自动唤起"), await a.unlockWithBiometric(g) && (l("✅ 解锁成功"), Ie.success(t("security.unlocked")));
                } catch (w) {
                    const E = w?.name || w?.message;
                    if (l(`❌ 验证异常: ${E}`), !g && (E === "NotAllowedError" || E === "AbortError")) {
                        q.warn("[PWA-AppLock] Auto-prompt blocked by OS (Expected behavior on iOS)");
                        return;
                    }
                    g && q.error(`Biometric Auth Error: ${w.message || w}`);
                }
            }, d = ()=>{
                document.visibilityState === "visible" && s.value && (l("监测到 App 回到前台"), setTimeout(()=>f(!1), 500));
            };
            yt(()=>{
                document.addEventListener("visibilitychange", d), s.value && setTimeout(()=>f(!1), 500);
            }), no(()=>{
                document.removeEventListener("visibilitychange", d);
            }), ke(()=>a.isLocked, (g)=>{
                g && (l("系统锁定状态激活"), setTimeout(()=>f(!1), 500));
            }), ke(r, async (g)=>{
                g.length === 6 && !a.isUnlocking && (await a.unlockWithPin(g) ? (r.value = "", Ie.success(t("security.unlocked"))) : (i.value = !0, setTimeout(()=>{
                    i.value = !1, r.value = "";
                }, 500)));
            });
            const h = ()=>{
                Ha.confirm(t("security.reset_confirm_message"), t("security.reset_confirm_title"), {
                    confirmButtonText: t("common.confirm"),
                    cancelButtonText: t("common.cancel"),
                    type: "warning",
                    customClass: "lock-reset-confirm"
                }).then(async ()=>{
                    await o.logout(), await Promise.all([
                        Se("sys:sec:enc_device_salt"),
                        Se("sys:sec:lock_mode"),
                        Se("sys:sec:bio_cred_id"),
                        Se("sys:sec:bio_enc_salt"),
                        Se("sys:sec:bio_wrap_key")
                    ]), localStorage.clear(), window.location.reload();
                });
            };
            return (g, w)=>{
                const E = Xe, p = vt;
                return x(), _e(Va, {
                    name: "el-fade-in"
                }, {
                    default: D(()=>[
                            s.value ? (x(), W("div", su, [
                                C("div", ru, [
                                    C("div", iu, [
                                        C("div", cu, [
                                            N(E, {
                                                size: 32
                                            }, {
                                                default: D(()=>[
                                                        N(b(Jt))
                                                    ]),
                                                _: 1
                                            })
                                        ]),
                                        C("h2", null, U(g.$t("security.app_locked")), 1),
                                        C("p", null, U(g.$t("security.enter_pin_to_unlock")), 1)
                                    ]),
                                    C("div", {
                                        class: Tt([
                                            "pin-display mb-30",
                                            {
                                                shake: i.value
                                            }
                                        ])
                                    }, [
                                        (x(), W(mt, null, cn(6, (v)=>C("div", {
                                                key: v,
                                                class: Tt([
                                                    "pin-dot",
                                                    {
                                                        "is-filled": r.value.length >= v
                                                    }
                                                ])
                                            }, null, 2)), 64))
                                    ], 2),
                                    C("div", lu, [
                                        (x(), W(mt, null, cn(9, (v)=>C("button", {
                                                key: v,
                                                onClick: (P)=>c(v.toString())
                                            }, U(v), 9, uu)), 64)),
                                        [
                                            "biometric",
                                            "biometric_compat"
                                        ].includes(b(a).lockMode) ? (x(), W("button", {
                                            key: 0,
                                            class: "btn-extra btn-biometric",
                                            onClick: w[0] || (w[0] = (v)=>f(!0))
                                        }, [
                                            N(E, null, {
                                                default: D(()=>[
                                                        N(ou)
                                                    ]),
                                                _: 1
                                            })
                                        ])) : (x(), W("button", {
                                            key: 1,
                                            class: "btn-extra",
                                            onClick: w[1] || (w[1] = (v)=>r.value = "")
                                        }, "C")),
                                        C("button", {
                                            onClick: w[2] || (w[2] = (v)=>c("0"))
                                        }, "0"),
                                        C("button", {
                                            class: "btn-extra",
                                            onClick: m
                                        }, [
                                            N(E, null, {
                                                default: D(()=>[
                                                        N(b(Cs))
                                                    ]),
                                                _: 1
                                            })
                                        ])
                                    ]),
                                    C("div", du, [
                                        N(p, {
                                            link: "",
                                            type: "info",
                                            onClick: h
                                        }, {
                                            default: D(()=>[
                                                    pe(U(g.$t("security.forgot_pin")), 1)
                                                ]),
                                            _: 1
                                        })
                                    ])
                                ])
                            ])) : re("", !0)
                        ]),
                    _: 1
                });
            };
        }
    };
    pu = Be(_u, [
        [
            "__scopeId",
            "data-v-b45d7f82"
        ]
    ]);
    fu = {
        class: "drawer-header-main"
    };
    mu = {
        class: "drawer-title-text"
    };
    gu = {
        class: "drawer-main-body"
    };
    hu = {
        key: 0,
        class: "drawer-footer-area"
    };
    yu = {
        __name: "appMobileDrawer",
        props: {
            modelValue: Boolean,
            title: String,
            center: {
                type: Boolean,
                default: !1
            },
            contentStyle: {
                type: Object,
                default: ()=>({})
            }
        },
        emits: [
            "update:modelValue"
        ],
        setup (e, { emit: t }) {
            const a = t;
            return (o, n)=>{
                const s = Xe;
                return x(), _e(Va, {
                    name: "drawer-slide"
                }, {
                    default: D(()=>[
                            e.modelValue ? (x(), W("div", {
                                key: 0,
                                class: "app-mobile-drawer-overlay",
                                onClick: n[1] || (n[1] = Ba((r)=>a("update:modelValue", !1), [
                                    "self"
                                ]))
                            }, [
                                C("div", {
                                    class: "app-mobile-drawer-content",
                                    style: wa(e.contentStyle)
                                }, [
                                    n[2] || (n[2] = C("div", {
                                        class: "drawer-handle-bar"
                                    }, null, -1)),
                                    C("div", {
                                        class: Tt([
                                            "drawer-header-area",
                                            {
                                                "is-centered": e.center
                                            }
                                        ])
                                    }, [
                                        C("div", fu, [
                                            We(o.$slots, "header", {}, ()=>[
                                                    C("span", mu, U(e.title), 1)
                                                ], !0)
                                        ]),
                                        C("div", {
                                            class: "close-action",
                                            onClick: n[0] || (n[0] = (r)=>a("update:modelValue", !1))
                                        }, [
                                            N(s, {
                                                class: "close-icon"
                                            }, {
                                                default: D(()=>[
                                                        N(b(Ls))
                                                    ]),
                                                _: 1
                                            })
                                        ])
                                    ], 2),
                                    C("div", gu, [
                                        We(o.$slots, "default", {}, void 0, !0)
                                    ]),
                                    o.$slots.footer ? (x(), W("div", hu, [
                                        We(o.$slots, "footer", {}, void 0, !0)
                                    ])) : re("", !0)
                                ], 4)
                            ])) : re("", !0)
                        ]),
                    _: 3
                });
            };
        }
    };
    vu = Be(yu, [
        [
            "__scopeId",
            "data-v-09ffffaa"
        ]
    ]);
    function bu() {
        const e = O(0), t = O(window.innerHeight), a = Y(()=>e.value > 0), o = ()=>{
            if (!window.visualViewport) return;
            const n = window.visualViewport.height;
            t.value = n;
            const s = window.innerHeight;
            n < s * .85 ? e.value = Math.max(0, s - n) : e.value = 0;
        };
        return yt(()=>{
            window.visualViewport && (window.visualViewport.addEventListener("resize", o), window.visualViewport.addEventListener("scroll", o), o());
        }), no(()=>{
            window.visualViewport && (window.visualViewport.removeEventListener("resize", o), window.visualViewport.removeEventListener("scroll", o));
        }), {
            keyboardHeight: e,
            viewportHeight: t,
            isKeyboardVisible: a,
            keyboardAvoidanceStyle: Y(()=>({
                    paddingBottom: e.value > 0 ? `${e.value + 12}px` : "0",
                    transition: "padding-bottom 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                }))
        };
    }
    let ns, wu, ba, ku, Eu;
    nn = {
        __name: "responsiveOverlay",
        props: {
            modelValue: Boolean,
            title: String,
            center: {
                type: Boolean,
                default: !1
            },
            width: {
                type: String,
                default: "400px"
            },
            destroyOnClose: {
                type: Boolean,
                default: !0
            },
            closeOnClickModal: {
                type: Boolean,
                default: !0
            }
        },
        emits: [
            "update:modelValue",
            "close"
        ],
        setup (e, { emit: t }) {
            const a = e, o = t, n = gs(), s = bt(), r = Y(()=>s.isMobile), i = Y({
                get: ()=>a.modelValue,
                set: (c)=>{
                    o("update:modelValue", c), c || o("close");
                }
            }), { keyboardAvoidanceStyle: l } = bu();
            return (c, m)=>r.value ? (x(), _e(vu, {
                    key: 1,
                    modelValue: i.value,
                    "onUpdate:modelValue": m[1] || (m[1] = (f)=>i.value = f),
                    title: e.title,
                    center: e.center,
                    "content-style": b(l),
                    class: "responsive-overlay-mobile"
                }, ln({
                    default: D(()=>[
                            We(c.$slots, "default")
                        ]),
                    _: 2
                }, [
                    c.$slots.header ? {
                        name: "header",
                        fn: D(()=>[
                                We(c.$slots, "header")
                            ]),
                        key: "0"
                    } : void 0,
                    c.$slots.footer ? {
                        name: "footer",
                        fn: D(()=>[
                                We(c.$slots, "footer")
                            ]),
                        key: "1"
                    } : void 0
                ]), 1032, [
                    "modelValue",
                    "title",
                    "center",
                    "content-style"
                ])) : (x(), _e(b(Os), hs({
                    key: 0
                }, b(n), {
                    modelValue: i.value,
                    "onUpdate:modelValue": m[0] || (m[0] = (f)=>i.value = f),
                    title: e.title,
                    width: e.width,
                    "destroy-on-close": e.destroyOnClose,
                    "close-on-click-modal": e.closeOnClickModal,
                    "align-center": !0,
                    center: e.center,
                    "append-to-body": "",
                    class: "responsive-overlay-desktop"
                }), ln({
                    default: D(()=>[
                            We(c.$slots, "default")
                        ]),
                    _: 2
                }, [
                    c.$slots.header ? {
                        name: "header",
                        fn: D(()=>[
                                We(c.$slots, "header")
                            ]),
                        key: "0"
                    } : void 0,
                    c.$slots.footer ? {
                        name: "footer",
                        fn: D(()=>[
                                We(c.$slots, "footer")
                            ]),
                        key: "1"
                    } : void 0
                ]), 1040, [
                    "modelValue",
                    "title",
                    "width",
                    "destroy-on-close",
                    "close-on-click-modal",
                    "center"
                ]));
        }
    };
    ns = "nodeauth_is_pro";
    wu = ()=>{
        try {
            return typeof localStorage < "u" && localStorage.getItem(ns) === "1";
        } catch  {
            return !1;
        }
    };
    ba = (e)=>{
        try {
            if (typeof localStorage > "u") return;
            localStorage.setItem(ns, e ? "1" : "0");
        } catch  {}
    };
    Mt = Qe("license", ()=>{
        const e = O(wu()), t = O(!1), a = O(null), o = O(null), n = O(!1), s = O(!1), r = O(null), i = O(!1);
        let l = null;
        const c = Y(()=>e.value && a.value === "ENV_CONFIGURED"), m = (T = "pairing_mobile", A = null)=>{
            r.value = T, l = typeof A == "function" ? A : null, n.value = !0;
        }, f = ()=>{
            n.value = !1, r.value = null, l = null;
        }, d = ()=>{
            s.value = !0;
        }, h = ()=>{
            s.value = !1;
        }, g = ()=>{
            if (e.value) {
                s.value = !0, !t.value && !i.value && E();
                return;
            }
            m(null);
        }, w = ()=>{
            const T = l;
            l = null, typeof T == "function" && T();
        }, E = async ()=>{
            try {
                i.value = !0;
                const T = await Oe("/api/license/status", {
                    silent: !0
                });
                return T && (e.value = !!T.isPro, a.value = T.licenseCodeMasked || null, o.value = T.domain || null, t.value = !0, ba(e.value), !e.value && s.value && (s.value = !1)), T;
            } catch (T) {
                return console.error("[LicenseStore] Failed to fetch status:", T), null;
            } finally{
                i.value = !1;
            }
        }, p = async ()=>t.value ? {
                isPro: e.value
            } : await E(), v = async (T)=>{
            try {
                i.value = !0;
                const A = await Oe("/api/license/activate", {
                    method: "POST",
                    body: JSON.stringify({
                        code: T
                    })
                });
                return A && A.success ? (e.value = !0, t.value = !0, ba(!0), await E(), {
                    success: !0
                }) : {
                    success: !1,
                    error: A?.error || "LICENSE_ACTIVATION_FAILED",
                    message: A?.message
                };
            } catch (A) {
                return {
                    success: !1,
                    error: "NETWORK_OR_SERVER_ERROR",
                    message: A?.message
                };
            } finally{
                i.value = !1;
            }
        }, P = ()=>{
            e.value = !1, a.value = null, o.value = null, t.value = !0, ba(!1);
        };
        return {
            isProActive: e,
            statusLoaded: t,
            isEnvConfigured: c,
            licenseCodeMasked: a,
            boundDomain: o,
            showActivationDialog: n,
            showStatusDialog: s,
            pendingFeature: r,
            loading: i,
            openActivationDialog: m,
            closeActivationDialog: f,
            openStatusDialog: d,
            closeStatusDialog: h,
            openLicenseEntry: g,
            consumeActivatedCallback: w,
            fetchStatus: E,
            ensureStatusLoaded: p,
            invalidateLocalStatus: P,
            activate: v,
            deactivate: async ()=>{
                try {
                    return i.value = !0, await Oe("/api/license/deactivate", {
                        method: "POST"
                    }), P(), !0;
                } catch (T) {
                    return console.error("[LicenseStore] deactivate error:", T), !1;
                } finally{
                    i.value = !1;
                }
            }
        };
    });
    ku = {
        name: "iconPuzzle"
    };
    Eu = {
        xmlns: "http://www.w3.org/2000/svg",
        width: "35",
        height: "32",
        strokeWidth: "1.2",
        viewBox: "0 0 35 32"
    };
    function Au(e, t, a, o, n, s) {
        return x(), W("svg", Eu, [
            ...t[0] || (t[0] = [
                C("path", {
                    fill: "currentColor",
                    stroke: "currentColor",
                    d: "M20.042 3.907C20.042 1.962 18.483 0 15 0c-3.067 0-5.129 1.57-5.129 3.907 0 1.364.552 1.986.917 2.398.193.217.271.315.271.413 0 .162 0 .26-.558.282H4.403C2.058 7 0 8.869 0 11v3.732c.038.944.571 1.531 1.392 1.531.467 0 .813-.267 1.149-.526C2.991 15.392 3.5 15 4.5 15 6.196 15 8 16.402 8 19c0 2.629-1.828 4.462-3.469 4.462-.99 0-1.508-.429-1.966-.807-.343-.284-.697-.578-1.174-.578-.82 0-1.354.587-1.392 1.551v4.102C0 29.965 2.099 32 4.403 32h6.129c.928-.038 1.527-.585 1.527-1.396 0-.487-.277-.8-.528-1.076-.328-.369-.666-.75-.666-1.734 0-1.766 1.604-2.907 4.085-2.907 2.482 0 4.086 1.141 4.086 2.907 0 .984-.339 1.365-.666 1.734-.245.276-.523.589-.523 1.076 0 .822.585 1.356 1.548 1.395l3.941.001c2.152 0 3.656-1.677 3.656-4.078v-4.65c.026-.122.334-.588.804-.588.096 0 .193.079.409.271.41.367 1.031.922 2.393.922C32.788 23.876 35 22.202 35 19c0-3.454-2.009-5-4-5-1.344 0-2.12.614-2.634 1.02-.228.18-.442.35-.564.35-.471 0-.779-.468-.802-.571l-.002-.024v-3.583C26.998 8.763 25.46 7 23.342 7h-3.921l-.04-.003c-.528-.02-.528-.117-.528-.279 0-.098.078-.195.271-.413.365-.411.918-1.034.918-2.398m-1.666 1.735c-.245.276-.523.59-.523 1.077 0 .55.251 1.212 1.471 1.277l.07.004h3.948C25.086 8 26 9.606 26 11.192v3.633c0 .036-.007.071 0 .105.092.611.842 1.439 1.802 1.439.47 0 .816-.274 1.185-.565C29.463 15.427 30.004 15 31 15c1.822 0 3 1.57 3 4 0 2.664-1.761 3.876-3.396 3.876-.979 0-1.359-.339-1.727-.667-.276-.246-.589-.525-1.075-.525-.96 0-1.711.829-1.802 1.44-.007.034 0 .069 0 .105v4.694C26 29.454 25.177 31 23.342 31h-3.921c-.568-.023-.568-.285-.568-.396 0-.097.078-.195.271-.413.365-.412.918-1.034.918-2.398 0-1.945-1.572-3.907-5.086-3.907-3.041 0-5.085 1.57-5.085 3.907 0 1.364.552 1.986.918 2.398.192.217.271.315.271.413 0 .112 0 .374-.548.396H4.403C2.686 31 1 29.38 1 27.73v-4.082c.022-.571.281-.571.392-.571.116 0 .32.169.537.348.498.413 1.253 1.037 2.603 1.037C6.689 24.462 9 22.267 9 19c0-3.248-2.318-5-4.5-5-1.34 0-2.079.568-2.568.945-.222.171-.414.318-.54.318-.11 0-.369 0-.392-.551V11c0-1.768 1.794-3 3.403-3h6.115l.047-.002c1.235-.046 1.494-.722 1.494-1.28 0-.487-.277-.8-.522-1.076-.328-.369-.666-.75-.666-1.735C10.871 2.168 12.53 1 15 1c2.455 0 4.042 1.141 4.042 2.907 0 .984-.339 1.366-.666 1.735"
                }, null, -1)
            ])
        ]);
    }
    let Tu, Pu;
    Su = Be(ku, [
        [
            "render",
            Au
        ]
    ]);
    Tu = "https://license.nextmatrix.app/?product=nodeauth";
    Pu = new Set([
        "INVALID_CODE",
        "MAX_BYOS_LIMIT_REACHED",
        "LICENSE_NOT_FOUND",
        "LICENSE_EXPIRED",
        "LICENSE_REVOKED",
        "INVALID_ISSUED_LICENSE",
        "LICENSE_SERVER_INVALID_RESPONSE",
        "NETWORK_OR_SERVER_ERROR",
        "LICENSE_ACTIVATION_FAILED"
    ]);
    function Xn(e) {
        if (!e || typeof e != "string") return "";
        const t = e.trim().toUpperCase();
        if (t.includes("-")) return t.replace(/[^A-Z0-9-]/g, "").replace(/-+/g, "-").slice(0, 32);
        const a = t.replace(/[^A-Z0-9]/g, "");
        if (!a) return "";
        if (a.startsWith("NA")) {
            const n = a.slice(2);
            if (n.length <= 12) {
                const r = [
                    "NA"
                ];
                for(let i = 0; i < n.length && i < 12; i += 4)r.push(n.slice(i, i + 4));
                return r.join("-").slice(0, 32);
            }
            const s = [
                "NA"
            ];
            return n.length > 0 && s.push(n.slice(0, 8)), n.length > 8 && s.push(n.slice(8, 12)), n.length > 12 && s.push(n.slice(12, 16)), s.join("-").slice(0, 32);
        }
        const o = [];
        for(let n = 0; n < a.length && n < 16; n += 4)o.push(a.slice(n, n + 4));
        return o.join("-");
    }
    function Iu(e) {
        if (!e || typeof e != "string") return !1;
        const t = e.trim().toLowerCase().replace(/^\[|\]$/g, "");
        return !!(t === "localhost" || t === "::1" || t === "0.0.0.0" || t.endsWith(".local") || /^127\.\d+\.\d+\.\d+$/.test(t) || /^10\.\d+\.\d+\.\d+$/.test(t) || /^192\.168\.\d+\.\d+$/.test(t) || /^172\.(?:1[6-9]|2\d|3[0-1])\.\d+\.\d+$/.test(t));
    }
    function Jn(e, t, a, o) {
        const n = typeof e == "string" ? e.trim().toUpperCase() : "";
        if (n && Pu.has(n)) {
            const s = `license.errors.${n}`;
            if (typeof o != "function" || o(s)) {
                const r = a(s);
                if (r && r !== s) return r;
            }
        }
        return t || a("license.activate_failed");
    }
    const Cu = {
        class: "pro-activation-form-body"
    }, Lu = {
        class: "pro-intro-header"
    }, Ou = {
        class: "pro-intro-text"
    }, Nu = {
        class: "pro-benefits-box",
        "data-testid": "pro-benefits-box"
    }, Ru = {
        class: "benefit-item",
        "data-testid": "benefit-pairing-mobile"
    }, Du = {
        class: "benefit-icon-box"
    }, xu = {
        class: "benefit-content"
    }, Mu = {
        class: "benefit-title"
    }, Fu = {
        class: "benefit-desc"
    }, Uu = {
        class: "benefit-item",
        "data-testid": "benefit-pairing-extension"
    }, $u = {
        class: "benefit-icon-box"
    }, Bu = {
        class: "benefit-content"
    }, Vu = {
        class: "benefit-title"
    }, Wu = {
        class: "benefit-desc"
    }, Hu = {
        class: "field-label-row"
    }, qu = {
        class: "field-label"
    }, Gu = [
        "href"
    ], Ku = {
        class: "form-tip code-reuse-tip",
        "data-testid": "pro-code-reuse-tip"
    }, zu = {
        key: 0,
        class: "local-host-warning",
        "data-testid": "local-host-warning"
    }, Yu = {
        key: 1,
        class: "form-tip",
        "data-testid": "domain-normal-tip"
    }, ju = {
        key: 0,
        class: "error-alert"
    }, Qu = {
        __name: "proActivationForm",
        props: {
            badgeTestId: {
                type: String,
                default: "pro-activation-badge"
            },
            codeInputTestId: {
                type: String,
                default: "pro-license-code-input"
            },
            domainInputTestId: {
                type: String,
                default: "pro-domain-input"
            }
        },
        emits: [
            "activated"
        ],
        setup (e, { expose: t, emit: a }) {
            const o = a, n = Mt(), { t: s, te: r } = $e(), i = O(""), l = O(typeof window < "u" ? window.location.hostname : "localhost"), c = O(!1), m = O(""), f = Y(()=>Iu(l.value)), d = Y(()=>!!i.value.trim() && !c.value), h = (E)=>{
                i.value = Xn(E), m.value && (m.value = "");
            }, g = ()=>{
                i.value = "", m.value = "", l.value = typeof window < "u" ? window.location.hostname : "localhost";
            };
            yt(()=>{
                g();
            });
            const w = async ()=>{
                const E = Xn(i.value);
                if (!E || c.value) return !1;
                i.value = E, c.value = !0, m.value = "";
                try {
                    const p = await n.activate(E);
                    return p && p.success ? (c.value = !1, Ie.success(s("license.activate_success")), o("activated"), !0) : (m.value = Jn(p?.error, p?.message, s, r), !1);
                } catch (p) {
                    return m.value = Jn("NETWORK_OR_SERVER_ERROR", p?.message, s, r), !1;
                } finally{
                    c.value = !1;
                }
            };
            return t({
                activating: c,
                canSubmit: d,
                submit: w,
                reset: g
            }), (E, p)=>{
                const v = Wa, P = Xe, y = so, T = Rs, A = Ms, S = qa;
                return x(), W("div", Cu, [
                    C("div", Lu, [
                        N(v, {
                            type: "warning",
                            effect: "dark",
                            round: "",
                            size: "small",
                            class: "pro-tag",
                            "data-testid": e.badgeTestId
                        }, {
                            default: D(()=>[
                                    ...p[1] || (p[1] = [
                                        pe("PRO", -1)
                                    ])
                                ]),
                            _: 1
                        }, 8, [
                            "data-testid"
                        ]),
                        C("span", Ou, U(b(s)("license.dialog_intro")), 1)
                    ]),
                    C("div", Nu, [
                        C("div", Ru, [
                            C("span", Du, [
                                N(P, {
                                    size: 15,
                                    class: "benefit-icon"
                                }, {
                                    default: D(()=>[
                                            N(b(Ns))
                                        ]),
                                    _: 1
                                })
                            ]),
                            C("div", xu, [
                                C("span", Mu, U(b(s)("license.benefit_mobile_title")), 1),
                                C("span", Fu, U(b(s)("license.benefit_mobile_desc")), 1)
                            ])
                        ]),
                        C("div", Uu, [
                            C("span", $u, [
                                N(P, {
                                    size: 15,
                                    class: "benefit-icon"
                                }, {
                                    default: D(()=>[
                                            N(Su)
                                        ]),
                                    _: 1
                                })
                            ]),
                            C("div", Bu, [
                                C("span", Vu, U(b(s)("license.benefit_ext_title")), 1),
                                C("span", Wu, U(b(s)("license.benefit_ext_desc")), 1)
                            ])
                        ])
                    ]),
                    N(A, {
                        "label-position": "top",
                        class: "activation-form",
                        onSubmit: Ba(w, [
                            "prevent"
                        ])
                    }, {
                        default: D(()=>[
                                N(T, {
                                    class: "code-form-item"
                                }, {
                                    default: D(()=>[
                                            C("div", Hu, [
                                                C("span", qu, U(b(s)("license.code_label")), 1),
                                                C("a", {
                                                    href: b(Tu),
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    class: "purchase-link",
                                                    "data-testid": "pro-purchase-link"
                                                }, [
                                                    pe(U(b(s)("license.get_pro_link")) + " ", 1),
                                                    N(P, {
                                                        class: "external-icon"
                                                    }, {
                                                        default: D(()=>[
                                                                N(b(Ds))
                                                            ]),
                                                        _: 1
                                                    })
                                                ], 8, Gu)
                                            ]),
                                            N(y, {
                                                "model-value": i.value,
                                                placeholder: b(s)("license.code_placeholder"),
                                                clearable: "",
                                                class: "license-code-input",
                                                "data-testid": e.codeInputTestId,
                                                disabled: c.value,
                                                "onUpdate:modelValue": h
                                            }, null, 8, [
                                                "model-value",
                                                "placeholder",
                                                "data-testid",
                                                "disabled"
                                            ]),
                                            C("div", Ku, [
                                                N(P, {
                                                    size: 13,
                                                    class: "tip-info-icon"
                                                }, {
                                                    default: D(()=>[
                                                            N(b(ro))
                                                        ]),
                                                    _: 1
                                                }),
                                                C("span", null, U(b(s)("license.shared_with_app_hint")), 1)
                                            ])
                                        ]),
                                    _: 1
                                }),
                                N(T, {
                                    label: b(s)("license.domain_label"),
                                    class: "domain-form-item"
                                }, {
                                    default: D(()=>[
                                            N(y, {
                                                modelValue: l.value,
                                                "onUpdate:modelValue": p[0] || (p[0] = (V)=>l.value = V),
                                                readonly: "",
                                                disabled: "",
                                                "data-testid": e.domainInputTestId,
                                                placeholder: "localhost"
                                            }, {
                                                prefix: D(()=>[
                                                        N(P, {
                                                            class: "locked-icon"
                                                        }, {
                                                            default: D(()=>[
                                                                    N(b(Jt))
                                                                ]),
                                                            _: 1
                                                        })
                                                    ]),
                                                _: 1
                                            }, 8, [
                                                "modelValue",
                                                "data-testid"
                                            ]),
                                            f.value ? (x(), W("div", zu, [
                                                N(P, {
                                                    class: "warning-icon"
                                                }, {
                                                    default: D(()=>[
                                                            N(b(xs))
                                                        ]),
                                                    _: 1
                                                }),
                                                C("span", null, U(b(s)("license.local_host_warning")), 1)
                                            ])) : (x(), W("div", Yu, U(b(s)("license.domain_tip")), 1))
                                        ]),
                                    _: 1
                                }, 8, [
                                    "label"
                                ])
                            ]),
                        _: 1
                    }),
                    m.value ? (x(), W("div", ju, [
                        N(S, {
                            title: m.value,
                            type: "error",
                            "show-icon": "",
                            closable: !1
                        }, null, 8, [
                            "title"
                        ])
                    ])) : re("", !0)
                ]);
            };
        }
    }, os = Be(Qu, [
        [
            "__scopeId",
            "data-v-69471d9e"
        ]
    ]), Xu = {
        class: "activation-content"
    }, Ju = {
        class: "dialog-footer"
    }, Zu = {
        __name: "proActivationDialog",
        setup (e) {
            const t = Mt(), { t: a } = $e(), o = O(null), n = Y(()=>!!o.value?.activating), s = Y(()=>!!o.value?.canSubmit);
            ke(()=>t.showActivationDialog, (l)=>{
                l && o.value?.reset();
            });
            const r = ()=>{
                n.value || t.closeActivationDialog();
            }, i = ()=>{
                t.showActivationDialog = !1, t.pendingFeature = null, t.consumeActivatedCallback();
            };
            return (l, c)=>{
                const m = vt;
                return x(), _e(nn, {
                    modelValue: b(t).showActivationDialog,
                    "onUpdate:modelValue": c[1] || (c[1] = (f)=>b(t).showActivationDialog = f),
                    title: b(a)("license.dialog_title"),
                    width: "480px",
                    class: "pro-activation-dialog",
                    "close-on-click-modal": !n.value,
                    "destroy-on-close": "",
                    onClose: r
                }, {
                    footer: D(()=>[
                            C("div", Ju, [
                                N(m, {
                                    onClick: r,
                                    disabled: n.value
                                }, {
                                    default: D(()=>[
                                            pe(U(b(a)("common.cancel")), 1)
                                        ]),
                                    _: 1
                                }, 8, [
                                    "disabled"
                                ]),
                                N(m, {
                                    type: "primary",
                                    loading: n.value,
                                    disabled: !s.value,
                                    onClick: c[0] || (c[0] = (f)=>o.value?.submit())
                                }, {
                                    default: D(()=>[
                                            pe(U(b(a)("license.activate_btn")), 1)
                                        ]),
                                    _: 1
                                }, 8, [
                                    "loading",
                                    "disabled"
                                ])
                            ])
                        ]),
                    default: D(()=>[
                            C("div", Xu, [
                                N(os, {
                                    ref_key: "formRef",
                                    ref: o,
                                    onActivated: i
                                }, null, 512)
                            ])
                        ]),
                    _: 1
                }, 8, [
                    "modelValue",
                    "title",
                    "close-on-click-modal"
                ]);
            };
        }
    }, ed = Be(Zu, [
        [
            "__scopeId",
            "data-v-4ebd4ecd"
        ]
    ]), td = {
        class: "pro-status-body"
    }, ad = {
        class: "status-hero"
    }, nd = {
        class: "status-badges"
    }, od = {
        class: "status-subtitle"
    }, sd = {
        class: "status-info-card"
    }, rd = {
        class: "info-row"
    }, id = {
        class: "info-label"
    }, cd = {
        class: "info-value font-mono",
        "data-testid": "pro-status-code"
    }, ld = {
        class: "info-row"
    }, ud = {
        class: "info-label"
    }, dd = {
        class: "info-value font-mono",
        "data-testid": "pro-status-domain"
    }, _d = {
        key: 0,
        class: "env-readonly-tip",
        "data-testid": "pro-env-readonly-tip"
    }, pd = {
        class: "dialog-footer"
    }, fd = {
        __name: "proStatusDialog",
        props: {
            modelValue: {
                type: Boolean,
                default: !1
            }
        },
        emits: [
            "update:modelValue"
        ],
        setup (e, { emit: t }) {
            const a = e, o = t, n = Mt(), { t: s } = $e(), r = O(!1), i = Y({
                get: ()=>a.modelValue,
                set: (m)=>o("update:modelValue", m)
            }), l = Y(()=>n.boundDomain || (typeof window < "u" ? window.location.hostname : "localhost")), c = async ()=>{
                if (!r.value) {
                    try {
                        await Ha.confirm(s("license.deactivate_confirm_desc"), s("license.deactivate_confirm_title"), {
                            confirmButtonText: s("license.deactivate_btn"),
                            cancelButtonText: s("common.cancel"),
                            type: "warning"
                        });
                    } catch  {
                        return;
                    }
                    r.value = !0;
                    try {
                        await n.deactivate() ? (Ie.success(s("license.deactivate_success")), i.value = !1) : Ie.error(s("license.deactivate_failed"));
                    } finally{
                        r.value = !1;
                    }
                }
            };
            return (m, f)=>{
                const d = Wa, h = Xe, g = vt;
                return x(), _e(nn, {
                    modelValue: i.value,
                    "onUpdate:modelValue": f[1] || (f[1] = (w)=>i.value = w),
                    title: b(s)("license.status_dialog_title"),
                    width: "460px",
                    class: "pro-status-dialog",
                    "destroy-on-close": ""
                }, {
                    footer: D(()=>[
                            C("div", pd, [
                                b(n).isEnvConfigured ? re("", !0) : (x(), _e(g, {
                                    key: 0,
                                    type: "danger",
                                    plain: "",
                                    "data-testid": "pro-deactivate-btn",
                                    loading: r.value,
                                    onClick: c
                                }, {
                                    default: D(()=>[
                                            pe(U(b(s)("license.deactivate_btn")), 1)
                                        ]),
                                    _: 1
                                }, 8, [
                                    "loading"
                                ])),
                                N(g, {
                                    type: "primary",
                                    onClick: f[0] || (f[0] = (w)=>i.value = !1)
                                }, {
                                    default: D(()=>[
                                            pe(U(b(s)("common.confirm")), 1)
                                        ]),
                                    _: 1
                                })
                            ])
                        ]),
                    default: D(()=>[
                            C("div", td, [
                                C("div", ad, [
                                    C("div", nd, [
                                        N(d, {
                                            type: "warning",
                                            effect: "dark",
                                            round: "",
                                            class: "pro-tag"
                                        }, {
                                            default: D(()=>[
                                                    ...f[2] || (f[2] = [
                                                        pe("PRO", -1)
                                                    ])
                                                ]),
                                            _: 1
                                        }),
                                        N(d, {
                                            type: "success",
                                            effect: "light",
                                            round: "",
                                            "data-testid": "pro-status-active-tag"
                                        }, {
                                            default: D(()=>[
                                                    pe(U(b(s)("license.status_active")), 1)
                                                ]),
                                            _: 1
                                        })
                                    ]),
                                    C("p", od, U(b(s)("license.status_active_desc")), 1)
                                ]),
                                C("div", sd, [
                                    C("div", rd, [
                                        C("span", id, U(b(n).isEnvConfigured ? b(s)("license.status_source_label") : b(s)("license.status_code_label")), 1),
                                        C("span", cd, U(b(n).isEnvConfigured ? b(s)("license.env_configured_label") : b(n).licenseCodeMasked || "****"), 1)
                                    ]),
                                    C("div", ld, [
                                        C("span", ud, U(b(s)("license.domain_label")), 1),
                                        C("span", dd, U(l.value), 1)
                                    ])
                                ]),
                                b(n).isEnvConfigured ? (x(), W("div", _d, [
                                    N(h, {
                                        class: "tip-icon"
                                    }, {
                                        default: D(()=>[
                                                N(b(ro))
                                            ]),
                                        _: 1
                                    }),
                                    C("span", null, U(b(s)("license.env_readonly_tip")), 1)
                                ])) : re("", !0)
                            ])
                        ]),
                    _: 1
                }, 8, [
                    "modelValue",
                    "title"
                ]);
            };
        }
    }, md = Be(fd, [
        [
            "__scopeId",
            "data-v-23d607eb"
        ]
    ]), gd = "__NODEAUTH_EXT_PUBKEY__", hd = "NODEAUTH_EXT_PAYLOAD", on = O(!1), aa = O(""), yd = O(!1);
    function vd() {
        try {
            return !!(typeof window < "u" && window.location && new URL(window.location.href).searchParams.get("source") === "extension" || typeof sessionStorage < "u" && sessionStorage.getItem("oauth_source") === "extension");
        } catch  {
            return !1;
        }
    }
    function sn() {
        try {
            if (typeof window < "u" && window.location) {
                const e = new URL(window.location.href);
                e.searchParams.delete("source"), e.searchParams.delete("ext_device_id"), window.history.replaceState({}, document.title, e.toString());
            }
            typeof sessionStorage < "u" && (sessionStorage.removeItem("oauth_source"), sessionStorage.removeItem("oauth_ext_device_id"));
        } catch  {}
    }
    function bd(e = "") {
        if (!e && typeof window < "u" && window.location) try {
            e = new URL(window.location.href).searchParams.get("ext_device_id") || (typeof sessionStorage < "u" ? sessionStorage.getItem("oauth_ext_device_id") : "") || "";
        } catch  {}
        aa.value = e, on.value = !0;
    }
    function wd() {
        on.value = !1, aa.value = "", sn();
    }
    function kd() {
        try {
            if (typeof window > "u") return null;
            const e = window[gd];
            return !e || typeof e != "string" ? null : (JSON.parse(e), e);
        } catch  {
            return null;
        }
    }
    async function Ed(e, t) {
        const a = await crypto.subtle.importKey("jwk", JSON.parse(e), {
            name: "ECDH",
            namedCurve: "P-256"
        }, !1, []), o = await crypto.subtle.generateKey({
            name: "ECDH",
            namedCurve: "P-256"
        }, !0, [
            "deriveKey"
        ]), n = await crypto.subtle.deriveKey({
            name: "ECDH",
            public: a
        }, o.privateKey, {
            name: "AES-GCM",
            length: 256
        }, !1, [
            "encrypt"
        ]), s = crypto.getRandomValues(new Uint8Array(12)), r = new TextEncoder().encode(JSON.stringify(t)), i = await crypto.subtle.encrypt({
            name: "AES-GCM",
            iv: s
        }, n, r), l = await crypto.subtle.exportKey("jwk", o.publicKey);
        return {
            pubKeyJwk: JSON.stringify(l),
            ciphertext: btoa(String.fromCharCode(...new Uint8Array(i))),
            iv: btoa(String.fromCharCode(...s))
        };
    }
    async function Ad(e, t) {
        if (q.info("[ExtBridge] 开始执行扩展程序安全握手流程..."), !e || typeof e != "string") return q.warn("[ExtBridge] 缺少本地设备密钥 (deviceSalt)，握手中止。"), {
            success: !1,
            reason: "NO_DEVICE_KEY"
        };
        try {
            let a = null;
            for(let i = 0; i < 20 && (a = kd(), !a); i++)await new Promise((l)=>setTimeout(l, 50));
            if (!a) return q.warn("[ExtBridge] 等待超时，未找到插件注入的 ECDH 公钥，握手中止。"), {
                success: !1,
                reason: "NO_EXT_PUBKEY"
            };
            let o = t || aa.value;
            if (!o && typeof window < "u" && window.location) try {
                o = new URL(window.location.href).searchParams.get("ext_device_id") || (typeof sessionStorage < "u" ? sessionStorage.getItem("oauth_ext_device_id") : "");
            } catch  {}
            let n;
            try {
                n = await Da.requestExtensionSession(o || crypto.randomUUID());
            } catch (i) {
                const l = String(i?.message || "");
                return i?.status === 403 || l.includes("feature_pro_required") || l.includes("PRO_REQUIRED") ? (q.warn("[ExtBridge] 服务端 Pro 门禁拦截：需要激活 Pro 授权"), {
                    success: !1,
                    reason: "PRO_REQUIRED"
                }) : (q.error(`[ExtBridge] 申请扩展会话失败：${l}`), {
                    success: !1,
                    reason: "SESSION_FAILED"
                });
            }
            if (!n?.success || !n?.token) return n?.error === "PRO_REQUIRED" || n?.message === "feature_pro_required" ? {
                success: !1,
                reason: "PRO_REQUIRED"
            } : (q.warn("[ExtBridge] 插件会话申请失败：", n), {
                success: !1,
                reason: "SESSION_FAILED"
            });
            const s = n.token, r = await Ed(a, {
                token: s,
                deviceSalt: e
            });
            return window.postMessage({
                type: hd,
                ...r
            }, window.location.origin), sn(), q.info("[ExtBridge] 握手成功，加密载荷已广播。"), {
                success: !0
            };
        } catch (a) {
            return q.error(`[ExtBridge] 握手过程发生异常：${a?.message || a}`), {
                success: !1,
                reason: "HANDSHAKE_ERROR"
            };
        }
    }
    const Sd = {
        showPairingModal: on,
        pendingExtensionDeviceId: aa,
        isExecuting: yd,
        openPairingDialog: bd,
        cancelPairing: wd,
        cleanUrlParams: sn,
        executeHandshakeFlow: Ad,
        isExtensionContext: vd
    };
    function ss() {
        return Sd;
    }
    let Td, Pd, Id, Cd, Ld, Od, Nd, Rd, Dd, xd, Md, Fd, Ud, $d, Bd, Vd, Wd, Hd, qd, Gd, Kd, zd, Yd, jd, Qd, Xd, Jd, Zd, e_;
    Td = {
        class: "extension-pairing-container"
    };
    Pd = {
        key: 0,
        class: "pairing-loading-view",
        "data-testid": "ext-checking-status"
    };
    Id = {
        key: 1,
        class: "pairing-pro-gate-view"
    };
    Cd = {
        key: 2,
        class: "pairing-consent-view"
    };
    Ld = {
        class: "consent-header mb-16"
    };
    Od = {
        class: "consent-icon-wrapper"
    };
    Nd = {
        class: "consent-title-group"
    };
    Rd = {
        class: "consent-title",
        "data-testid": "ext-consent-title"
    };
    Dd = {
        class: "consent-subtitle text-secondary"
    };
    xd = {
        class: "device-info-card"
    };
    Md = {
        class: "info-row"
    };
    Fd = {
        class: "info-label"
    };
    Ud = {
        class: "info-value font-mono",
        "data-testid": "ext-device-fingerprint"
    };
    $d = {
        class: "info-row"
    };
    Bd = {
        class: "info-label"
    };
    Vd = {
        class: "info-value badge-secure"
    };
    Wd = {
        class: "security-notice mt-16 mb-16"
    };
    Hd = {
        class: "notice-text"
    };
    qd = {
        key: 0,
        class: "error-alert mb-16"
    };
    Gd = {
        key: 3,
        class: "pairing-success-view text-center",
        "data-testid": "ext-success-view"
    };
    Kd = {
        class: "success-icon-wrapper mb-16"
    };
    zd = {
        class: "success-title mb-8"
    };
    Yd = {
        class: "success-desc text-secondary mb-24"
    };
    jd = {
        key: 0,
        class: "dialog-footer"
    };
    Qd = {
        __name: "extensionPairingDialog",
        setup (e) {
            const t = Mt(), a = wt(), o = ss(), { t: n } = $e(), { showPairingModal: s, pendingExtensionDeviceId: r, isExecuting: i } = o, l = O(null), c = O("consent"), m = O(!1), f = O(""), d = Y(()=>!!l.value?.activating), h = Y(()=>!!l.value?.canSubmit), g = Y(()=>d.value || i.value), w = Y(()=>{
                const A = r.value || "";
                return A ? A.length <= 16 ? A : `${A.slice(0, 8)}...${A.slice(-8)}` : n("auth.ext_unknown_device");
            }), E = Y(()=>m.value ? n("auth.ext_pairing_modal_title") : !t.isProActive || c.value === "pro_required" ? n("license.dialog_title") : c.value === "success" ? n("auth.ext_auth_success_title") : n("auth.ext_pairing_modal_title"));
            ke(()=>s.value, async (A)=>{
                if (A) {
                    if (f.value = "", l.value?.reset(), !t.statusLoaded) {
                        m.value = !0;
                        try {
                            await t.fetchStatus();
                        } finally{
                            m.value = !1;
                        }
                    }
                    c.value = t.isProActive ? "consent" : "pro_required";
                }
            }, {
                immediate: !0
            }), ke(()=>t.isProActive, (A)=>{
                A && c.value === "pro_required" && (c.value = "consent");
            });
            const p = ()=>{
                c.value = "consent";
            }, v = ()=>{
                if (g.value) {
                    s.value = !0;
                    return;
                }
                (s.value || r.value) && o.cancelPairing();
            }, P = ()=>{
                o.cancelPairing();
            }, y = (A)=>n(A === "NO_DEVICE_KEY" ? "auth.ext_error_no_device_key" : A === "NO_EXT_PUBKEY" ? "auth.ext_error_no_pubkey" : "auth.ext_handshake_failed"), T = async ()=>{
                f.value = "", i.value = !0;
                try {
                    const A = await a.getDeviceKey(), S = await o.executeHandshakeFlow(A, r.value);
                    S?.success ? c.value = "success" : S?.reason === "PRO_REQUIRED" ? (t.invalidateLocalStatus(), c.value = "pro_required") : f.value = y(S?.reason);
                } catch (A) {
                    f.value = A?.message || n("auth.ext_handshake_failed");
                } finally{
                    i.value = !1;
                }
            };
            return (A, S)=>{
                const V = Fs, H = Xe, ee = qa, X = vt;
                return x(), _e(nn, {
                    modelValue: b(s),
                    "onUpdate:modelValue": S[1] || (S[1] = (J)=>Zn(s) ? s.value = J : null),
                    title: E.value,
                    width: "480px",
                    "close-on-click-modal": !g.value,
                    "destroy-on-close": "",
                    class: "extension-pairing-dialog",
                    onClose: v
                }, {
                    footer: D(()=>[
                            m.value ? re("", !0) : (x(), W("div", jd, [
                                !b(t).isProActive || c.value === "pro_required" ? (x(), W(mt, {
                                    key: 0
                                }, [
                                    N(X, {
                                        onClick: v,
                                        disabled: d.value
                                    }, {
                                        default: D(()=>[
                                                pe(U(b(n)("common.cancel")), 1)
                                            ]),
                                        _: 1
                                    }, 8, [
                                        "disabled"
                                    ]),
                                    N(X, {
                                        type: "primary",
                                        "data-testid": "ext-activate-btn",
                                        loading: d.value,
                                        disabled: !h.value,
                                        onClick: S[0] || (S[0] = (J)=>l.value?.submit())
                                    }, {
                                        default: D(()=>[
                                                pe(U(b(n)("auth.ext_activate_and_continue")), 1)
                                            ]),
                                        _: 1
                                    }, 8, [
                                        "loading",
                                        "disabled"
                                    ])
                                ], 64)) : c.value === "consent" ? (x(), W(mt, {
                                    key: 1
                                }, [
                                    N(X, {
                                        "data-testid": "ext-reject-btn",
                                        disabled: b(i),
                                        onClick: v
                                    }, {
                                        default: D(()=>[
                                                pe(U(b(n)("auth.ext_reject_pairing")), 1)
                                            ]),
                                        _: 1
                                    }, 8, [
                                        "disabled"
                                    ]),
                                    N(X, {
                                        type: "primary",
                                        "data-testid": "ext-confirm-pair-btn",
                                        loading: b(i),
                                        onClick: T
                                    }, {
                                        default: D(()=>[
                                                pe(U(b(n)("auth.ext_confirm_pairing")), 1)
                                            ]),
                                        _: 1
                                    }, 8, [
                                        "loading"
                                    ])
                                ], 64)) : c.value === "success" ? (x(), _e(X, {
                                    key: 2,
                                    type: "primary",
                                    "data-testid": "ext-finish-btn",
                                    onClick: P
                                }, {
                                    default: D(()=>[
                                            pe(U(b(n)("common.finish")), 1)
                                        ]),
                                    _: 1
                                })) : re("", !0)
                            ]))
                        ]),
                    default: D(()=>[
                            C("div", Td, [
                                m.value ? (x(), W("div", Pd, [
                                    N(V, {
                                        rows: 3,
                                        animated: ""
                                    })
                                ])) : !b(t).isProActive || c.value === "pro_required" ? (x(), W("div", Id, [
                                    N(b(os), {
                                        ref_key: "activationFormRef",
                                        ref: l,
                                        "badge-test-id": "ext-pro-badge",
                                        "code-input-test-id": "ext-license-code-input",
                                        "domain-input-test-id": "ext-domain-input",
                                        onActivated: p
                                    }, null, 512)
                                ])) : c.value === "consent" ? (x(), W("div", Cd, [
                                    C("div", Ld, [
                                        C("div", Od, [
                                            N(H, {
                                                size: 28,
                                                class: "consent-icon"
                                            }, {
                                                default: D(()=>[
                                                        N(b(Us))
                                                    ]),
                                                _: 1
                                            })
                                        ]),
                                        C("div", Nd, [
                                            C("h3", Rd, U(b(n)("auth.ext_pairing_title")), 1),
                                            C("p", Dd, U(b(n)("auth.ext_pairing_subtitle")), 1)
                                        ])
                                    ]),
                                    C("div", xd, [
                                        C("div", Md, [
                                            C("span", Fd, U(b(n)("auth.ext_device_id_label")), 1),
                                            C("span", Ud, U(w.value), 1)
                                        ]),
                                        C("div", $d, [
                                            C("span", Bd, U(b(n)("auth.ext_security_protocol")), 1),
                                            C("span", Vd, U(b(n)("auth.ext_e2ee_protocol")), 1)
                                        ])
                                    ]),
                                    C("div", Wd, [
                                        N(H, {
                                            class: "notice-icon"
                                        }, {
                                            default: D(()=>[
                                                    N(b(Jt))
                                                ]),
                                            _: 1
                                        }),
                                        C("span", Hd, U(b(n)("auth.ext_pairing_security_note")), 1)
                                    ]),
                                    f.value ? (x(), W("div", qd, [
                                        N(ee, {
                                            title: f.value,
                                            type: "error",
                                            "show-icon": "",
                                            closable: !1
                                        }, null, 8, [
                                            "title"
                                        ])
                                    ])) : re("", !0)
                                ])) : c.value === "success" ? (x(), W("div", Gd, [
                                    C("div", Kd, [
                                        N(H, {
                                            size: 56,
                                            color: "var(--el-color-success, #67c23a)",
                                            class: "success-check-icon"
                                        }, {
                                            default: D(()=>[
                                                    N(b($s))
                                                ]),
                                            _: 1
                                        })
                                    ]),
                                    C("h3", zd, U(b(n)("auth.ext_auth_success_title")), 1),
                                    C("p", Yd, U(b(n)("auth.ext_auth_success_desc")), 1)
                                ])) : re("", !0)
                            ])
                        ]),
                    _: 1
                }, 8, [
                    "modelValue",
                    "title",
                    "close-on-click-modal"
                ]);
            };
        }
    };
    Xd = Be(Qd, [
        [
            "__scopeId",
            "data-v-400b8480"
        ]
    ]);
    Jd = {
        key: 1,
        class: "app-blur-overlay"
    };
    Zd = {
        class: "blur-content"
    };
    e_ = {
        __name: "app",
        setup (e) {
            const { locale: t } = $e(), a = Y(()=>t.value === "zh-CN" ? Vs : Ws), o = $a();
            to();
            const n = bt(), s = ht(), r = wt(), i = Mt(), l = Y(()=>o.meta.layout === "blank" || !o.meta.requiresAuth ? eu : Xl);
            ke(()=>n.showMobileMenu, (w)=>{
                w ? document.body.style.overflow = "hidden" : document.body.style.overflow = "";
            });
            const c = ()=>{
                n.isMobile = window.innerWidth < 768;
            }, m = O(!1), f = Y(()=>s.isPhysicalOffline && !m.value);
            ke(()=>s.isPhysicalOffline, (w)=>{
                w && (m.value = !1);
            });
            const d = O(!1), h = ()=>{
                d.value = document.hidden;
            }, g = ()=>{
                const w = ()=>{
                    s.isOffline || (q.info("Initiating background prefetching of advanced capabilities..."), Promise.allSettled([
                        ie(()=>import("./dataExport-Dcr713Vo.js"), __vite__mapDeps([5,6,4,7,8,9,1,2,0,3,10,11,12,13,14,15,16,17])),
                        ie(()=>import("./dataImport-BFVfVb6I.js"), __vite__mapDeps([18,6,4,7,9,1,2,0,3,10,11,12,13,14,15,8,19])),
                        ie(()=>import("./dataBackup-BR4JuKEs.js"), __vite__mapDeps([20,6,4,7,9,1,2,0,3,10,11,12,13,14,15])),
                        ie(()=>import("./utilityTools-C773pUxT.js").then(async (m)=>{
                                await m.__tla;
                                return m;
                            }), __vite__mapDeps([21,1,2,6,4,7,22,14,15])),
                        ie(()=>import("./dataMigrationService-CmRwlXan.js").then(async (m)=>{
                                await m.__tla;
                                return m;
                            }), __vite__mapDeps([9,1,2,0,3,4,10,11,6,7,12,13,14,15])),
                        ie(()=>import("./passkeySettings-CIZOM_AR.js"), __vite__mapDeps([23,6,4,7,24,1,2,14,15])),
                        ie(()=>import("./emergency-XZzDZ12O.js"), __vite__mapDeps([25,6,4,7,1,2,14,15]))
                    ]));
                };
                window.requestIdleCallback ? window.setTimeout(()=>window.requestIdleCallback(w), 5e3) : window.setTimeout(w, 8e3);
            };
            return yt(()=>{
                c(), s.initNetworkStatus(), r.init(), window.addEventListener("resize", c), document.addEventListener("visibilitychange", h), g();
                const w = it(), { openPairingDialog: E, isExtensionContext: p, showPairingModal: v } = ss(), P = ()=>{
                    const y = o?.path || "";
                    if (!(y === "/login" || y === "/emergency" || y === "/health" || y.startsWith("/oauth/") || y.startsWith("/callback/")) && !(!w.userInfo?.id || r.isLocked || v.value) && p()) try {
                        const A = new URL(window.location.href).searchParams.get("ext_device_id") || sessionStorage.getItem("oauth_ext_device_id");
                        A && (q.info("[App] 捕获到扩展配对请求，且用户已登录解锁，呼起显式授权确认弹窗..."), E(A));
                    } catch  {}
                };
                ke([
                    ()=>w.userInfo?.id,
                    ()=>r.isLocked,
                    ()=>o.fullPath
                ], ()=>{
                    P();
                }, {
                    immediate: !0
                });
            }), ys(()=>{
                window.removeEventListener("resize", c), document.removeEventListener("visibilitychange", h);
            }), (w, E)=>{
                const p = qa, v = Xe, P = Bs;
                return x(), _e(P, {
                    locale: a.value,
                    "z-index": 5e3
                }, {
                    default: D(()=>[
                            C("div", {
                                class: Tt([
                                    "app-container",
                                    {
                                        "is-blank-layout": b(o).meta.layout === "blank" || !b(o).meta.requiresAuth
                                    }
                                ])
                            }, [
                                N(pu),
                                f.value ? (x(), _e(p, {
                                    key: 0,
                                    title: w.$t("common.offline_mode"),
                                    type: "warning",
                                    "show-icon": "",
                                    center: "",
                                    closable: "",
                                    class: "global-offline-banner",
                                    onClose: E[0] || (E[0] = (y)=>m.value = !0)
                                }, null, 8, [
                                    "title"
                                ])) : re("", !0),
                                b(n).appGhostMode && d.value && !b(r).isLocked ? (x(), W("div", Jd, [
                                    C("div", Zd, [
                                        N(v, {
                                            size: 48
                                        }, {
                                            default: D(()=>[
                                                    N(b(Jt))
                                                ]),
                                            _: 1
                                        }),
                                        C("p", null, U(w.$t("security.ghost_mode_active")), 1)
                                    ])
                                ])) : re("", !0),
                                (x(), _e(vs(l.value))),
                                N(Xd),
                                N(b(ed)),
                                N(b(md), {
                                    modelValue: b(i).showStatusDialog,
                                    "onUpdate:modelValue": E[1] || (E[1] = (y)=>b(i).showStatusDialog = y)
                                }, null, 8, [
                                    "modelValue"
                                ])
                            ], 2)
                        ]),
                    _: 1
                }, 8, [
                    "locale"
                ]);
            };
        }
    };
    t_ = xt({
        name: "AsyncLoading",
        setup () {
            const e = (a)=>{
                try {
                    return te.global.t(a);
                } catch  {
                    return a;
                }
            };
            return yt(()=>{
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
            }), ()=>Ne("div", {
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
                    Ne("div", {
                        style: {
                            fontSize: "16px",
                            color: "var(--el-text-color-regular)",
                            fontWeight: "500",
                            letterSpacing: "1px"
                        }
                    }, e("common.resource_loading")),
                    Ne("div", {
                        class: "async-progress-bar"
                    }, [
                        Ne("div", {
                            class: "async-progress-inner"
                        })
                    ])
                ]);
        }
    });
    dt = function(e) {
        return bs({
            loader: async ()=>{
                q.info("[AsyncComponent] Starting to load component...");
                try {
                    const t = await e();
                    return q.info("[AsyncComponent] Component loaded successfully"), t;
                } catch (t) {
                    throw q.error("[AsyncComponent] Component load failed:", t), t;
                }
            },
            loadingComponent: t_,
            errorComponent: xt({
                name: "AsyncError",
                props: [
                    "error"
                ],
                setup (t) {
                    q.error("[AsyncComponent] Rendering error component:", t.error);
                    const a = (o)=>{
                        try {
                            return te.global.t(o);
                        } catch  {
                            return o;
                        }
                    };
                    return ()=>Ne("div", {
                            style: {
                                padding: "40px",
                                textAlign: "center"
                            }
                        }, [
                            Ne(Hs, {
                                description: a("common.loading_failed")
                            }, {
                                default: ()=>Ne(vt, {
                                        type: "primary",
                                        onClick: ()=>window.location.reload()
                                    }, a("common.refresh"))
                            })
                        ]);
                }
            }),
            delay: 200,
            timeout: 15e3,
            onError (t, a, o, n) {
                n <= 2 ? (q.warn(`[AsyncComponent] Loading failed, retrying (${n}/2)...`, t), setTimeout(()=>a(), 500)) : o();
            }
        });
    };
    const a_ = [
        {
            path: "/",
            name: "Home",
            component: dt(()=>ie(()=>import("./home-Da_7mU3u.js").then(async (m)=>{
                        await m.__tla;
                        return m;
                    }).then((e)=>e.h), __vite__mapDeps([26,6,4,7,22,1,2,27]))),
            meta: {
                requiresAuth: !0
            }
        },
        {
            path: "/login",
            name: "Login",
            component: dt(()=>ie(()=>import("./login-ByvyzhU6.js").then(async (m)=>{
                        await m.__tla;
                        return m;
                    }), __vite__mapDeps([28,6,4,7,1,2,11,24,14,15]))),
            meta: {
                guestOnly: !0
            }
        },
        {
            path: "/oauth/callback",
            name: "OAuthCallback",
            component: dt(()=>ie(()=>import("./oauthCallback-Dt6AkUAY.js"), __vite__mapDeps([29,6,4,7,1,2,14,15]))),
            meta: {
                requiresAuth: !1
            }
        },
        {
            path: "/callback/:provider",
            name: "ProviderCallback",
            component: dt(()=>ie(()=>import("./oauthCallback-Dt6AkUAY.js"), __vite__mapDeps([29,6,4,7,1,2,14,15]))),
            meta: {
                requiresAuth: !1
            }
        },
        {
            path: "/health",
            name: "HealthCheck",
            component: dt(()=>ie(()=>import("./healthCheck-KLg9aew4.js"), __vite__mapDeps([30,6,4,7,1,2,14,15,31]))),
            meta: {
                guestOnly: !1,
                requiresAuth: !1
            }
        },
        {
            path: "/emergency",
            name: "Emergency",
            component: dt(()=>ie(()=>import("./emergency-XZzDZ12O.js"), __vite__mapDeps([25,6,4,7,1,2,14,15]))),
            meta: {
                requiresAuth: !0,
                skipPinLock: !0
            }
        }
    ], ot = ws({
        history: ks(),
        routes: a_
    });
    ot.beforeEach(async (e)=>{
        const t = it(), a = !!(t.userInfo && t.userInfo.id);
        if (e.meta.requiresAuth && !a) return {
            path: "/login",
            query: e.query
        };
        if (e.meta.guestOnly && a) return t.isLoggingOut ? !0 : {
            path: "/",
            query: e.query
        };
        if (a) {
            if (t.needsEmergency && e.path !== "/emergency") return "/emergency";
            if (!t.needsEmergency && e.path === "/emergency") return "/";
        }
        return !t.isInitialized && (e.meta.requiresAuth || e.meta.guestOnly) ? (t.startVerifying(), t.fetchUserInfo().then((o)=>{
            t.markInitialized(), t.stopVerifying(), !o && e.meta.requiresAuth && ot.replace({
                path: "/login",
                query: e.query
            }), o && e.meta.guestOnly && ot.replace({
                path: "/",
                query: e.query
            });
        }).catch(()=>{
            t.markInitialized(), t.stopVerifying();
        })) : t.isInitialized || t.markInitialized(), !0;
    });
    ot.onError((e, t)=>{
        q.error("Router navigation error:", e), (e.message.match(/Failed to fetch dynamically imported module/i) || e.message.match(/Importing a module script failed/i) || e.message.match(/Loading chunk/i)) && (navigator.onLine ? window.location.reload() : Ha.alert(te.global.t("pwa.offline_feature_error_desc") || "The advanced feature requires a network connection to download its necessary components for the first time. Please connect to the internet and try again.", te.global.t("pwa.offline_feature_error_title") || "Network Required", {
            confirmButtonText: te.global.t("common.confirm") || "OK",
            type: "warning",
            center: !0
        }));
    });
    const n_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ot
    }, Symbol.toStringTag, {
        value: "Module"
    })), nt = Es(e_), o_ = As();
    nt.use(o_);
    nt.use(te);
    const s_ = es();
    s_.initTheme();
    const r_ = Ys({
        immediate: !0,
        onNeedRefresh () {
            ie(async ()=>{
                const { ElNotification: e } = await import("./element-plus-BXkXtotA.js").then((t)=>t.aw);
                return {
                    ElNotification: e
                };
            }, __vite__mapDeps([6,4,7])).then(({ ElNotification: e })=>{
                e({
                    title: te.global.t("pwa.update_available") || "Update Available",
                    message: `
          <div style="line-height: 1.5; font-size: 14px; margin-bottom: 5px;">
            🎉 ${te.global.t("pwa.update_ready") || "A new version is ready!"}
          </div>
          <div>
            <button 
              style="background: var(--el-color-primary); color: white; border: none; padding: 5px 12px; border-radius: 4px; cursor: pointer; font-size: 13px;"
              id="pwa-refresh-btn"
            >
              ${te.global.t("pwa.pwa_refresh") || "Refresh Now"}
            </button>
          </div>
        `,
                    dangerouslyUseHTMLString: !0,
                    type: "success",
                    duration: 0
                }), setTimeout(()=>{
                    const t = document.getElementById("pwa-refresh-btn");
                    t && (t.onclick = ()=>r_(!0));
                }, 100);
            });
        }
    });
    nt.use(Ks, {
        queryClient: Zo
    });
    const i_ = Jo(), c_ = it();
    Promise.all([
        i_.init(),
        c_.init()
    ]).then(()=>{
        nt.use(ot), nt.mount("#app");
    }).catch((e)=>{
        q.error("[Main] Initialization failed:", e), nt.use(ot), nt.mount("#app");
    });
});
export { t_ as A, pl as B, Se as C, Oe as D, ge as E, ou as F, _l as G, tn as H, Rl as I, Al as J, wt as K, it as L, $e as M, bt as N, Mt as O, ht as P, es as Q, T_ as R, Jo as S, Cl as T, Be as _, js as a, nn as b, P_ as c, k_ as d, tt as e, Da as f, y_ as g, A_ as h, E_ as i, v_ as j, S_ as k, w_ as l, dt as m, Dt as n, be as o, Ma as p, h_ as q, Xo as r, jn as s, ce as t, Ua as u, b_ as v, te as w, Su as x, g_ as y, q as z, __tla };
