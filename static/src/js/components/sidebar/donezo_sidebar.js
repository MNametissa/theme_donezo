/** @odoo-module **/

import { Component, useState } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { registry } from "@web/core/registry";

/**
 * Donezo Sidebar Component
 *
 * Left sidebar navigation component that replaces the default top navbar.
 * Features:
 * - Collapsible sidebar
 * - Menu item rendering from Odoo menu service
 * - User profile section
 * - Mobile responsive with overlay
 */

export class DonezoSidebar extends Component {
    static template = "theme_donezo.Sidebar";
    static props = {};

    setup() {
        this.menuService = useService("menu");
        this.actionService = useService("action");
        this.userService = useService("user");
        this.orm = useService("orm");

        this.state = useState({
            collapsed: false,
            mobileOpen: false,
            activeMenuId: null,
        });

        // Get current user info
        this.currentUser = this.userService.userId;
        this.userName = this.userService.userName;
        this.userInitials = this.getUserInitials(this.userName);
    }

    /**
     * Get user initials from full name
     */
    getUserInitials(name) {
        if (!name) return "U";
        const parts = name.split(" ");
        if (parts.length >= 2) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return name[0].toUpperCase();
    }

    /**
     * Toggle sidebar collapsed state
     */
    toggleCollapse() {
        this.state.collapsed = !this.state.collapsed;
    }

    /**
     * Toggle mobile menu
     */
    toggleMobile() {
        this.state.mobileOpen = !this.state.mobileOpen;
    }

    /**
     * Close mobile menu
     */
    closeMobile() {
        this.state.mobileOpen = false;
    }

    /**
     * Get main menu items
     */
    get menuItems() {
        const menus = this.menuService.getMenuAsTree("root");
        return menus.childrenTree || [];
    }

    /**
     * Navigate to menu action
     */
    onMenuClick(menu) {
        this.state.activeMenuId = menu.id;

        if (menu.actionID) {
            this.actionService.doAction(menu.actionID, {
                clearBreadcrumbs: true,
            });
        }

        // Close mobile menu after navigation
        if (this.state.mobileOpen) {
            this.closeMobile();
        }
    }

    /**
     * Check if menu is active
     */
    isMenuActive(menu) {
        const currentAction = this.actionService.currentController;
        if (!currentAction) return false;

        // Check if menu's action matches current action
        return menu.actionID === currentAction.action?.id ||
               this.state.activeMenuId === menu.id;
    }

    /**
     * Get menu icon class
     */
    getMenuIcon(menu) {
        // Map common Odoo menu xmlids to icons
        const iconMap = {
            // CRM & Sales
            'crm': 'fa-handshake',
            'sale': 'fa-shopping-cart',
            'sales': 'fa-shopping-cart',

            // Invoicing & Accounting
            'account': 'fa-file-invoice-dollar',
            'accounting': 'fa-calculator',
            'invoicing': 'fa-file-invoice',

            // Inventory & Manufacturing
            'stock': 'fa-warehouse',
            'inventory': 'fa-boxes',
            'mrp': 'fa-industry',
            'manufacturing': 'fa-cogs',

            // Purchase
            'purchase': 'fa-shopping-basket',

            // Project & Time Tracking
            'project': 'fa-project-diagram',
            'timesheet': 'fa-clock',

            // HR
            'hr': 'fa-users',
            'employees': 'fa-user-tie',
            'recruitment': 'fa-user-plus',
            'attendance': 'fa-calendar-check',

            // Website & E-commerce
            'website': 'fa-globe',
            'ecommerce': 'fa-store',

            // Settings & Apps
            'settings': 'fa-cog',
            'apps': 'fa-th',

            // Default
            'default': 'fa-circle',
        };

        // Try to match menu name/xmlid to icon
        const menuName = (menu.xmlid || menu.name || '').toLowerCase();

        for (const [key, icon] of Object.entries(iconMap)) {
            if (menuName.includes(key)) {
                return icon;
            }
        }

        return iconMap.default;
    }

    /**
     * Get menu badge (unread count, notifications, etc.)
     */
    getMenuBadge(menu) {
        // This can be extended to show notification counts
        // For now, return null
        return null;
    }

    /**
     * Handle user profile click
     */
    onUserClick() {
        // Open user preferences/profile
        this.actionService.doAction("base.action_res_users_my");
    }

    /**
     * Logout user
     */
    onLogout() {
        window.location = "/web/session/logout?redirect=/web/login";
    }
}

// Register the component
registry.category("main_components").add("DonezoSidebar", {
    Component: DonezoSidebar,
    props: {},
});
