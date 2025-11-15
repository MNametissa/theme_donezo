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
     * Get filtered children (exclude parent and optionally configuration)
     */
    getFilteredChildren(menu) {
        if (!menu.childrenTree) return [];

        return menu.childrenTree.filter(child => {
            // Don't show the parent menu as its own child
            if (child.id === menu.id) return false;

            // Don't show child if it has the same action as parent
            if (child.actionID && menu.actionID && child.actionID === menu.actionID) {
                return false;
            }

            // Optionally filter out Configuration items (uncomment if needed)
            // const childName = (child.name || '').toLowerCase();
            // if (childName.includes('configuration')) return false;

            return true;
        });
    }

    /**
     * Check if menu has children (after filtering)
     */
    hasChildren(menu) {
        return this.getFilteredChildren(menu).length > 0;
    }

    /**
     * Toggle parent menu expansion (called by arrow click only)
     */
    toggleMenuExpansion(menu) {
        // Simply toggle expansion state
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
     * Get menu icon class (FontAwesome 6 Free Solid)
     */
    getMenuIcon(menu) {
        // Map common Odoo menu xmlids/names to FontAwesome 6 icons
        const iconMap = {
            // Dashboard
            'dashboard': 'fa-table-cells-large',
            'board': 'fa-table-cells-large',

            // CRM & Sales
            'crm': 'fa-handshake',
            'sale': 'fa-cart-shopping',
            'sales': 'fa-cart-shopping',

            // Tasks & Calendar
            'task': 'fa-square-check',
            'tasks': 'fa-square-check',
            'calendar': 'fa-calendar-days',

            // Analytics
            'analytic': 'fa-chart-column',
            'analytics': 'fa-chart-column',
            'report': 'fa-chart-line',

            // Team & People
            'team': 'fa-users',
            'hr': 'fa-users',
            'employees': 'fa-user-tie',
            'employee': 'fa-user-tie',

            // Invoicing & Accounting
            'account': 'fa-file-invoice-dollar',
            'accounting': 'fa-calculator',
            'invoicing': 'fa-file-invoice',
            'invoice': 'fa-file-invoice',

            // Inventory & Manufacturing
            'stock': 'fa-warehouse',
            'inventory': 'fa-boxes-stacked',
            'mrp': 'fa-industry',
            'manufacturing': 'fa-gears',

            // Purchase
            'purchase': 'fa-basket-shopping',

            // Project
            'project': 'fa-diagram-project',
            'timesheet': 'fa-clock',

            // Website & E-commerce
            'website': 'fa-globe',
            'ecommerce': 'fa-store',

            // Settings & Apps
            'settings': 'fa-gear',
            'setting': 'fa-gear',
            'apps': 'fa-table-cells',
            'help': 'fa-circle-question',
            'logout': 'fa-right-from-bracket',

            // Email & Communication
            'mail': 'fa-envelope',
            'discuss': 'fa-comments',
            'chat': 'fa-comments',

            // Documents & Files
            'document': 'fa-folder-open',
            'documents': 'fa-folder-open',
            'file': 'fa-file',

            // Fleet & Vehicles
            'fleet': 'fa-car',
            'vehicle': 'fa-car',

            // Point of Sale
            'pos': 'fa-cash-register',
            'point_of_sale': 'fa-cash-register',

            // Marketing
            'marketing': 'fa-bullhorn',
            'social': 'fa-hashtag',

            // Contacts
            'contact': 'fa-address-book',
            'contacts': 'fa-address-book',
            'partner': 'fa-address-book',

            // Common submenu items
            'configuration': 'fa-sliders',
            'config': 'fa-sliders',
            'reporting': 'fa-chart-line',
            'report': 'fa-chart-line',

            // Default
            'default': 'fa-cube',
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
        this.actionService.doAction("base.action_res_users_my");
    }

    /**
     * Handle settings click
     */
    onSettingsClick() {
        this.closeUserDropdown();
        // Navigate to Settings menu (first settings menu found)
        const settingsMenus = this.menuItems.filter(m =>
            (m.name || '').toLowerCase().includes('setting')
        );
        if (settingsMenus.length > 0 && settingsMenus[0].actionID) {
            this.actionService.doAction(settingsMenus[0].actionID);
        }
    }

    /**
     * Logout user
     */
    onLogout() {
        this.closeUserDropdown();
        window.location = "/web/session/logout?redirect=/web/login";
    }
}
