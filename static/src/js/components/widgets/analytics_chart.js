/** @odoo-module **/

import { Component, useRef, onMounted, onWillUnmount } from "@odoo/owl";

/**
 * Analytics Chart Widget
 *
 * Displays bar/line charts using Chart.js
 * Features:
 * - Responsive chart rendering
 * - Multiple data series support
 * - Customizable colors
 */

export class AnalyticsChart extends Component {
    static template = "theme_donezo.AnalyticsChart";
    static props = {
        title: { type: String },
        data: { type: Object },
        type: { type: String, optional: true }, // 'bar', 'line', 'doughnut'
    };

    setup() {
        this.chartRef = useRef("chart");
        this.chartInstance = null;

        onMounted(() => {
            this.renderChart();
        });

        onWillUnmount(() => {
            if (this.chartInstance) {
                this.chartInstance.destroy();
            }
        });
    }

    async renderChart() {
        // Load Chart.js from CDN if not available
        if (typeof Chart === "undefined") {
            await this.loadChartJS();
        }

        const ctx = this.chartRef.el;
        if (!ctx) return;

        const chartType = this.props.type || "bar";
        const data = this.props.data || this.getDefaultData();

        this.chartInstance = new Chart(ctx, {
            type: chartType,
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false,
                    },
                },
                scales: chartType !== "doughnut" ? {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: "rgba(0, 0, 0, 0.05)",
                        },
                    },
                    x: {
                        grid: {
                            display: false,
                        },
                    },
                } : {},
            },
        });
    }

    async loadChartJS() {
        return new Promise((resolve, reject) => {
            if (typeof Chart !== "undefined") {
                resolve();
                return;
            }

            const script = document.createElement("script");
            script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js";
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    getDefaultData() {
        return {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "Tasks Completed",
                data: [12, 19, 15, 17, 14, 20, 18],
                backgroundColor: "#2D6A4F",
                borderColor: "#2D6A4F",
                borderWidth: 2,
                borderRadius: 6,
            }],
        };
    }
}
