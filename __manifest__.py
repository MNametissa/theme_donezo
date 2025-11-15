# -*- coding: utf-8 -*-
{
    'name': 'Donezo Theme',
    'version': '18.0.1.0.0',
    'category': 'Themes/Backend',
    'summary': 'Modern green project management theme for Odoo 18',
    'description': """
        Donezo Theme
        ============

        A modern, clean backend theme featuring:
        - Left sidebar navigation with dark green palette
        - Card-based dashboard with analytics widgets
        - Custom OWL components for metrics and charts
        - Clean sans-serif typography
        - Professional project management aesthetic

        Compatible with Odoo 18.0
    """,
    'author': 'MNametissa',
    'website': '',
    'license': 'LGPL-3',
    'depends': ['base', 'web'],
    'data': [
        'security/ir.model.access.csv',
        'views/webclient_templates.xml',
    ],
    'assets': {
        'web.assets_backend': [
            # SCSS - Load variables first, then components
            'theme_donezo/static/src/scss/donezo_variables.scss',
            'theme_donezo/static/src/scss/donezo_layout.scss',
            'theme_donezo/static/src/scss/donezo_sidebar.scss',
            'theme_donezo/static/src/scss/donezo_components.scss',
            'theme_donezo/static/src/scss/donezo_widgets.scss',
            'theme_donezo/static/src/scss/donezo_views.scss',
            'theme_donezo/static/src/scss/donezo_overrides.scss',  # Override native Odoo UI

            # JavaScript - Core components
            'theme_donezo/static/src/js/donezo_webclient.js',
            'theme_donezo/static/src/js/components/sidebar/donezo_sidebar.js',

            # JavaScript - Dashboard widgets
            'theme_donezo/static/src/js/components/widgets/metric_card.js',
            'theme_donezo/static/src/js/components/widgets/analytics_chart.js',
            'theme_donezo/static/src/js/components/widgets/team_list.js',
            'theme_donezo/static/src/js/components/widgets/progress_donut.js',
            'theme_donezo/static/src/js/components/widgets/time_tracker.js',
            'theme_donezo/static/src/js/components/widgets/project_list.js',
            'theme_donezo/static/src/js/components/widgets/reminder_card.js',
            'theme_donezo/static/src/js/components/widgets/qr_download.js',

            # XML Templates
            'theme_donezo/static/src/xml/webclient_patch.xml',
            'theme_donezo/static/src/xml/sidebar_templates.xml',
            'theme_donezo/static/src/xml/widget_templates.xml',
        ],
        'web.assets_frontend': [
            # Login page and frontend styling
            'theme_donezo/static/src/scss/donezo_variables.scss',
            'theme_donezo/static/src/scss/donezo_overrides.scss',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
}
