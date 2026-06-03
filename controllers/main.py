from datetime import datetime
from odoo import http
from odoo.http import request


class TimesheetSystrayController(http.Controller):

    @http.route("/timesheet/systray/status", type="json", auth="user")
    def get_timer_status(self):
        Timesheet = request.env["account.analytic.line"]
        running = Timesheet.search(Timesheet._running_domain(), limit=1)
        if not running:
            return {"is_running": False}
        elapsed = 0
        if running.date_time:
            elapsed = int((datetime.utcnow() - running.date_time.replace(tzinfo=None)).total_seconds())
        return {
            "is_running": True,
            "timesheet_id": running.id,
            "elapsed": max(0, elapsed),
            "project_name": running.project_id.name or "",
            "task_name": running.task_id.name or "",
            "task_id": running.task_id.id or False,
        }

    @http.route("/timesheet/systray/stop", type="json", auth="user")
    def stop_timer(self, timesheet_id):
        timesheet = request.env["account.analytic.line"].browse(timesheet_id)
        if timesheet.exists() and timesheet.user_id == request.env.user:
            timesheet.button_end_work()
        return {"success": True}
