"use client";

import React, { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AnalyticsPoint } from "@/lib/mock/portal-data";

export function AnalyticsChart({ data }: { data: AnalyticsPoint[] }) {
  const [range, setRange] = useState<"12m" | "6m">("12m");
  const visibleData = range === "12m" ? data : data.slice(-6);

  return (
    <div className="glass-card p-4 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <span className="w-2 h-4 rounded-sm bg-[#F2B544]" />
          <h2>Analyses &amp; Statistiques</h2>
        </div>

        <select
          aria-label="Période d'analyse"
          value={range}
          onChange={(e) => setRange(e.target.value as "12m" | "6m")}
          className="rounded-lg bg-[#061326] border border-white/15 px-2.5 py-1 text-[11px] text-[#D7E0F1] focus:outline-none focus:border-[#F2B544]"
        >
          <option value="12m">12 derniers mois</option>
          <option value="6m">6 derniers mois</option>
        </select>
      </div>

      {visibleData.length === 0 ? (
        <p className="flex h-[120px] items-center text-xs leading-relaxed text-[#B9C5E3]">
          Aucune donnée pour le moment : l&apos;évolution de votre indice de
          résilience apparaîtra ici après votre premier BabScan.
        </p>
      ) : (
      <div className="relative h-[120px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={visibleData} margin={{ top: 18, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F2B544" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#F2B544" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <YAxis hide domain={[94, 138]} />
            <XAxis
              dataKey="month"
              interval={0}
              padding={{ left: 6, right: 6 }}
              tick={{ fill: "#B9C5E3", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#061326",
                borderColor: "rgba(242,181,68,0.5)",
                borderRadius: "10px",
                fontSize: "11px",
                color: "#fff",
              }}
              formatter={(value: number) => [`Indice ${value}`, "Résilience"]}
            />
            <Area
              type="monotone"
              dataKey="score"
              stroke="#FFD879"
              strokeWidth={2.5}
              fill="url(#goldArea)"
              dot={{ r: 3, fill: "#FFD879", stroke: "#061326", strokeWidth: 1.5 }}
              activeDot={{ r: 5, fill: "#FFD879" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      )}
    </div>
  );
}
