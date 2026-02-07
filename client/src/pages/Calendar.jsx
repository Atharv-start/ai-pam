import React from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";

function Calendar() {
  return (
    <DashboardLayout>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin]}
        initialView="dayGridMonth"
        height="85vh"
        events={[
          { title: "Team Sync", date: "2026-01-22" },
          { title: "Client Call", date: "2026-01-24" },
          { title: "Demo Review", date: "2026-01-26" },
        ]}
      />
    </DashboardLayout>
  );
}

export default Calendar;
