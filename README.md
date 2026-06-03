# Timesheet Systray Timer for Odoo 19

Shows a running timesheet timer directly in the top navigation bar with project/task info and a quick stop button.

![Timer in systray](static/description/banner.png)

## Features

- Live timer display in the systray (top navigation bar)
- Shows current task name below the timer
- Click on the timer to open the active task directly
- Stop button always visible — one click to stop
- Automatically refreshes project/task kanban views on stop
- Responsive — hides task name on smaller screens
- Polls every 30 seconds to sync state across browser tabs

## Requirements

- Odoo 19.0 Community or Enterprise
- [hr_timesheet_time_control](https://github.com/OCA/timesheet/tree/19.0/hr_timesheet_time_control) (OCA)

## Installation

1. Copy `hr_timesheet_systray_timer` into your Odoo addons directory
2. Restart Odoo
3. Go to **Settings → Apps → Update Apps List**
4. Search for `Timesheet Systray Timer` and install

## Usage

1. Start a timer via **Timesheets** or the Start button on a task (provided by `hr_timesheet_time_control`)
2. The timer appears in the top navigation bar
3. Click the timer/task name to open the active task
4. Click **⏹** to stop

## License

AGPL-3.0
