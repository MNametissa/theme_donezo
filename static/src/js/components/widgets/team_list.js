/** @odoo-module **/

import { Component } from "@odoo/owl";

/**
 * Team List Widget
 *
 * Displays a list of team members with:
 * - Avatar/initials
 * - Name and role
 * - Online status indicator
 */

export class TeamList extends Component {
    static template = "theme_donezo.TeamList";
    static props = {
        title: { type: String },
        members: { type: Array, optional: true },
    };

    get teamMembers() {
        return this.props.members || this.getDefaultMembers();
    }

    getDefaultMembers() {
        return [
            {
                id: 1,
                name: "Sarah Johnson",
                role: "Project Manager",
                initials: "SJ",
                status: "online",
                avatar: null,
            },
            {
                id: 2,
                name: "Mike Chen",
                role: "Developer",
                initials: "MC",
                status: "online",
                avatar: null,
            },
            {
                id: 3,
                name: "Emma Davis",
                role: "Designer",
                initials: "ED",
                status: "busy",
                avatar: null,
            },
            {
                id: 4,
                name: "James Wilson",
                role: "QA Engineer",
                initials: "JW",
                status: "offline",
                avatar: null,
            },
        ];
    }

    getStatusClass(status) {
        return `donezo-member-status ${status}`;
    }
}
