"use client";

import React from "react";

export function DataTable({ caption, head, rows, mono = true }) {
    return (
        <div
            role="region"
            tabIndex={0}
            aria-label={caption}
            className="overflow-x-auto rounded-md border border-stone-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700"
        >
            <table className="w-full min-w-[480px] text-left text-sm">
                <caption className="sr-only">{caption}</caption>
                <thead className="bg-stone-100 text-xs">
                    <tr>
                        {head.map((h) => (
                            <th key={h} scope="col" className="px-3 py-2 font-medium text-stone-900">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                    {rows.map((row, r) => (
                        <tr key={`${r}-${row[0]}`}>
                            {row.map((cell, i) => (
                                <td
                                    key={i}
                                    className={
                                        "px-3 py-2 align-top text-stone-800 " +
                                        (mono && i > 0 ? "font-mono text-xs tabular-nums" : "")
                                    }
                                >
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export function CodeBlock({ code, label }) {
    return (
        <pre
            tabIndex={0}
            aria-label={label}
            className="max-h-96 max-w-3xl overflow-auto rounded-md border border-stone-700 bg-stone-900 p-4 font-mono text-xs leading-relaxed text-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700"
        >
            <code>{code}</code>
        </pre>
    );
}

export function InfoCard({ item, swatch }) {
    return (
        <article className="min-w-0 rounded-md border border-stone-200 bg-white p-4">
            <div className="flex items-center gap-2">
                {swatch && (
                    <span
                        aria-hidden="true"
                        className="inline-block w-6 shrink-0"
                        style={{ borderTop: `3px ${swatch.dash ? "dashed" : "solid"} ${swatch.stroke}` }}
                    />
                )}
                <h4 className="text-base font-semibold text-stone-900">{item.name}</h4>
            </div>
            <p className="mt-2 break-words rounded-sm bg-stone-100 px-2 py-1 font-mono text-xs text-stone-800">
                {item.formula}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">{item.how}</p>
            <dl className="mt-3 space-y-2 text-sm leading-relaxed">
                <div className="border-l-2 border-green-600 pl-3">
                    <dt className="font-medium text-stone-900">Pros</dt>
                    <dd className="text-stone-700">{item.plus}</dd>
                </div>
                <div className="border-l-2 border-orange-700 pl-3">
                    <dt className="font-medium text-stone-900">Cons</dt>
                    <dd className="text-stone-700">{item.minus}</dd>
                </div>
                <div className="border-l-2 border-stone-400 pl-3">
                    <dt className="font-medium text-stone-900">Best for</dt>
                    <dd className="text-stone-700">{item.use}</dd>
                </div>
            </dl>
        </article>
    );
}
