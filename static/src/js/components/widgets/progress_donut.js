/** @odoo-module **/

import { Component, useRef, onMounted, onWillUnmount } from "@odoo/owl";

/**
 * Progress Donut Widget
 *
 * Displays circular progress indicator with:
 * - Donut chart visualization
 * - Center percentage display
 * - Label and description
 */

export class ProgressDonut extends Component {
    static template = "theme_donezo.ProgressDonut";
    static props = {
        title: { type: String },
        percentage: { type: Number },
        label: { type: String, optional: true },
        color: { type: String, optional: true },
    };

    setup() {
        this.chartRef = useRef("donutChart");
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

        const percentage = this.props.percentage || 0;
        const remaining = 100 - percentage;
        const color = this.props.color || "#2D6A4F";

        this.chartInstance = new Chart(ctx, {
            type: "doughnut",
            data: {
                datasets: [{
                    data: [percentage, remaining],
                    backgroundColor: [color, "#E9ECEF"],
                    borderWidth: 0,
                }],
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                cutout: "75%",
                plugins: {
                    legend: {
                        display: false,
                    },
                    tooltip: {
                        enabled: false,
                    },
                },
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
}
