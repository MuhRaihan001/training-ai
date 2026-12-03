import { EXACT, PATTERNS } from "@/i18n/id";

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const TOKEN_IN = /⟦|⟧|\{#?\w+\}|[^⟦⟧{]+|\{/g;
const TOKEN_OUT = /⟦|⟧|\{\w+\}|[^⟦⟧{]+|\{/g;

const COMPILED = PATTERNS.map(([en, out]) => {
    const names = [];
    const kinds = [];
    let src = "";

    for (const token of en.match(TOKEN_IN) ?? []) {
        if (token === "⟦") src += "(?:";
        else if (token === "⟧") src += ")?";
        else if (/^\{#?\w+\}$/.test(token)) {
            const numeric = token[1] === "#";
            names.push(token.slice(numeric ? 2 : 1, -1));
            kinds.push(numeric);
            src += numeric ? "([\\d.,+\\-]+)" : "([\\s\\S]+?)";
        } else src += escapeRe(token);
    }

    return { re: new RegExp("^" + src + "$"), names, kinds, out };
});

function render(template, vals) {
    const stack = [{ text: "", ok: true }];

    for (const token of template.match(TOKEN_OUT) ?? []) {
        const top = stack[stack.length - 1];
        if (token === "⟦") stack.push({ text: "", ok: true });
        else if (token === "⟧") {
            const done = stack.pop();
            if (done.ok) stack[stack.length - 1].text += done.text;
        } else if (/^\{\w+\}$/.test(token)) {
            const value = vals[token.slice(1, -1)];
            if (value === undefined) top.ok = false;
            else top.text += value;
        } else top.text += token;
    }

    return stack[0].text;
}

function lookup(core) {
    const exact = EXACT[core];
    if (exact !== undefined) return exact;

    for (const p of COMPILED) {
        const m = core.match(p.re);
        if (!m) continue;

        const vals = {};
        p.names.forEach((name, i) => {
            if (m[i + 1] === undefined || vals[name] !== undefined) return;
            vals[name] = p.kinds[i] ? m[i + 1] : translateCore(m[i + 1]);
        });
        return render(p.out, vals);
    }

    return undefined;
}

const cache = new Map();
export const missing = new Set();

function translateCore(core) {
    if (cache.has(core)) return cache.get(core);

    let out = lookup(core);

    if (out === undefined) {
        const parts = core.split(/(?<=[.!?])\s+/);
        if (parts.length > 1) {
            let any = false;
            const done = parts.map((part) => {
                const r = lookup(part);
                if (r === undefined) return part;
                any = true;
                return r;
            });
            if (any) out = done.join(" ");
        }
    }

    if (out === undefined) {
        out = core;
        if (process.env.NODE_ENV !== "production" && core.length > 3) missing.add(core);
    }

    if (cache.size > 5000) cache.clear();
    cache.set(core, out);
    return out;
}

export function translate(text) {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
    const core = m[2].replace(/\s+/g, " ");
    if (!/[A-Za-z]/.test(core)) return text;

    const out = translateCore(core);
    return out === core ? text : m[1] + out + m[3];
}

if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") {
    // Di console: __untranslated() menampilkan teks yang belum ada di kamus
    window.__untranslated = () => [...missing];
}