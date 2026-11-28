"use client";

import React, { useId } from "react";
import { fmt } from "./utils";

export function Readout({ items }) {
    return (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
            {items.map(([label, value, tone]) => (
                <div key={label} className="min-w-0">
                    <dt className="text-xs text-stone-500">{label}</dt>
                    <dd
                        className={
                            "break-words font-mono text-base tabular-nums " +
                            (tone === "warn" ? "text-orange-800" : "text-stone-900")
                        }
                    >
                        {value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

export function Slider({ label, value, min, max, step, onChange, format = fmt }) {
    const id = useId();
    return (
        <div>
            <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={id} className="text-sm font-medium text-stone-900">
                    {label}
                </label>
                <output htmlFor={id} className="font-mono text-sm tabular-nums text-stone-900">
                    {format(value)}
                </output>
            </div>
            <input
                id={id}
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="mt-1 h-8 w-full accent-orange-700"
            />
        </div>
    );
}

export function Segmented({ label, options, value, onChange }) {
    return (
        <div
            role="group"
            aria-label={label}
            className="inline-flex max-w-full flex-wrap overflow-hidden rounded-md border border-stone-400 bg-white"
        >
            {options.map(([id, text]) => (
                <button
                    key={id}
                    type="button"
                    aria-pressed={value === id}
                    onClick={() => onChange(id)}
                    className={
                        "h-9 px-3 text-sm font-medium transition-colors motion-reduce:transition-none " +
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-700 " +
                        (value === id ? "bg-stone-900 text-white" : "text-stone-900 hover:bg-stone-100")
                    }
                >
                    {text}
                </button>
            ))}
        </div>
    );
}
