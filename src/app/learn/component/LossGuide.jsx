"use client";

import React, { useState } from "react";
import { Segmented } from "./Controls";
import { InfoCard } from "./Data";
import { LOSS_GUIDE } from "./losses";

export default function LossGuide() {
    const [group, setGroup] = useState("reg");
    return (
        <div className="space-y-4">
            <Segmented
                label="Loss group"
                value={group}
                onChange={setGroup}
                options={[
                    ["reg", "Regression (5)"],
                    ["cls", "Classification (6)"],
                    ["other", "Other (1)"],
                ]}
            />
            <div className="grid gap-4 md:grid-cols-2">
                {LOSS_GUIDE[group].map((item) => (
                    <InfoCard key={item.name} item={item} />
                ))}
            </div>
        </div>
    );
}
