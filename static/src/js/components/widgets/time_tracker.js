/** @odoo-module **/

import { Component, useState } from "@odoo/owl";

/**
 * Time Tracker Widget
 *
 * Digital timer for time tracking with:
 * - Start/Stop/Reset functionality
 * - Digital display (HH:MM:SS)
 * - Current task display
 */

export class TimeTracker extends Component {
    static template = "theme_donezo.TimeTracker";
    static props = {
        title: { type: String },
        task: { type: String, optional: true },
    };

    setup() {
        this.state = useState({
            seconds: 0,
            isRunning: false,
        });

        this.intervalId = null;
    }

    get formattedTime() {
        const hours = Math.floor(this.state.seconds / 3600);
        const minutes = Math.floor((this.state.seconds % 3600) / 60);
        const seconds = this.state.seconds % 60;

        return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
    }

    pad(num) {
        return num.toString().padStart(2, "0");
    }

    startTimer() {
        if (this.state.isRunning) return;

        this.state.isRunning = true;
        this.intervalId = setInterval(() => {
            this.state.seconds++;
        }, 1000);
    }

    stopTimer() {
        if (!this.state.isRunning) return;

        this.state.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    resetTimer() {
        this.stopTimer();
        this.state.seconds = 0;
    }
}
