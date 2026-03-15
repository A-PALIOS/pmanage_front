import React from "react";
import { Button } from "primereact/button";

const ExportTimesheetsCSV = ({ timesheets }) => {
  const exportToCSV = () => {
    if (!timesheets || timesheets.length === 0) return;

    const headers = ["Date", "User", "Project", "Task", "Hours"];

    const rows = timesheets.map((t) => [
      new Date(t.date).toLocaleDateString("en-GB"),
      t.user?.name || "",
      t.project?.name || "",
      t.task?.name || "",
      t.hours || "",
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "timesheets.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Button
      label="Export CSV"
      icon="pi pi-download"
      onClick={exportToCSV}
      disabled={!timesheets || timesheets.length === 0}
      outlined
    />
  );
};

export default ExportTimesheetsCSV;
