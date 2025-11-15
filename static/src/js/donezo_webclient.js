/** @odoo-module **/

import { WebClient } from "@web/webclient/webclient";
import { patch } from "@web/core/utils/patch";
import { DonezoSidebar } from "./components/sidebar/donezo_sidebar";

/**
 * Donezo WebClient Patch
 *
 * Patches the main WebClient component to inject the Donezo sidebar
 * and modify the layout structure to support left sidebar navigation.
 */

patch(WebClient.prototype, {
    setup() {
        super.setup(...arguments);
        this.DonezoSidebar = DonezoSidebar;
    },
});

// Patch WebClient template
patch(WebClient, {
    components: {
        ...WebClient.components,
        DonezoSidebar,
    },
});
