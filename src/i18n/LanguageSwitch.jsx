"use client";

import { useLanguage } from "@/i18n/LanguageProvider";

const OPTIONS = [
    ["en", "EN", "English"],
    ["id", "ID", "Bahasa Indonesia"],
];

export default function LanguageSwitch() {
    const { lang, setLang } = useLanguage();

    return (
        <div
            translate="no"
            role="group"
            aria-label={lang === "id" ? "Bahasa" : "Language"}
            className="fixed bottom-4 right-4 z-50 inline-flex overflow-hidden rounded-md border border-stone-400 bg-white shadow-md"
        >
            {OPTIONS.map(([code, label, name]) => (
                <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-pressed={lang === code}
                    aria-label={name}
                    onClick={() => setLang(code)}
                    className={
                        "h-10 px-3 text-sm font-medium transition-colors motion-reduce:transition-none " +
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-700 " +
                        (lang === code ? "bg-stone-900 text-white" : "text-stone-900 hover:bg-stone-100")
                    }
                >
                    {label}
                </button>
            ))}
        </div>
    );
}