/** @odoo-module **/

import { Component, useState } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { user } from "@web/core/user";
import { session } from "@web/session";

/**
 * Donezo Sidebar Component
 *
 * White sidebar with nested menu support and user dropdown
 * Features:
 * - Nested/collapsible menus
 * - User dropdown with logout/preferences
 * - Download mobile app card
 * - Clean white aesthetic matching reference design
 */

export class DonezoSidebar extends Component {
    static template = "theme_donezo.Sidebar";
    static props = ["*"];

    setup() {
        this.menuService = useService("menu");
        this.actionService = useService("action");

        this.state = useState({
            collapsed: false,
            mobileOpen: false,
            activeMenuId: null,
            expandedMenus: {}, // Track which parent menus are expanded
            userDropdownOpen: false,
        });

        // Get current user info from session/user objects
        this.currentUser = user.userId || session.uid;
        this.userName = user.name || session.name || "User";
        this.userEmail = session.email || user.email || "";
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
     * Get main menu items with children
     */
    get menuItems() {
        const menus = this.menuService.getMenuAsTree("root");
        return menus.childrenTree || [];
    }

    /**
     * Check if menu has children
     */
    hasChildren(menu) {
        return menu.children && menu.children.length > 0;
    }

    /**
     * Toggle parent menu expansion
     */
    toggleMenuExpansion(menu) {
        if (!this.hasChildren(menu)) {
            // If no children, navigate directly
            this.onMenuClick(menu);
            return;
        }

        // Toggle expansion
        this.state.expandedMenus[menu.id] = !this.state.expandedMenus[menu.id];
    }

    /**
     * Check if menu is expanded
     */
    isMenuExpanded(menu) {
        return !!this.state.expandedMenus[menu.id];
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
        // Map common Odoo menu xmlids/names to icons
        const iconMap = {
            // Dashboard
            'dashboard': 'fa-th-large',
            'board': 'fa-th-large',

            // CRM & Sales
            'crm': 'fa-handshake',
            'sale': 'fa-shopping-cart',
            'sales': 'fa-shopping-cart',

            // Tasks & Calendar
            'task': 'fa-check-square',
            'tasks': 'fa-check-square',
            'calendar': 'fa-calendar',

            // Analytics
            'analytic': 'fa-chart-bar',
            'analytics': 'fa-chart-bar',
            'report': 'fa-chart-line',

            // Team & People
            'team': 'fa-users',
            'hr': 'fa-users',
            'employees': 'fa-user-tie',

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

            // Project
            'project': 'fa-project-diagram',
            'timesheet': 'fa-clock',

            // Website & E-commerce
            'website': 'fa-globe',
            'ecommerce': 'fa-store',

            // Settings & Apps
            'settings': 'fa-cog',
            'setting': 'fa-cog',
            'apps': 'fa-th',
            'help': 'fa-question-circle',
            'logout': 'fa-sign-out-alt',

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
     * Get menu badge count (for tasks, notifications, etc.)
     */
    getMenuBadge(menu) {
        // Check if this is the Tasks menu - show badge like in reference
        const menuName = (menu.xmlid || menu.name || '').toLowerCase();

        if (menuName.includes('task')) {
            // Could fetch actual task count from service/ORM
            // For now, return a placeholder that matches the reference design
            return '68';
        }

        // Could be extended to show other notification counts
        return null;
    }

    /**
     * Toggle user dropdown
     */
    toggleUserDropdown() {
        this.state.userDropdownOpen = !this.state.userDropdownOpen;
    }

    /**
     * Close user dropdown
     */
    closeUserDropdown() {
        this.state.userDropdownOpen = false;
    }

    /**
     * Handle user profile click
     */
    onMyProfileClick() {
        this.closeUserDropdown();
        this.actionService.doAction("base.action_res_users_my");
    }

    /**
     * Handle preferences click
     */
    onPreferencesClick() {
        this.closeUserDropdown();
        this.actionService.doAction({
            type: 'ir.actions.client',
            tag: 'res_config_settings',
        });
    }

    /**
     * Handle settings click
     */
    onSettingsClick() {
        this.closeUserDropdown();
        this.actionService.doAction("base.action_res_config_settings");
    }

    /**
     * Logout user
     */
    onLogout() {
        this.closeUserDropdown();
        window.location = "/web/session/logout?redirect=/web/login";
    }

    /**
     * Download mobile app
     */
    onDownloadApp() {
        // Placeholder - could link to app store or show QR code
        console.log("Download mobile app clicked");
    }
}
