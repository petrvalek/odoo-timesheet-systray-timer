{
    "name": "Timesheet Systray Timer",
    "version": "19.0.1.0.0",
    "summary": "Live timer in the top navigation bar with task name, click-to-open and stop button",
    "description": """
        Shows a running timesheet timer in the Odoo systray (top navigation bar).
        Requires hr_timesheet_time_control (OCA) to start/stop timers.
        Features: live elapsed time, task name, click to open task, quick stop button,
        responsive design, automatic view refresh on stop.
    """,
    "author": "Petr Válek",
    "website": "https://github.com/petrvalek/odoo-timesheet-systray-timer",
    "category": "Timesheets",
    "depends": ["hr_timesheet", "hr_timesheet_time_control", "web"],
    "assets": {
        "web.assets_backend": [
            "hr_timesheet_systray_timer/static/src/components/timer_systray/**/*",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "auto_install": False,
    "license": "AGPL-3",
}
