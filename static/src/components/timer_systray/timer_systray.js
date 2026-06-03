import { Component, useState, onMounted, onWillUnmount, useEnv } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { rpc } from "@web/core/network/rpc";
import { useService } from "@web/core/utils/hooks";

class TimesheetSystrayTimer extends Component {
    static template = "hr_timesheet_systray_timer.TimerSystray";
    static props = {};

    setup() {
        this.env = useEnv();
        this.action = useService("action");
        this.state = useState({
            isRunning: false,
            elapsed: 0,
            projectName: "",
            taskName: "",
            timesheetId: null,
            taskId: null,
        });
        this._ticker = null;
        this._poller = null;

        onMounted(() => {
            this._loadStatus();
            this._poller = setInterval(() => this._loadStatus(), 30000);
        });

        onWillUnmount(() => {
            clearInterval(this._ticker);
            clearInterval(this._poller);
        });
    }

    async _loadStatus() {
        const result = await rpc("/timesheet/systray/status");
        if (result.is_running) {
            this.state.isRunning = true;
            this.state.elapsed = result.elapsed;
            this.state.projectName = result.project_name;
            this.state.taskName = result.task_name;
            this.state.timesheetId = result.timesheet_id;
            this.state.taskId = result.task_id;
            if (!this._ticker) {
                this._ticker = setInterval(() => {
                    this.state.elapsed += 1;
                }, 1000);
            }
        } else {
            this.state.isRunning = false;
            clearInterval(this._ticker);
            this._ticker = null;
        }
    }

    formatTime(seconds) {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
    }

    openTask() {
        if (!this.state.taskId) return;
        this.action.doAction({
            type: "ir.actions.act_window",
            res_model: "project.task",
            res_id: this.state.taskId,
            views: [[false, "form"]],
            target: "current",
        });
    }

    async stopTimer() {
        await rpc("/timesheet/systray/stop", { timesheet_id: this.state.timesheetId });
        clearInterval(this._ticker);
        this._ticker = null;
        Object.assign(this.state, {
            isRunning: false,
            elapsed: 0,
            timesheetId: null,
            taskId: null,
        });
        this.env.bus.trigger("CLEAR-CACHES");
    }
}

registry.category("systray").add("timesheet_systray_timer", {
    Component: TimesheetSystrayTimer,
    sequence: 10,
});
