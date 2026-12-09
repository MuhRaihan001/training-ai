"use client";

import React, { useId } from "react";

/* chapter and minutes are optional, so old usages keep working. */
export function Section({ id, title, intro, chapter, minutes, children }) {
    const headingId = `h-${id}`;
    return (
        <section
            id={id}
            aria-labelledby={headingId}
            className="scroll-mt-6 border-t border-stone-200 py-12 sm:py-16"
        >
            {(chapter || minutes) && (
                <p className="mb-2 flex items-center gap-3 text-sm text-stone-600">
                    {chapter && (
                        <span className="rounded-full bg-stone-900 px-2.5 py-0.5 text-xs font-medium text-white">
                            Chapter {chapter}
                        </span>
                    )}
                    {minutes && <span>{minutes} min read, with hands-on labs</span>}
                </p>
            )}
            <h2
                id={headingId}
                className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
            >
                {title}
            </h2>
            {intro && (
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">{intro}</p>
            )}
            <div className="mt-8 space-y-10">{children}</div>
        </section>
    );
}

export function Sub({ title, children }) {
    return (
        <div className="space-y-3">
            <h3 className="text-lg font-semibold tracking-tight text-stone-900">{title}</h3>
            {children}
        </div>
    );
}

export function P({ children }) {
    return <p className="max-w-2xl text-base leading-relaxed text-stone-700">{children}</p>;
}

export function Note({ tone = "info", live = false, children }) {
    const border = { info: "border-stone-400", warn: "border-orange-700", ok: "border-green-600" }[tone];
    return (
        <p
            role={live ? "status" : undefined}
            aria-live={live ? "polite" : undefined}
            className={`max-w-2xl border-l-4 bg-white py-2 pl-3 pr-2 text-sm leading-relaxed text-stone-800 ${border}`}
        >
            {children}
        </p>
    );
}

export function Lab({ title, hint, children }) {
    const id = useId();
    return (
        <div
            role="group"
            aria-labelledby={id}
            className="rounded-md border border-stone-300 bg-stone-100/70 p-4 sm:p-6"
        >
            <h3 id={id} className="flex items-center gap-2 text-base font-semibold text-stone-900">
                <span
                    aria-hidden="true"
                    className="inline-flex h-5 items-center rounded bg-orange-700 px-1.5 text-[11px] font-medium text-white"
                >
                    Interactive
                </span>
                {title}
            </h3>
            {hint && <p className="mt-1 max-w-2xl text-sm text-stone-600">{hint}</p>}
            <div className="mt-5">{children}</div>
        </div>
    );
}

export function DefList({ items }) {
    return (
        <dl className="max-w-3xl divide-y divide-stone-200 border-y border-stone-200">
            {items.map(([term, text]) => (
                <div key={term} className="py-4 md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-x-8">
                    <dt className="text-sm font-semibold text-stone-900">{term}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-stone-700 md:mt-0">{text}</dd>
                </div>
            ))}
        </dl>
    );
}