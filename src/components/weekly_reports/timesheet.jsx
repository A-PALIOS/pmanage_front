import { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { addDays, startOfWeek, format, subWeeks, addWeeks } from "date-fns";
import axios from "axios";
import apiBaseUrl from "../../api_config";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function Timesheet() {
    const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
    const [timesheet, setTimesheet] = useState([]);
    const [projects, setProjects] = useState([]);

    // Fetch projects & tasks from API
    useEffect(() => {
        getUserProjects();
    }, []);

    const getUserProjects = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/user-projects/a1b49cb0-483a-416f-826e-194aaf1c652d`, {timeout: 5000});
            const customerData=response.data;
            const filteredProjects = response.data.filter(project => project.tasks.length > 0);
            setProjects(filteredProjects);

            
        } catch (error) {
            console.log("Custom error message: Failed to fetch project-tasks");

            if (error.response && error.response.status === 403) {
                console.log("You are not authorized to view this resource.");
                alert("Access denied! Please contact an administrator.");
            } else {
                console.log("An error occurred:", error.message);
            }
        }
    }

    const addRow = () => {
        setTimesheet([...timesheet, { id: Date.now(), project: null, task: null, hours: {} }]);
    };

    // const updateField = (rowData, field, value) => {
    //     setTimesheet((prev) =>
    //         prev.map((row) => (row.id === rowData.id ? { ...row, [field]: value } : row))
    //     );
    // };
    const updateField = (rowData, field, value) => {
        setTimesheet((prev) =>
            prev.map((row) => {
                if (row.id === rowData.id) {
                    return {
                        ...row,
                        [field]: value,
                        ...(field === "project" && { task: null }), // ✅ Reset task if project changes
                    };
                }
                return row;
            })
        );
    };

    const updateHours = (rowData, day, value) => {
        setTimesheet((prev) =>
            prev.map((row) =>
                row.id === rowData.id ? { ...row, hours: { ...row.hours, [day]: value } } : row
            )
        );
    };

    const goToPreviousWeek = () => {
        setCurrentWeek((prevWeek) => subWeeks(prevWeek, 1));
    };

    const goToNextWeek = () => {
        setCurrentWeek((prevWeek) => addWeeks(prevWeek, 1));
    };

    return (
        <div>
            {/* Week Navigation */}
            <div className="flex justify-between items-center mb-3">
                <Button label="Prev Week" icon="pi pi-chevron-left" onClick={goToPreviousWeek} />
                <h3 className="text-xl">
                    Week of {format(currentWeek, "dd MMM yyyy")}
                    {console.log("day",format(currentWeek, "dd MMM yyyy"))}
                </h3>
                <Button label="Next Week" icon="pi pi-chevron-right" iconPos="right" onClick={goToNextWeek} />
            </div>

            <Button label="Add Row" icon="pi pi-plus" onClick={addRow} className="mb-3" />

            <DataTable value={timesheet} editMode="cell"   style={{ tableLayout: "fixed", overflow: "hidden", width: "100%" }} >
                <Column
                    field="project"
                    header="Project"
                    body={(row) => (
                        <Dropdown
                            value={row.project}
                            options={projects}
                            optionLabel="name"
                            onChange={(e) => updateField(row, "project", e.value)}
                            placeholder="Select Project"
                            style={{ width: "100%" }}
                        />
                    )}
                />
                <Column
                    field="task"
                    header="Task"
                    body={(row) => (
                        <Dropdown
                            value={row.task}
                            options={row.project ? row.project.tasks : []}
                            optionLabel="name"
                            onChange={(e) => updateField(row, "task", e.value)}
                            placeholder="Select Task"
                            style={{ width: "100%" }}
                        />
                    )}
                    // body={(row) => row.task?.name || "-"} 
                />
                <Column
                    key="monday"
                    field={`hours.monday`}
                    header={`monday (${format(addDays(currentWeek, 1), "dd/MM")})`}
                    style={{ width: "200px" }}
                    body={(row) => (
                        <div style={{ width: '10px' }} >
                        <InputNumber
                            value={row.hours["monday"] || 0}
                            min={0}
                            max={24}
                            onChange={(e) => updateHours(row, "monday", e.value)}
                            size={1}
                        />
                        </div>
                    )}
                />
                

                {/* {days.map((day, index) => {
                    const date = format(addDays(currentWeek, index), "dd/MM");
                    return (
                        <Column
                            key={day}
                            field={`hours.${day}`}
                            header={`${day} (${date})`}
                            style={{ width: "200px" }}

                            // editor={(options) => (
                            //     <InputNumber
                            //         value={options.rowData.hours[day] || 0}
                            //         min={0}
                            //         max={24}
                            //         onChange={(e) => updateHours(options.rowData, day, e.value)}
                            //     />
                            // )}
                            body={(row) => (
                                <div style={{ width: '10px' }} >
                                <InputNumber
                                    value={row.hours[day] || 0}
                                    min={0}
                                    max={24}
                                    onChange={(e) => updateHours(row, day, e.value)}
                                    size={1}
                                />
                                </div>
                            )}
                            // body={(row) => row.hours[day] ?? 0}
                        />
                    );
                })} */}
            </DataTable>
        </div>
    );
}
