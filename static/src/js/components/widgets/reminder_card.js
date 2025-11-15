/** @odoo-module **/

import { Component } from "@odoo/owl";

/**
 * Reminder Card Widget
 *
 * Displays upcoming reminders/events with:
 * - Event icon
 * - Title and description
 * - Time/date display
 */

export class ReminderCard extends Component {
    static template = "theme_donezo.ReminderCard";
    static props = {
        title: { type: String },
        reminders: { type: Array, optional: true },
    };

    get reminderItems() {
        return this.props.reminders || this.getDefaultReminders();
    }

    getDefaultReminders() {
        return [
            {
                id: 1,
                title: "Team Meeting",
                time: "Today, 2:00 PM",
                icon: "fa-users",
            },
            {
                id: 2,
                title: "Project Deadline",
                time: "Tomorrow, 5:00 PM",
                icon: "fa-flag",
            },
            {
                id: 3,
                title: "Client Call",
                time: "Friday, 10:00 AM",
                icon: "fa-phone",
            },
        ];
    }
}
