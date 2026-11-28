import { accuracyOf } from "@/utils/model/insight";
import { maeOf } from "@/utils/model/evaluation";

const SCALE = 2;
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const MONO = "ui-monospace, Menlo, Consolas, monospace";

// Same neutral palette as the app, with a single orange accent.
const C = {
    bg: "#ffffff",
    ink: "#1c1917",
    muted: "#57534e",
    faint: "#a8a29e",
    grid: "#e7e5e4",
    head: "#f5f5f4",
    accent: "#c2410c",
    dark: "#44403c",
};

const SET_NAMES = { train: "Training", validation: "Validation", test: "Test" };
const count = new Intl.NumberFormat("en-US");
const fmt = (v) => (Number.isFinite(v) ? Number(v.toPrecision(4)).toString() : "-");
const pct = (v) => (Number.isFinite(v) ? `${(v * 100).toFixed(1)}%` : "-");

/* ---------- canvas helpers ---------- */

function setup(width, height) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * SCALE);
    canvas.height = Math.round(height * SCALE);
    const ctx = canvas.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, width, height);
    return { canvas, ctx, width, height };
}

function setFont(ctx, size, weight = 400, family = FONT) {
    ctx.font = `${weight} ${size}px ${family}`;
}

function write(ctx, text, x, y, { size = 12, weight = 400, color = C.ink, align = "left", family = FONT } = {}) {
    setFont(ctx, size, weight, family);
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(String(text), x, y);
}

let scratch;
function measure(text, size, weight = 400, family = FONT) {
    scratch ??= document.createElement("canvas").getContext("2d");
    setFont(scratch, size, weight, family);
    return scratch.measureText(String(text)).width;
}

function fit(text, maxWidth, size, weight = 400, family = FONT) {
    const value = String(text);
    if (measure(value, size, weight, family) <= maxWidth) return value;
    let end = value.length;
    while (end > 1 && measure(value.slice(0, end) + "…", size, weight, family) > maxWidth) end--;
    return value.slice(0, end) + "…";
}

function wrap(text, maxWidth, size) {
    const lines = [];
    let line = "";
    for (const word of String(text).split(" ")) {
        const test = line ? `${line} ${word}` : word;
        if (line && measure(test, size) > maxWidth) {
            lines.push(line);
            line = word;
        } else {
            line = test;
        }
    }
    if (line) lines.push(line);
    return lines;
}

function line(ctx, x1, y1, x2, y2, color = C.grid, width = 1, dash = []) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
}

function heading(ctx, title, subtitle, width) {
    write(ctx, title, 24, 34, { size: 18, weight: 600 });
    if (subtitle) write(ctx, fit(subtitle, width - 48, 12), 24, 56, { size: 12, color: C.muted });
}

function rotated(ctx, text, x, y, options) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-Math.PI / 2);
    write(ctx, text, 0, 0, options);
    ctx.restore();
}

function toBlob(canvas) {
    return new Promise((resolve, reject) =>
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("A chart could not be rendered."))), "image/png")
    );
}

/* ---------- charts ---------- */

function lineChart({ title, subtitle, series, yLabel, format, range }) {
    const lines = series.filter((s) => s.values.some(Number.isFinite));
    if (lines.length === 0) return null;

    const W = 900;
    const H = 520;
    const M = { l: 76, r: 28, t: 96, b: 64 };
    const { canvas, ctx } = setup(W, H);
    heading(ctx, title, subtitle, W);

    const n = Math.max(...lines.map((s) => s.values.length));
    const all = lines.flatMap((s) => s.values.filter(Number.isFinite));
    const max = range ? range[1] : Math.max(...all);
    const min = range ? range[0] : Math.min(0, ...all);
    const pw = W - M.l - M.r;
    const ph = H - M.t - M.b;
    const x = (i) => M.l + (n === 1 ? pw / 2 : (i / (n - 1)) * pw);
    const y = (v) => M.t + ph - ((v - min) / (max - min || 1)) * ph;

    let lx = 24;
    for (const s of lines) {
        line(ctx, lx, 74, lx + 28, 74, s.color, 3, s.dash);
        write(ctx, s.label, lx + 36, 78, { size: 12 });
        lx += 36 + measure(s.label, 12) + 28;
    }

    for (let t = 0; t <= 4; t++) {
        const v = min + ((max - min) * t) / 4;
        line(ctx, M.l, y(v), W - M.r, y(v));
        write(ctx, format(v), M.l - 10, y(v) + 4, { size: 11, color: C.muted, align: "right" });
    }

    const tickCount = Math.min(n, 6);
    const ticks = [...new Set(Array.from({ length: tickCount }, (_, t) => Math.round(((n - 1) * t) / Math.max(1, tickCount - 1))))];
    for (const i of ticks) write(ctx, i + 1, x(i), H - 36, { size: 11, color: C.muted, align: "center" });

    write(ctx, "Epoch", M.l + pw / 2, H - 14, { size: 12, color: C.muted, align: "center" });
    rotated(ctx, yLabel, 20, M.t + ph / 2, { size: 12, color: C.muted, align: "center" });
    line(ctx, M.l, M.t + ph, W - M.r, M.t + ph, C.faint);

    for (const s of lines) {
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2.5;
        ctx.lineJoin = "round";
        ctx.setLineDash(s.dash);
        ctx.beginPath();
        let pen = false;
        s.values.forEach((v, i) => {
            if (!Number.isFinite(v)) {
                pen = false;
                return;
            }
            if (pen) ctx.lineTo(x(i), y(v));
            else ctx.moveTo(x(i), y(v));
            pen = true;
        });
        ctx.stroke();
        ctx.setLineDash([]);

        if (n === 1) {
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(x(0), y(s.values[0]), 4, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    return canvas;
}

function table({ title, subtitle, columns, rows, note }) {
    const PAD = 24;
    const ROW = 32;
    const HEAD = 36;
    const TOP = 80;

    const tableWidth = columns.reduce((s, c) => s + c.width, 0) + PAD * 2;
    const W = Math.max(tableWidth, 520);
    const noteLines = note ? wrap(note, W - PAD * 2, 11) : [];
    const H = TOP + HEAD + rows.length * ROW + (noteLines.length ? 24 + noteLines.length * 16 : 0) + PAD;
    const { canvas, ctx } = setup(W, H);
    heading(ctx, title, subtitle, W);

    ctx.fillStyle = C.head;
    ctx.fillRect(PAD, TOP, tableWidth - PAD * 2, HEAD);

    let cursor = PAD;
    const xs = columns.map((c) => {
        const start = cursor;
        cursor += c.width;
        return start;
    });

    columns.forEach((c, i) => {
        const right = c.align === "right";
        write(ctx, c.label, right ? xs[i] + c.width - 10 : xs[i] + 10, TOP + 23, {
            size: 12,
            weight: 600,
            align: right ? "right" : "left",
        });
    });

    rows.forEach((row, r) => {
        const item = Array.isArray(row) ? { cells: row } : row;
        const y = TOP + HEAD + r * ROW;
        line(ctx, PAD, y, tableWidth - PAD, y, item.rule ? C.dark : C.grid);

        item.cells.forEach((cell, i) => {
            const c = columns[i];
            const right = c.align === "right";
            const family = i === 0 ? FONT : MONO;
            const size = i === 0 ? 13 : 12;
            const weight = item.bold ? 600 : 400;
            write(ctx, fit(cell, c.width - 20, size, weight, family), right ? xs[i] + c.width - 10 : xs[i] + 10, y + 21, {
                size,
                weight,
                family,
                align: right ? "right" : "left",
            });
        });
    });

    const bottom = TOP + HEAD + rows.length * ROW;
    line(ctx, PAD, bottom, tableWidth - PAD, bottom, C.dark);
    noteLines.forEach((text, k) => write(ctx, text, PAD, bottom + 26 + k * 16, { size: 11, color: C.muted }));

    return canvas;
}

function confusion({ title, subtitle, matrix, classes }) {
    const k = classes.length;
    const cell = Math.max(22, Math.min(72, Math.floor(640 / k)));
    const labelSize = k > 20 ? 9 : 11;
    const labelMax = 120;
    const labels = classes.map((name) => fit(name, labelMax, labelSize));
    const labelWidth = Math.max(...labels.map((name) => measure(name, labelSize)));

    const left = 24 + labelWidth + 12;
    const gridTop = 112 + labelWidth;
    const W = Math.max(520, left + k * cell + 28);
    const H = gridTop + k * cell + 28;
    const { canvas, ctx } = setup(W, H);
    heading(ctx, title, subtitle, W);

    write(ctx, "Predicted", left + (k * cell) / 2, gridTop - labelWidth - 14, { size: 12, weight: 600, align: "center" });
    write(ctx, "Actual", 24, gridTop - 8, { size: 12, weight: 600 });

    labels.forEach((name, j) => {
        rotated(ctx, name, left + j * cell + cell / 2 + labelSize / 3, gridTop - 8, { size: labelSize });
    });

    matrix.forEach((row, i) => {
        const total = row.reduce((a, b) => a + b, 0);
        write(ctx, labels[i], left - 10, gridTop + i * cell + cell / 2 + labelSize / 3, {
            size: labelSize,
            align: "right",
        });

        row.forEach((value, j) => {
            const share = total ? value / total : 0;
            const x = left + j * cell;
            const y = gridTop + i * cell;

            if (value > 0) {
                ctx.fillStyle = `rgba(194, 65, 12, ${(0.08 + 0.5 * share).toFixed(2)})`;
                ctx.fillRect(x, y, cell, cell);
            }
            ctx.strokeStyle = C.grid;
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, cell, cell);

            if (cell >= 26) {
                write(ctx, count.format(value), x + cell / 2, y + cell / 2 + 4, {
                    size: Math.min(14, Math.floor(cell / 2.4)),
                    weight: i === j ? 700 : 400,
                    family: MONO,
                    align: "center",
                });
            }
        });
    });

    return canvas;
}

function domainOf(values, padding = 0.05) {
    let min = Math.min(...values);
    let max = Math.max(...values);
    if (min === max) {
        min -= 1;
        max += 1;
    }
    const pad = (max - min) * padding;
    return [min - pad, max + pad];
}

function pointPlot({ title, subtitle, points, xDomain, yDomain, xLabel, yLabel, guide }) {
    const W = 720;
    const H = 640;
    const M = { l: 88, r: 28, t: 92, b: 68 };
    const { canvas, ctx } = setup(W, H);
    heading(ctx, title, subtitle, W);

    const pw = W - M.l - M.r;
    const ph = H - M.t - M.b;
    const x = (v) => M.l + ((v - xDomain[0]) / (xDomain[1] - xDomain[0])) * pw;
    const y = (v) => M.t + ph - ((v - yDomain[0]) / (yDomain[1] - yDomain[0])) * ph;
    const ticks = (d) => Array.from({ length: 5 }, (_, t) => d[0] + ((d[1] - d[0]) * t) / 4);

    for (const v of ticks(yDomain)) {
        line(ctx, M.l, y(v), W - M.r, y(v));
        write(ctx, fmt(v), M.l - 10, y(v) + 4, { size: 11, color: C.muted, align: "right" });
    }
    for (const v of ticks(xDomain)) {
        write(ctx, fmt(v), x(v), H - 40, { size: 11, color: C.muted, align: "center" });
    }

    write(ctx, xLabel, M.l + pw / 2, H - 16, { size: 12, color: C.muted, align: "center" });
    rotated(ctx, yLabel, 22, M.t + ph / 2, { size: 12, color: C.muted, align: "center" });

    if (guide === "diagonal") {
        line(ctx, x(xDomain[0]), y(yDomain[0]), x(xDomain[1]), y(yDomain[1]), C.dark, 1.5, [6, 4]);
    } else if (guide === "zero") {
        line(ctx, M.l, y(0), W - M.r, y(0), C.dark, 1.5, [6, 4]);
    }

    for (const [px, py] of points) {
        ctx.beginPath();
        ctx.arc(x(px), y(py), 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(194, 65, 12, 0.55)";
        ctx.fill();
        ctx.strokeStyle = "#9a3412";
        ctx.lineWidth = 0.75;
        ctx.stroke();
    }

    return canvas;
}

function importanceChart({ title, subtitle, items, classification }) {
    const shown = items.slice(0, 30);
    if (shown.length === 0) return null;

    const W = 860;
    const ROW = 28;
    const TOP = 88;
    const labelWidth = 230;
    const valueWidth = 110;
    const H = TOP + shown.length * ROW + 32;
    const { canvas, ctx } = setup(W, H);
    heading(ctx, title, subtitle, W);

    const barLeft = 24 + labelWidth + 12;
    const barWidth = W - 24 - valueWidth - barLeft;
    const peak = Math.max(...shown.map((item) => item.value), 1e-9);

    const format = (value) => {
        const size = Math.abs(value) * 100;
        if (classification) return `${value > 0 ? "-" : "+"}${size.toFixed(1)} pts`;
        return `${value >= 0 ? "+" : "-"}${size.toFixed(0)}%`;
    };

    shown.forEach((item, i) => {
        const y = TOP + i * ROW;
        write(ctx, fit(item.name, labelWidth, 12, 400, MONO), 24, y + 16, { size: 12, family: MONO });

        ctx.fillStyle = C.grid;
        ctx.fillRect(barLeft, y + 5, barWidth, 12);
        ctx.fillStyle = C.accent;
        ctx.fillRect(barLeft, y + 5, Math.max(0, (item.value / peak) * barWidth), 12);

        write(ctx, format(item.value), W - 24, y + 16, { size: 12, family: MONO, align: "right" });
    });

    return canvas;
}

/* ---------- public builder ---------- */

export async function buildEvaluationImages(run) {
    const { history, evaluation, importance } = run;
    const label = run.label ?? "Training run";
    const targetName = run.meta?.targetName ?? "target";
    const jobs = [];
    const push = (path, canvas) => {
        if (canvas) jobs.push([path, canvas]);
    };

    push(
        "evaluation/loss_curve.png",
        lineChart({
            title: "Loss per epoch",
            subtitle: label,
            series: [
                { label: "Training loss", values: history.map((h) => h.loss), color: C.accent, dash: [] },
                { label: "Validation loss", values: history.map((h) => h.val_loss), color: C.dark, dash: [8, 5] },
            ],
            yLabel: "Loss",
            format: fmt,
        })
    );

    push(
        "evaluation/accuracy_curve.png",
        lineChart({
            title: "Accuracy per epoch",
            subtitle: label,
            series: [
                { label: "Training accuracy", values: history.map((h) => accuracyOf(h)), color: C.accent, dash: [] },
                { label: "Validation accuracy", values: history.map((h) => accuracyOf(h, true)), color: C.dark, dash: [8, 5] },
            ],
            yLabel: "Accuracy",
            format: (v) => `${Math.round(v * 100)}%`,
            range: [0, 1],
        })
    );

    push(
        "evaluation/mae_curve.png",
        lineChart({
            title: "Mean absolute error (MAE) per epoch",
            subtitle: label,
            series: [
                { label: "Training MAE", values: history.map((h) => maeOf(h)), color: C.accent, dash: [] },
                { label: "Validation MAE", values: history.map((h) => maeOf(h, true)), color: C.dark, dash: [8, 5] },
            ],
            yLabel: "MAE",
            format: fmt,
        })
    );

    if (evaluation) {
        const classification = evaluation.kind === "classification";
        const names = ["train", "validation", "test"].filter((name) => evaluation.sets?.[name]);

        push(
            "evaluation/split_comparison.png",
            table({
                title: "Metrics by data split",
                subtitle: `${label}. Rows were shuffled and split into ${names.map((n) => SET_NAMES[n].toLowerCase()).join(", ")} data.`,
                columns: classification
                    ? [
                          { label: "Data", width: 160 },
                          { label: "Rows", width: 100, align: "right" },
                          { label: "Loss", width: 120, align: "right" },
                          { label: "Accuracy", width: 120, align: "right" },
                          { label: "Macro F1", width: 120, align: "right" },
                      ]
                    : [
                          { label: "Data", width: 160 },
                          { label: "Rows", width: 100, align: "right" },
                          { label: "Loss", width: 110, align: "right" },
                          { label: "MAE", width: 110, align: "right" },
                          { label: "RMSE", width: 110, align: "right" },
                          { label: "R²", width: 100, align: "right" },
                      ],
                rows: names.map((name) => {
                    const s = evaluation.sets[name];
                    return classification
                        ? [SET_NAMES[name], count.format(s.count), fmt(s.loss), pct(s.accuracy), pct(s.macro.f1)]
                        : [SET_NAMES[name], count.format(s.count), fmt(s.loss), fmt(s.mae), fmt(s.rmse), s.r2 === null ? "-" : fmt(s.r2)];
                }),
                note: evaluation.sets.test
                    ? "The test set was never used for training or for choosing the number of epochs."
                    : "No test set was held out for this dataset. Validation results are likely too optimistic.",
            })
        );

        for (const name of names) {
            const data = evaluation.sets[name];
            const dir = `evaluation/${name}`;
            const setName = SET_NAMES[name];

            if (classification) {
                push(
                    `${dir}/confusion_matrix.png`,
                    confusion({
                        title: `Confusion matrix, ${setName.toLowerCase()} set`,
                        subtitle: `${count.format(data.count)} samples. Rows are the actual class, columns are the predicted class.`,
                        matrix: data.matrix,
                        classes: evaluation.classes,
                    })
                );

                const row = (label, avg) => [label, fmt(avg.precision), fmt(avg.recall), fmt(avg.f1), count.format(avg.support)];
                push(
                    `${dir}/classification_report.png`,
                    table({
                        title: `Classification report, ${setName.toLowerCase()} set`,
                        subtitle: `${count.format(data.count)} samples, accuracy ${pct(data.accuracy)}`,
                        columns: [
                            { label: "Class", width: 240 },
                            { label: "Precision", width: 110, align: "right" },
                            { label: "Recall", width: 110, align: "right" },
                            { label: "F1-score", width: 110, align: "right" },
                            { label: "Support", width: 100, align: "right" },
                        ],
                        rows: [
                            ...data.report.map((r) => [r.label, fmt(r.precision), fmt(r.recall), fmt(r.f1), count.format(r.support)]),
                            { cells: ["Accuracy", "", "", fmt(data.accuracy), count.format(data.count)], bold: true, rule: true },
                            { cells: row("Macro avg", data.macro), bold: true },
                            { cells: row("Weighted avg", data.weighted), bold: true },
                        ],
                        note: "Precision: of the rows predicted as a class, how many were right. Recall: of the rows that truly belong to a class, how many were found.",
                    })
                );
            } else {
                const stats = `MAE ${fmt(data.mae)}, RMSE ${fmt(data.rmse)}, R² ${data.r2 === null ? "-" : fmt(data.r2)}, ${count.format(data.count)} samples`;
                const actual = data.points.map((p) => p.actual);
                const predicted = data.points.map((p) => p.predicted);
                const shared = domainOf([...actual, ...predicted]);
                const residualMax = Math.max(...data.points.map((p) => Math.abs(p.actual - p.predicted)), 1e-9) * 1.1;

                push(
                    `${dir}/actual_vs_predicted.png`,
                    pointPlot({
                        title: `Actual vs predicted, ${setName.toLowerCase()} set`,
                        subtitle: stats,
                        points: data.points.map((p) => [p.actual, p.predicted]),
                        xDomain: shared,
                        yDomain: shared,
                        xLabel: `Actual ${targetName}`,
                        yLabel: `Predicted ${targetName}`,
                        guide: "diagonal",
                    })
                );

                push(
                    `${dir}/residual_plot.png`,
                    pointPlot({
                        title: `Residual plot, ${setName.toLowerCase()} set`,
                        subtitle: "Residual = actual - predicted. Points should scatter evenly around zero.",
                        points: data.points.map((p) => [p.predicted, p.actual - p.predicted]),
                        xDomain: domainOf(predicted),
                        yDomain: [-residualMax, residualMax],
                        xLabel: `Predicted ${targetName}`,
                        yLabel: "Residual (actual - predicted)",
                        guide: "zero",
                    })
                );
            }
        }
    }

    if (importance?.items?.length) {
        push(
            "evaluation/feature_importance.png",
            importanceChart({
                title: "Which columns matter most",
                subtitle:
                    importance.metric === "accuracy"
                        ? `Accuracy lost when a column is shuffled, measured on the ${importance.basis} data.`
                        : `RMSE increase when a column is shuffled, measured on the ${importance.basis} data.`,
                items: importance.items,
                classification: importance.metric === "accuracy",
            })
        );
    }

    return Promise.all(jobs.map(async ([path, canvas]) => ({ path, blob: await toBlob(canvas) })));
}