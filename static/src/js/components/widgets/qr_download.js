/** @odoo-module **/

import { Component } from "@odoo/owl";

/**
 * QR Download Widget
 *
 * Displays QR code for mobile app download with:
 * - QR code image
 * - Description text
 * - App store buttons
 */

export class QRDownloadCard extends Component {
    static template = "theme_donezo.QRDownloadCard";
    static props = {
        title: { type: String },
        qrUrl: { type: String, optional: true },
        description: { type: String, optional: true },
    };

    get qrCodeUrl() {
        // Generate QR code URL using a QR code API
        const url = this.props.qrUrl || window.location.origin;
        return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
    }

    onAppStoreClick() {
        // Handle App Store click
        console.log("App Store clicked");
    }

    onPlayStoreClick() {
        // Handle Play Store click
        console.log("Play Store clicked");
    }
}
