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

// Patch WebClient to add DonezoSidebar component
patch(WebClient, {
    components: {
        ...WebClient.components,
        DonezoSidebar,
    },
});
