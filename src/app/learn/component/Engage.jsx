"use client";

import React, { useEffect, useRef, useState } from "react";
import { focusClass } from "./utils";

const SIZES = [3, 5, 5, 2];
const OUTPUTS = ["Cat", "Dog"];
const W = 520;
const H = 230;
const XS = SIZES.map((_, i) => 60 + (i * (W - 200)) / (SIZES.length - 1));
const YS = SIZES.map((n) => Array.from({ length: n }, (_, k) => H / 2 + (k - (n - 1) / 2) * 38));

export function HeroNetwork() {
    const [wave, setWave] = useState(-1);
    const [winner, setWinner] = useState(0);
    const [seed, setSeed] = useState(1);
    const [reduce, setReduce] = useState(false);

    useEffect(() => {
        setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }, []);

    useEffect(() => {
        if (reduce) {
            setWave(SIZES.length - 1);
            return;
        }
        const last = SIZES.length - 1;
        const timer = setTimeout(
            () => {
                if (wave >= last) {
                    setWave(-1);
                    setSeed((s) => s + 1);
                    setWinner(Math.random() < 0.5 ? 0 : 1);
                } else setWave((w) => w + 1);
            },
            wave >= last ? 1800 : 520
        );
        return () => clearTimeout(timer);
    }, [wave, reduce]);

    function fire() {
        setWinner(Math.random() < 0.5 ? 0 : 1);
        setSeed((s) => s + 1);
        setWave(reduce ? SIZES.length - 1 : -1);
    }

    const strength = (l, a, b) => {
        const v = Math.sin(seed * 12.9898 + l * 78.233 + a * 37.719 + b * 4.581) * 43758.5453;
        return v - Math.floor(v);
    };

    return (
        <figure className="rounded-md border border-stone-300 bg-white p-3 sm:p-4">
            <svg
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label="A small neural network. A signal travels from three inputs through two hidden layers to two outputs, and the output labelled cat or dog lights up."
                className="block w-full"
                fontFamily="system-ui, sans-serif"
            >
                {SIZES.slice(1).map((_, i) => {
                    const l = i + 1;
                    return YS[l - 1].flatMap((y1, a) =>
                        YS[l].map((y2, b) => {
                            const s = strength(l, a, b);
                            const on = wave === l;
                            const done = wave > l;
                            return (
                                <line
                                    key={`${l}-${a}-${b}`}
                                    x1={XS[l - 1]}
                                    y1={y1}
                                    x2={XS[l]}
                                    y2={y2}
                                    stroke={on ? "#C2410C" : done ? "#78716C" : "#D6D3D1"}
                                    strokeOpacity={on ? 0.25 + 0.75 * s : done ? 0.35 : 0.6}
                                    strokeWidth={on ? 1 + 2.5 * s : 0.8}
                                    className="transition-all duration-300 motion-reduce:transition-none"
                                />
                            );
                        })
                    );
                })}

                {YS.map((col, l) =>
                    col.map((y, k) => {
                        const lit = wave >= l;
                        const isOut = l === SIZES.length - 1;
                        const win = isOut && wave >= l && k === winner;
                        return (
                            <g key={`${l}-${k}`}>
                                <circle
                                    cx={XS[l]}
                                    cy={y}
                                    r="10"
                                    fill={win ? "#C2410C" : lit ? "#292524" : "#FFFFFF"}
                                    fillOpacity={win ? 1 : lit ? 0.35 + 0.65 * strength(l, k, 0) : 1}
                                    stroke={win ? "#C2410C" : "#44403C"}
                                    strokeWidth={win ? 3 : 1.5}
                                    className="transition-all duration-300 motion-reduce:transition-none"
                                />
                                {isOut && (
                                    <text
                                        x={XS[l] + 18}
                                        y={y + 4}
                                        fontSize="13"
                                        fontWeight={win ? 700 : 400}
                                        fill={win ? "#9A3412" : "#57534E"}
                                    >
                                        {OUTPUTS[k]}
                                    </text>
                                )}
                            </g>
                        );
                    })
                )}

                {["Input", "Hidden", "Hidden", "Output"].map((t, l) => (
                    <text key={l} x={XS[l]} y={H - 6} textAnchor="middle" fontSize="11" fill="#57534E">
                        {t}
                    </text>
                ))}
            </svg>
            <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-stone-700">
                <span>This is all a neural network is: numbers flowing through layers.</span>
                <button
                    type="button"
                    onClick={fire}
                    className={
                        "inline-flex h-9 items-center rounded-md border border-stone-400 bg-white px-3 text-sm font-medium " +
                        "text-stone-900 transition-colors hover:bg-stone-100 motion-reduce:transition-none " +
                        focusClass
                    }
                >
                    Fire a new signal
                </button>
            </figcaption>
        </figure>
    );
}

export function ReadingProgress() {
    const [pct, setPct] = useState(0);

    useEffect(() => {
        let frame = 0;
        function update() {
            frame = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
        }
        function onScroll() {
            if (!frame) frame = requestAnimationFrame(update);
        }
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return (
        <div aria-hidden="true" className="fixed inset-x-0 top-0 z-40 h-1 bg-stone-200/60">
            <div className="h-full bg-orange-700" style={{ width: `${pct}%` }} />
        </div>
    );
}

export function ChapterNav({ items }) {
    const [active, setActive] = useState(items[0]?.[0]);

    useEffect(() => {
        const nodes = items.map(([id]) => document.getElementById(id)).filter(Boolean);
        const observer = new IntersectionObserver(
            (entries) => {
                const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
                if (hit) setActive(hit.target.id);
            },
            { rootMargin: "-10% 0px -70% 0px" }
        );
        nodes.forEach((n) => observer.observe(n));
        return () => observer.disconnect();
    }, [items]);

    const index = Math.max(0, items.findIndex(([id]) => id === active));

    return (
        <nav aria-label="Table of contents" className="lg:sticky lg:top-6 lg:self-start">
            <p className="mb-2 text-sm font-semibold text-stone-900">
                On this page{" "}
                <span className="font-normal text-stone-500 tabular-nums">
                    ({index + 1}/{items.length})
                </span>
            </p>
            <ol className="flex flex-wrap gap-x-4 gap-y-1 lg:flex-col lg:gap-0 lg:border-l lg:border-stone-300">
                {items.map(([id, label], i) => {
                    const here = id === active;
                    const passed = i < index;
                    return (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                aria-current={here ? "location" : undefined}
                                className={
                                    "inline-flex min-h-8 items-center text-sm underline-offset-4 hover:text-stone-900 hover:underline " +
                                    "lg:-ml-px lg:border-l-2 lg:pl-3 " +
                                    (here
                                        ? "font-semibold text-stone-900 lg:border-orange-700 "
                                        : passed
                                          ? "text-stone-500 lg:border-stone-400 "
                                          : "text-stone-700 lg:border-transparent ") +
                                    focusClass
                                }
                            >
                                {label}
                            </a>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

export function Analogy({ title = "Think of it like this", children }) {
    return (
        <aside className="max-w-2xl rounded-md border border-orange-700/40 bg-orange-50 px-4 py-3">
            <p className="text-sm font-semibold text-orange-900">{title}</p>
            <p className="mt-1 text-base leading-relaxed text-stone-800">{children}</p>
        </aside>
    );
}

/* One sentence to remember, closing the section. */
export function Takeaway({ children }) {
    return (
        <div className="max-w-2xl border-l-4 border-stone-900 bg-white py-3 pl-4 pr-3">
            <p className="text-sm font-semibold text-stone-900">If you remember one thing</p>
            <p className="mt-1 text-base leading-relaxed text-stone-800">{children}</p>
        </div>
    );
}

/* Hides reference-style text (definition lists, tables) until wanted. */
export function DeepDive({ title, children, defaultOpen = false }) {
    return (
        <details
            open={defaultOpen}
            className="group max-w-3xl rounded-md border border-stone-300 bg-white open:border-stone-400"
        >
            <summary
                className={
                    "flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-md px-4 py-2 " +
                    "text-sm font-semibold text-stone-900 hover:bg-stone-100 [&::-webkit-details-marker]:hidden " +
                    focusClass
                }
            >
                <span>{title}</span>
                <span
                    aria-hidden="true"
                    className="text-lg leading-none text-orange-700 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                >
                    +
                </span>
            </summary>
            <div className="border-t border-stone-200 px-4 py-4">{children}</div>
        </details>
    );
}

export function TryThis({ children }) {
    return (
        <div className="max-w-2xl rounded-md border border-dashed border-stone-500 bg-stone-100/70 px-4 py-3">
            <p className="text-sm font-semibold text-stone-900">Try this</p>
            <p className="mt-1 text-sm leading-relaxed text-stone-800">{children}</p>
        </div>
    );
}