/** @odoo-module **/

import { Component } from "@odoo/owl";

/**
 * Metric Card Widget
 *
 * Displays a single metric/KPI with:
 * - Large value display
 * - Label/description
 * - Change indicator (positive/negative/neutral)
 * - Optional icon
 */

export class MetricCard extends Component {
    static template = "theme_donezo.MetricCard";
    static props = {
        title: { type: String },
        value: { type: [String, Number] },
        change: { type: Number, optional: true },
        changeLabel: { type: String, optional: true },
        icon: { type: String, optional: true },
        color: { type: String, optional: true },
    };

    get changeType() {
        if (!this.props.change) return "neutral";
        return this.props.change > 0 ? "positive" : "negative";
    }

    get changeIcon() {
        if (!this.props.change) return "fa-minus";
        return this.props.change > 0 ? "fa-arrow-up" : "fa-arrow-down";
    }

    get formattedChange() {
        if (!this.props.change) return "0%";
        const sign = this.props.change > 0 ? "+" : "";
        return `${sign}${this.props.change}%`;
    }
}
