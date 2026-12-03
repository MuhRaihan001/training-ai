"use client";

import { useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { translate } from "@/i18n/translate";

const ATTRS = ["aria-label", "title", "placeholder", "alt"];
const ATTR_SELECTOR = "[aria-label],[title],[placeholder],[alt]";
const SKIP_TEXT = "script,style,pre,code,textarea,[translate=no]";

export default function AutoTranslate() {
    const { lang } = useLanguage();

    useEffect(() => {
        if (lang !== "id") return;

        const textRecords = new WeakMap();
        const attrRecords = new WeakMap();

        const originalOf = (node) => {
            const rec = textRecords.get(node);
            return rec && node.nodeValue === rec.shown ? rec.orig : node.nodeValue;
        };

        function runOf(node) {
            let start = node;
            while (start.previousSibling && start.previousSibling.nodeType === 3) {
                start = start.previousSibling;
            }
            const nodes = [];
            for (let n = start; n && n.nodeType === 3; n = n.nextSibling) nodes.push(n);
            return nodes;
        }

        function processRun(nodes) {
            const origs = nodes.map(originalOf);
            const full = origs.join("");
            const out = translate(full);

            nodes.forEach((node, i) => {
                const shown = out === full ? origs[i] : i === 0 ? out : "";
                if (node.nodeValue !== shown) node.nodeValue = shown;
                textRecords.set(node, { orig: origs[i], shown });
            });
        }

        function handleText(node, seen) {
            const parent = node.parentElement;
            if (!parent || parent.closest(SKIP_TEXT)) return;

            const nodes = runOf(node);
            if (seen) {
                if (seen.has(nodes[0])) return;
                seen.add(nodes[0]);
            }
            processRun(nodes);
        }

        function handleAttrs(el) {
            if (el.closest("[translate=no]")) return;

            let recs = attrRecords.get(el);
            for (const attr of ATTRS) {
                if (!el.hasAttribute(attr)) continue;

                const current = el.getAttribute(attr);
                const rec = recs?.[attr];
                const orig = rec && current === rec.shown ? rec.orig : current;
                const out = translate(orig);

                if (out !== current) el.setAttribute(attr, out);
                if (!recs) {
                    recs = {};
                    attrRecords.set(el, recs);
                }
                recs[attr] = { orig, shown: out };
            }
        }

        function scan(root) {
            if (root.nodeType === 3) {
                handleText(root);
                return;
            }
            if (root.nodeType !== 1) return;

            const seen = new Set();
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            const list = [];
            let current;
            while ((current = walker.nextNode())) list.push(current);
            list.forEach((node) => handleText(node, seen));

            handleAttrs(root);
            root.querySelectorAll(ATTR_SELECTOR).forEach(handleAttrs);
        }

        function rescanChildren(el) {
            if (el.nodeType !== 1) return;
            const seen = new Set();
            el.childNodes.forEach((child) => {
                if (child.nodeType === 3) handleText(child, seen);
            });
        }

        const observer = new MutationObserver((mutations) => {
            for (const m of mutations) {
                if (m.type === "characterData") {
                    handleText(m.target);
                } else if (m.type === "attributes") {
                    handleAttrs(m.target);
                } else {
                    m.addedNodes.forEach(scan);
                    rescanChildren(m.target);
                }
            }
        });

        scan(document.body);
        observer.observe(document.body, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ATTRS,
        });

        return () => {
            observer.disconnect();

            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walker.nextNode())) {
                const rec = textRecords.get(node);
                if (rec && node.nodeValue === rec.shown) node.nodeValue = rec.orig;
            }

            document.querySelectorAll(ATTR_SELECTOR).forEach((el) => {
                const recs = attrRecords.get(el);
                if (!recs) return;
                for (const [attr, rec] of Object.entries(recs)) {
                    if (el.getAttribute(attr) === rec.shown) el.setAttribute(attr, rec.orig);
                }
            });
        };
    }, [lang]);

    return null;
}