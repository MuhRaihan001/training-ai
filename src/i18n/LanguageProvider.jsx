"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { translate } from "@/i18n/translate";

const KEY = "nn-lang";
const listeners = new Set();

function subscribe(callback) {
    listeners.add(callback);
    window.addEventListener("storage", callback);
    return () => {
        listeners.delete(callback);
        window.removeEventListener("storage", callback);
    };
}

function getSnapshot() {
    try {
        return localStorage.getItem(KEY) === "id" ? "id" : "en";
    } catch {
        return "en";
    }
}

const getServerSnapshot = () => "en";

const LanguageContext = createContext({ lang: "en", setLang: () => { }, t: (text) => text });

export function LanguageProvider({ children }) {
    // Server dan render hidrasi pertama selalu "en", jadi tidak ada hydration mismatch
    const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const setLang = useCallback((next) => {
        try {
            localStorage.setItem(KEY, next);
        } catch {
            // penyimpanan diblokir, pilihan hanya berlaku sampai halaman dimuat ulang
        }
        listeners.forEach((callback) => callback());
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const t = useCallback((text) => (lang === "id" ? translate(text) : text), [lang]);
    const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
export const useT = () => useContext(LanguageContext).t;