
"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";

const deviceConfig = {
    Desktop: { icon: Monitor, color: "bg-blue-500", hex: "#3b82f6" },
    Mobile: { icon: Smartphone, color: "bg-violet-500", hex: "#8b5cf6" },
    Tablet: { icon: Tablet, color: "bg-amber-500", hex: "#f59e0b" },
};

interface Visitor {
    device: string;
}

interface DeviceChartProps {
    visitors: Visitor[];
}

const DeviceChart = ({ visitors }: DeviceChartProps) => {

    const devices = Object.entries(
        visitors.reduce((acc, visitor) => {
            acc[visitor.device] = (acc[visitor.device] || 0) + 1;
            return acc;
        }, {} as Record<string, number>)
    ).map(([name, count]) => {
        const config = deviceConfig[name as keyof typeof deviceConfig];

        return {
            name,
            count,
            value: visitors.length
                ? Math.round((count / visitors.length) * 100)
                : 0,
            icon: config?.icon || Monitor,
            color: config?.color || "bg-gray-500",
            hex: config?.hex || "#64748b",
        };
    });

    // Generate dynamic conic gradient
    let currentPercentage = 0;

    const gradient = devices.map((device) => {
        const start = currentPercentage;
        currentPercentage += (device.count / (visitors.length || 1)) * 100;

        return `${device.hex} ${start}% ${currentPercentage}%`;
    }).join(", ");

    const totalVisitors = visitors.length;

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-slate-900">Devices</h2>
            <p className="mt-1 text-xs text-slate-500">
                Visitors by device category
            </p>

            {/* Dynamic Donut Chart */}
            <div className="mt-7 flex items-center justify-center">
                <div
                    className="relative flex h-40 w-40 items-center justify-center rounded-full"
                    style={{
                        background: totalVisitors
                            ? `conic-gradient(${gradient})`
                            : "#e2e8f0",
                    }}
                >
                    <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                        <span className="text-2xl font-bold text-slate-900">
                            {totalVisitors.toLocaleString("en-IN")}
                        </span>
                        <span className="text-[10px] text-slate-400">
                            Total visitors
                        </span>
                    </div>
                </div>
            </div>

            {/* Device Statistics */}
            <div className="mt-7 space-y-4">
                {devices.map((device) => {
                    const Icon = device.icon;

                    return (
                        <div key={device.name}>
                            <div className="mb-2 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Icon size={15} className="text-slate-400" />
                                    <span className="text-xs font-medium text-slate-600">
                                        {device.name}
                                    </span>
                                    <span className="text-[10px] text-slate-400">
                                        ({device.count.toLocaleString("en-IN")})
                                    </span>
                                </div>

                                <span className="text-xs font-semibold text-slate-800">
                                    {device.value}%
                                </span>
                            </div>

                            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                                <div
                                    className={`h-full rounded-full ${device.color}`}
                                    style={{ width: `${device.value}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DeviceChart;
