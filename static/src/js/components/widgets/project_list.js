/** @odoo-module **/

import { Component } from "@odoo/owl";

/**
 * Project List Widget
 *
 * Displays a list of projects with:
 * - Project name and status
 * - Progress bar
 * - Task completion stats
 */

export class ProjectList extends Component {
    static template = "theme_donezo.ProjectList";
    static props = {
        title: { type: String },
        projects: { type: Array, optional: true },
    };

    get projectItems() {
        return this.props.projects || this.getDefaultProjects();
    }

    getDefaultProjects() {
        return [
            {
                id: 1,
                name: "Website Redesign",
                status: "active",
                progress: 75,
                tasksCompleted: 15,
                totalTasks: 20,
            },
            {
                id: 2,
                name: "Mobile App Development",
                status: "active",
                progress: 45,
                tasksCompleted: 9,
                totalTasks: 20,
            },
            {
                id: 3,
                name: "Marketing Campaign",
                status: "pending",
                progress: 20,
                tasksCompleted: 2,
                totalTasks: 10,
            },
            {
                id: 4,
                name: "Backend API",
                status: "completed",
                progress: 100,
                tasksCompleted: 25,
                totalTasks: 25,
            },
        ];
    }

    getStatusClass(status) {
        return `donezo-project-status ${status}`;
    }

    getStatusLabel(status) {
        const labels = {
            active: "Active",
            pending: "Pending",
            completed: "Completed",
        };
        return labels[status] || status;
    }
}
