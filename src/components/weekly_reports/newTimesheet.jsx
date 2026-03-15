import { useState, useEffect,useRef,useContext } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { addDays, startOfWeek, format, subWeeks, addWeeks 
  ,isToday ,differenceInCalendarWeeks ,differenceInCalendarMonths 
  ,add ,getTime ,startOfMonth ,subMonths ,isAfter ,isSameDay,
  isSameMonth} from "date-fns";
import axios from "axios";
import apiBaseUrl from "../../api_config";
import { useSelector } from "react-redux";
import { Toast } from "primereact/toast";
// import { UuidContext } from "../../pages/weekly_reports";
import "../../../css/report.css";
import { Checkbox } from "primereact/checkbox";
import { useLayoutEffect } from "react";
import UuidContext from "../UuidContext";

import { useMemo } from "react";
import { ColumnGroup } from "primereact/columngroup";
import { Row as PRRow} from "primereact/row";

import { Dialog } from "primereact/dialog";
import { InputTextarea } from "primereact/inputtextarea";

export default function newTimesheet() {
    //const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
    // const [timesheet, setTimesheet] = useState([]);
    const [projects, setProjects] = useState([]);
    const [user_id,setUserId]=useState("");
    //const [uuid,setUUID]=useState("");
    const [users,setUsers]=useState(null);

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];


    const [weeklyData, setWeeklyData] = useState([]);
    const {user} =useSelector((state)=>state.auth)
    const toast = useRef(null);

    const { uuid } = useContext(UuidContext);
    const {currentWeek,setCurrentWeek}=useContext(UuidContext);
    const {allProjectTasks} = useContext(UuidContext);
    const [showRows,setShowRows]=useState(true);


    const [rules,setRules]=useState(null);
    const [Monday,setMonday]=useState(true);
    const [Tuesday,setTuesday]=useState(true);
    const [Wednsday,setWednsday]=useState(true);
    const [Thursday,setThursday]=useState(true);
    const [Friday,setFriday]=useState(true);
    const [Saturday,setSaturday]=useState(true);
    const [Sunday,setSunday]=useState(true);

    const [showDescriptionIcons, setShowDescriptionIcons] = useState(false);
    
    const toggleRows = () => {
        setShowRows((prev) => !prev); // Toggle visibility
    };
    
    ///IF ROLE EQUALS USER, USE USER UUID OTHERWISE CHOOSE A UUID
    // useEffect(() => {
    //     if (user.role === "user") {
    //         setUUID(user.uuid);
    //     } else {
    //         // setUUID("a1b49cb0-483a-416f-826e-194aaf1c652d");
    //         getUsers();
    //     }
    // }, [user]);

    ///
    // descriptions ανά κελί: key = `${project_id}-${task_id}-${yyyy-MM-dd}`
    const [cellDescriptions, setCellDescriptions] = useState({});

    // modal state
    const [tableVersion, setTableVersion] = useState(0);
    const [descModal, setDescModal] = useState({
      visible: false,
      key: null,
      day: null,
      date: null,
    });

    const dateStrForIndex = (index) => format(addDays(currentWeek, index), "yyyy-MM-dd");
    const makeCellKey = (project_id, task_id, dateStr) => `${project_id}-${task_id}-${dateStr}`;

    const openDescModal = (rowData, day, index) => {
      const dateStr = dateStrForIndex(index);
      const key = makeCellKey(rowData.project_id, rowData.task_id, dateStr);
      //
      const hours = Number(rowData[day]) || 0 ;

      setDescModal({ 
        visible: true, 
        key, 
        day, 
        date: dateStr, 
        //
        project_id: rowData.project_id,
        task_id: rowData.task_id,
        hours,
      });
    };

    const closeDescModal = () => {
      setDescModal((p) => ({ ...p, visible: false }));
    };

    //
    const [magicLoading, setMagicLoading] = useState(false);

    const generateDescription = async () => {
      try {
        setMagicLoading(true);
    
        const payload = {
          project_id: descModal.project_id,
          task_id: descModal.task_id,
          date: descModal.date,
          hours: descModal.hours,
        };
    
        const res = await axios.post(`${apiBaseUrl}/magic-button`, payload, { timeout: 15000 });
    
        const generated = (res.data?.description || "").trim();
        if (!generated) {
          toast.current.show({ severity: "warn", summary: "AI", detail: "No description returned." });
          return;
        }
    
        setCellDescriptions((prev) => ({ ...prev, [descModal.key]: generated }));
    
      
        setTableVersion((v) => v + 1);
    
      } catch (err) {
        toast.current.show({ severity: "error", summary: "AI", detail: "Failed to generate description." });
        console.log(err);
      } finally {
        setMagicLoading(false);
      }
    };

    ///

    //FETCH DATA FROM API'S
    useEffect(() => {
        if(uuid){
            getUserProjects();
            setWeeklyData([])
            getTimesheetsWeekly();
            getUsers();
            getRules();
        }
        
        
    }, [currentWeek,uuid,showRows,showDescriptionIcons]);

    useEffect(() => {
      // if(rules){
      //   getLockedDays();
      // }
      if (rules && typeof rules === "object" && rules.time_limit_type) {
        getLockedDays();
      }
      
      
  }, [currentWeek,rules]);

  useEffect(() => {
    setTableVersion(v => v + 1);
  }, [Monday, Tuesday, Wednsday, Thursday, Friday, Saturday, Sunday]);

    
    ///GET PROJECTS USERS IS ASSIGNED (& FILTER THOSE WITH NO TASKS)
    const getUserProjects = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/user-projects/${uuid}`, {timeout: 5000});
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
    ////GET TIMESHEETS BY UUID FOR A WEEK
    const getTimesheetsWeekly = async()=>{
        try {
            const formattedWeek = format(currentWeek, "yyyy-MM-dd");

            const response = await axios.get(`${apiBaseUrl}/timesheets/${uuid}/${formattedWeek}`, {timeout: 5000});
           // console.log("user id",response.data)
            setUserId(response.data[0]?.user_id)
            // setTimesheet(response.data);
            processTimesheet(response.data);
            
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
    ///REQUEST USERS FROM SERVER AND SET CONST
    const getUsers = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/users`, {timeout: 5000});
            const userData=response.data;
            setUsers(response.data);


            
        } catch (error) {
            console.log("Custom error message: Failed to fetch customers");

            if (error.response && error.response.status === 403) {
                console.log("You are not authorized to view this resource.");
                alert("Access denied! Please contact an administrator.");
            } else {
                console.log("An error occurred:", error.message);
            }
        }
        
    }
    const getRules = async()=>{
      try {
        const response = await axios.get(`${apiBaseUrl}/rules`, {timeout: 5000,});
        // const userData = response.data;
        console.log("RULES RAW:", response.data);
        setRules(response.data);
        // console.log(response.data);
      } catch (error) {
        console.log("Custom error message: Failed to fetch rules list");

        if (error.response && error.response.status === 403) {
          console.log("You are not authorized to view this resource.");
          alert("Access denied! Please contact an administrator.");
        } else {
          console.log("An error occurred:", error.message);
        }
      }
    }

    // RULES LOGIC
    const getLockedDays = ()=>{
      const thisWeek= startOfWeek(new Date(), { weekStartsOn: 1 });

      const viewedWeekDays = Array.from({length:7},(_,i)=> addDays(currentWeek,i));
      // console.log("Diff: ",currentWeek.getTime()===thisWeek.getTime());
      // console.log("curr: ",currentWeek)
      // console.log("this: ",thisWeek)
      // console.log("allowed",differenceInCalendarWeeks(thisWeek,currentWeek))
      console.log("getLockedDays called. rules=", rules, "role=", user.role, "currentWeek=", currentWeek);

      //ALLOW IF ADMIN OR IF MANAGER (WHEN ALLOWED FROM RULES)
      if (user.role ==="admin" || (user.role ==="manager" && rules.manager_can_override)){
        setMonday(false);
        setTuesday(false);
        setWednsday(false);
        setThursday(false);
        setFriday(false);
        setSaturday(false);
        setSunday(false);
        return;
      }
      
      //ALLOW IF WEEK VIEWED IS THE CURRENT WEEK
      if(rules.always_allow_current_week && currentWeek.getTime()===thisWeek.getTime()){
        setMonday(false);
        setTuesday(false);
        setWednsday(false);
        setThursday(false);
        setFriday(false);
        setSaturday(false);
        setSunday(false);
        return;
      }
      //IF LOCKDOWN IS WEEKLY
      if(rules.time_limit_type ==="week"){
        const diffWeeks = differenceInCalendarWeeks(thisWeek,currentWeek);

        const allowed = ( (diffWeeks>0) && (diffWeeks<rules.time_limit_value) );
        
          setMonday(!allowed);
          setTuesday(!allowed);
          setWednsday(!allowed);
          setThursday(!allowed);
          setFriday(!allowed);
          setSaturday(!allowed);
          setSunday(!allowed);
          return;
      }
      // IF LOCKDOWN IS MONTHLY
      // if(rules.time_limit_type === "month"){

      //   const diffMonths = differenceInCalendarMonths(thisWeek,currentWeek);

      //   if(diffMonths >= rules.time_limit_value){
      //     setMonday(true);
      //     setTuesday(true);
      //     setWednsday(true);
      //     setThursday(true);
      //     setFriday(true);
      //     setSaturday(true);
      //     setSunday(true);
      //     return;
      //   }

      //   // const allowedStartDate = startOfMonth(subMonths(thisWeek, rules.time_limit_value - 1));


      //   viewedWeekDays.forEach((day,i)=>{

      //     const dayMonthDiff = differenceInCalendarMonths(thisWeek,day);
      //     const dayAllowed = ( (dayMonthDiff>=0) && (dayMonthDiff < rules.time_limit_value) );

      //     if(i==0){
      //     setMonday(!dayAllowed);
      //     }
      //     if(i==1){
      //     setTuesday(!dayAllowed);
      //     }
      //     if(i==2){
      //     setWednsday(!dayAllowed);
      //     }
      //     if(i==3){
      //     setThursday(!dayAllowed);
      //     }
      //     if(i==4){
      //     setFriday(!dayAllowed);
      //     }
      //     if(i==5){
      //     setSaturday(!dayAllowed);
      //     }
      //     if(i==6){
      //     setSunday(!dayAllowed);
      //     }

        //   const dayAllowed = isAfter(day, allowedStartDate) || isSameDay(day, allowedStartDate);

        //   if(i === 0) setMonday(!dayAllowed);
        //   if(i === 1) setTuesday(!dayAllowed);
        //   if(i === 2) setWednsday(!dayAllowed);
        //   if(i === 3) setThursday(!dayAllowed);
        //   if(i === 4) setFriday(!dayAllowed);
        //   if(i === 5) setSaturday(!dayAllowed);
        //   if(i === 6) setSunday(!dayAllowed);
          
      //   });
      //   return;
      // }

      // setMonday(true);
      // setTuesday(true);
      // setWednsday(true);
      // setThursday(true);
      // setFriday(true);
      // setSaturday(true);
      // setSunday(true);
      if (rules.time_limit_type === "month") {

        const allowedStartMonth  = startOfMonth(subMonths(thisWeek, rules.time_limit_value - 1));
      
        viewedWeekDays.forEach((day, i) => {
          const dayAllowed = isAfter(day, allowedStartMonth) || isSameMonth(day, allowedStartMonth);
          console.log(" day ",day);
          // console.log(" is after ",isAfter(day, allowedStartMonth))
          // console.log(" or ", isSameMonth(day, allowedStartMonth))
          // console.log("day allowed",dayAllowed);
          if (i === 0) setMonday(!dayAllowed);
          if (i === 1) setTuesday(!dayAllowed);
          if (i === 2) setWednsday(!dayAllowed);
          if (i === 3) setThursday(!dayAllowed);
          if (i === 4) setFriday(!dayAllowed);
          if (i === 5) setSaturday(!dayAllowed);
          if (i === 6) setSunday(!dayAllowed);
        });

      
        return;
      }
      console.log("LOCK STATE:", { Monday, Tuesday, Wednsday, Thursday, Friday, Saturday, Sunday });
    }

    // const processTimesheet = (data) => {
    //     let groupedData = {};

    //     data.forEach((entry) => {
    //         const key = `${entry.project_id}-${entry.task_id}`;
    //         const dayOfWeek = format(new Date(entry.date), "EEEE");

    //         if (!groupedData[key]) {
    //             groupedData[key] = {
    //                 user_id:entry.user_id,
    //                 project_id: entry.project_id,
    //                 task_id: entry.task_id,
    //                 timesheetIds: {}, 
    //                 Monday: 0, Tuesday: 0, Wednesday: 0, Thursday: 0,
    //                 Friday: 0, Saturday: 0, Sunday: 0,
    //             };
    //         }

    //         groupedData[key][dayOfWeek] = parseFloat(entry.hours);
    //         groupedData[key].timesheetIds[dayOfWeek] = entry.id;
    //     });

    //     setWeeklyData(Object.values(groupedData));
    // };
    const processTimesheet = (data) => {
      let groupedData = {};
      const descMap = {};
    
      data.forEach((entry) => {
        const key = `${entry.project_id}-${entry.task_id}`;
        const dayOfWeek = format(new Date(entry.date), "EEEE");
        const dateStr = format(new Date(entry.date), "yyyy-MM-dd");
    
        if (!groupedData[key]) {
          groupedData[key] = {
            user_id: entry.user_id,
            project_id: entry.project_id,
            task_id: entry.task_id,
            timesheetIds: {},
            Monday: 0, Tuesday: 0, Wednesday: 0, Thursday: 0,
            Friday: 0, Saturday: 0, Sunday: 0,
          };
        }
    
        groupedData[key][dayOfWeek] = parseFloat(entry.hours);
        groupedData[key].timesheetIds[dayOfWeek] = entry.id;
    
        // κρατάμε description για αυτό το κελί (μόνο όταν hours > 0)
        if (Number(entry.hours) > 0) {
          const cellKey = makeCellKey(entry.project_id, entry.task_id, dateStr);
          descMap[cellKey] = entry.description ?? "";
        }
      });
    
      setWeeklyData(Object.values(groupedData));
      setCellDescriptions(descMap);
    };
    ////HANDLE EDIT DAY VALUE LOGIC
    // const handleEdit = (rowData, day, newValue) => {
    //     const updatedData = weeklyData.map(item =>
    //         item.project_id === rowData.project_id && item.task_id === rowData.task_id
    //             ? { ...item, [day]: newValue ?? 0}
    //             : item
    //     );
    //     setWeeklyData(updatedData);
    // };
    const handleEdit = (rowData, day, newValue) => {
      const updatedData = weeklyData.map(item =>
        item.project_id === rowData.project_id && item.task_id === rowData.task_id
          ? { ...item, [day]: newValue ?? 0 }
          : item
      );
      setWeeklyData(updatedData);
    
      const dayIndex = days.indexOf(day);
      if (dayIndex !== -1 && rowData.project_id && rowData.task_id) {
        const dateStr = dateStrForIndex(dayIndex);
        const key = makeCellKey(rowData.project_id, rowData.task_id, dateStr);
    
        if ((Number(newValue) || 0) <= 0) {
          setCellDescriptions((prev) => {
            const copy = { ...prev };
            delete copy[key];
            return copy;
          });
        }
      }
    };

    //////////////LOGIC WHEN I CHANGE PROJECT
    const handleProjectChange = (rowData, newProjectId) => {
        const selectedProject = projects.find(p => p.id === newProjectId);

        const availableTasks = selectedProject.tasks.filter(task => 
            !weeklyData.some(row => row.project_id === newProjectId && row.task_id === task.id)
        );
        
        setWeeklyData(prevData =>
            prevData.map(item =>
                item.project_id === rowData.project_id && item.task_id === rowData.task_id
                    ? { 
                        ...item, 
                        project_id: newProjectId, 
                        // task_id: selectedProject?.tasks[0]?.id || null 
                        task_id:availableTasks.length === 1 ? availableTasks[0].id : null
                    }
                    : item
            )
        );
    };
    /////LOGIC WHEN I CHANGE TASK
    const handleTaskChange = (rowData, newTaskId) => {
        setWeeklyData(prevData =>
            prevData.map(item =>
                item.project_id === rowData.project_id && item.task_id === rowData.task_id
                    ? { 
                        ...item, 
                        task_id: newTaskId, 
                    }
                    : item
            )
        );
    };
    ///////////ADD EMPTY ROW

    const addRow = () => {
        setWeeklyData([...weeklyData, { user_id: user_id, project_id: null,task_id: null,timesheetIds: {},Monday: 0,Tuesday: 0,Wednesday: 0,Thursday: 0,Friday: 0,Saturday: 0,Sunday: 0, }]);
    };

    ///SAVE CHANGES
    const saveChanges = async () => {
        const requestData = [];

        if (!isValidDescriptions) {
          toast.current.show({
            severity: "error",
            summary: "Missing descriptions",
            detail: "Fill description for all entries with hours > 0 (click !).",
          });
          return;
        }
        
        weeklyData.forEach(row => {
            days.forEach((day, index) => {
                const hours = row[day];
                const date = format(addDays(currentWeek, index), "yyyy-MM-dd");

                // requestData.push({
                //     user_id: row.user_id,
                //     project_id: row.project_id,
                //     task_id: row.task_id,
                //     date,
                //     hours,
                // });
                const key = (row.project_id && row.task_id) ? makeCellKey(row.project_id, row.task_id, date) : null;

                requestData.push({
                  user_id: row.user_id,
                  project_id: row.project_id,
                  task_id: row.task_id,
                  date,
                  hours,
                  description: key ? (cellDescriptions[key] || "") : null,
                });
            });
        });
        //console.log(requestData)

        try {
            await axios.post(`${apiBaseUrl}/timesheets/bulk-update/${uuid}`, requestData);
            //alert("Timesheet updated successfully!");
            toast.current.show({ severity: 'success', summary: 'Info', detail: 'Timesheet updated successfully!' });
            if(uuid){
                getTimesheetsWeekly();
            }
        } catch (error) {
            toast.current.show({ severity: 'danger', summary: 'Info', detail: 'Failed to update timesheet' });
            console.log("Failed to update timesheet:", error.message);
        }
    };

    const today = new Date();
    const todayString = format(today, 'yyyy-MM-dd');

    const getDayDateInCurrentWeek = (day) => {
        const dayIndex = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].indexOf(day);
        return addDays(currentWeek, dayIndex); 
    };

    const isDayToday = (day) => {
        const dayDate = getDayDateInCurrentWeek(day); 
        return isToday(dayDate); 
    };

    const getColumnClass = (day) => {
        return isDayToday(day) ? 'today-column' : '';
    };


    ///FOOTER CHECK HOURS PER DAY DOESNT EXCEED 24H
    //ADD
    const dayTotals = useMemo(() => {
        const totals = {};
        days.forEach(d => totals[d] = 0);
        weeklyData.forEach(row => {
          days.forEach(d => {
            const v = Number(row[d]) || 0;
            totals[d] += v;
          });
        });
        return totals;
      }, [weeklyData]);
      //CHECK
      const overLimitDays = useMemo(
        () => days.filter(d => dayTotals[d] > 24),
        [dayTotals]
      );
      
    const isValidWeek = overLimitDays.length === 0;

    ////
    const missingDescriptions = useMemo(() => {
      const missing = [];
    
      weeklyData.forEach((row) => {
        if (!row.project_id || !row.task_id) return;
    
        days.forEach((day, index) => {
          const hours = Number(row[day]) || 0;
          if (hours > 0) {
            const dateStr = dateStrForIndex(index);
            const key = makeCellKey(row.project_id, row.task_id, dateStr);
            const desc = (cellDescriptions[key] || "").trim();
            if (!desc) missing.push({ key, day, dateStr, project_id: row.project_id, task_id: row.task_id });
          }
        });
      });
    
      return missing;
    }, [weeklyData, cellDescriptions, currentWeek]);
    
    const isValidDescriptions = missingDescriptions.length === 0;
    ///
    return (
      <>
      {console.log(Saturday,Sunday)}
        <div>
          {/* <div>
                {user.role === "user" ? (
                    <p>Current User ID: {uuid}</p>
                ) : (
                    <div>
                        <label>Select User:</label>
                        <Dropdown
                            value={uuid}
                            options={users}
                            optionLabel="name"  
                            optionValue="uuid"
                            onChange={(e) =>setUUID(e.value)}
                            placeholder="Select a User"
                        />
                    </div>
                )}
            </div> */}

          <h2>Weekly Report</h2>
          <div className="flex align-items-center gap-2 mb-3">
            <Button
              icon="pi pi-angle-left"
              onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}
            />
            <span>{format(currentWeek, "yyyy-MM-dd")}</span>
            <Button
              icon="pi pi-angle-right"
              onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
            />
          </div>
          <Button
            label="Add Row"
            icon="pi pi-plus"
            onClick={addRow}
            className="mb-3"
            outlined
          />
          {/* <Button onClick={toggleRows} className="mb-3" outlined>
                {showRows ? 'Hide Rows' : 'Show Rows'}
            </Button> */}
          {/* <Checkbox className="mb-3" onChange={e => setShowRows(e.checked)} checked={showRows}/> */}
          <div className="flex flex-wrap gap-3 mb-3">
            <div className="flex align-items-center">
              <Checkbox
                inputId="show"
                onChange={(e) => setShowRows(e.checked)}
                checked={showRows}
              />
              <label htmlFor="show" className="ml-2">
                {showRows ? "Hide Rows" : "Show Rows"}
              </label>
            </div>
            <div className="flex align-items-center ml-4">
              <Checkbox
                inputId="showDesc"
                onChange={(e) => {
                  setShowDescriptionIcons(e.checked)
                  // setTableVersion(v => v + 1);
                }}
                checked={showDescriptionIcons}
              />
              <label htmlFor="showDesc" className="ml-2">
                {showDescriptionIcons ? "Show Descriptions" : "Hide Descriptions"}
              </label>
            </div>
          </div>
          <DataTable
            key={tableVersion}
            //value={weeklyData}
            value={weeklyData.filter((rowData) => {
              const selectedProject = projects.find(
                (p) => p.id === rowData.project_id
              );
              const selectedTask = selectedProject?.tasks.find(
                (t) => t.id === rowData.task_id
              );

              const isDisabled = !selectedTask && rowData.task_id !== null;
              //console.log(!showRows)
              if (!showRows) {
                return true;
              } else {
                return !isDisabled;
              }
            })}
            // footerColumnGroup={footerGroup}
          >
            {/* {console.log(projects.filter((project)=>{return project.status!=="delivered"}))} */}
            <Column
              field="project_id"
              header="Project"
              body={(rowData) => {
                const selectedProject = projects.find(
                  (p) => p.id === rowData.project_id
                );

                const selectedTask = selectedProject?.tasks.find(
                  (t) => t.id === rowData.task_id
                );

                const filteredProjects = projects.filter(
                  (p) => p.status !== "delivered" || p.id === rowData.project_id
                );

                const daysLocked =[Monday,Tuesday,Wednsday,Thursday,Friday,Saturday,Sunday];
                const daysHours = [rowData.Monday,rowData.Tuesday,rowData.Wednesday,rowData.Thursday,rowData.Friday,rowData.Saturday,rowData.Sunday];

                // TRUE IF ALL DAYS TRUE(LOCKED)
                const allLocked = daysLocked.every(day => day);

                // TRUE IF ALL DAYS FALSE(UNLOCKED)
                const allUnlocked = daysLocked.every(day=>!day);

                // TRUE IF ANY DAYS HAVE HOURS
                const hasHours = daysHours.some(hour=> hour!=0);

                let lockdown = false;
                if(allLocked){
                  lockdown = true;
                }else if(allUnlocked){
                  lockdown = false;
                }else{
                  lockdown = hasHours;
                }

                // console.log(rowData)
                if (selectedProject || rowData.project_id === null) {
                  return (
                    
                    <Dropdown
                      value={rowData.project_id}
                      options={filteredProjects}
                      optionLabel="name"
                      optionValue="id"
                      onChange={(e) => handleProjectChange(rowData, e.value)}
                      placeholder="Select a Project"
                      //disabled={selectedProject?.status === "complete"}
                      disabled={
                        // !rowData.project_id ||
                        // !rowData.task_id ||
                        //selectedProject?.status === "delivered"
                        (lockdown) ? (true) :(

                        (rowData.project_id && rowData.task_id) ? (
                          (selectedProject?.status ==="delivered" || selectedTask?.status==="done") ? (true):(false)
                        ):(false)
                        
                      )
                        
                      }
                      
                    
                    />
                  );
                } else {
                  // console.log(allProjectTasks)
                  return (
                    <Dropdown
                      value={rowData.project_id}
                      options={allProjectTasks}
                      optionLabel="project.name"
                      optionValue="project_id"
                      onChange={(e) => handleProjectChange(rowData, e.value)}
                      placeholder="Select a Project"
                      //disabled={selectedProject?.status === "complete"}
                      disabled={true}
                    />
                  );
                }
              }}
              footer=""
            />

            <Column
              field="task_id"
              header="Task"
              body={(rowData) => {
                const selectedProject = projects.find(
                  (p) => p.id === rowData.project_id
                );

                const selectedTask = selectedProject?.tasks.find(
                  (t) => t.id === rowData.task_id
                );

                // const filteredTasks = selectedProject?.tasks.filter(
                //   (t)=>  t.status!=="done" || t.id === rowData.task_id
                // )
                const filteredTasks =
                  rowData.project_id && selectedProject
                    ? selectedProject.tasks.filter(
                        (task) =>
                          (task.status !== "done" || task.id === rowData.task_id) &&
                          !weeklyData.some(
                            (row) =>
                              row.project_id === rowData.project_id &&
                              row.task_id === task.id &&
                              row.task_id !== rowData.task_id
                          )
                      )
                    : [];

                    const daysLocked =[Monday,Tuesday,Wednsday,Thursday,Friday,Saturday,Sunday];
                    const daysHours = [rowData.Monday,rowData.Tuesday,rowData.Wednesday,rowData.Thursday,rowData.Friday,rowData.Saturday,rowData.Sunday];
    
                    // TRUE IF ALL DAYS TRUE(LOCKED)
                    const allLocked = daysLocked.every(day => day);
    
                    // TRUE IF ALL DAYS FALSE(UNLOCKED)
                    const allUnlocked = daysLocked.every(day=>!day);
    
                    // TRUE IF ANY DAYS HAVE HOURS
                    const hasHours = daysHours.some(hour=> hour!=0);
    
                    let lockdown = false;
                    if(allLocked){
                      lockdown = true;
                    }else if(allUnlocked){
                      lockdown = false;
                    }else{
                      lockdown = hasHours;
                    }

                //console.log("task",selectedTask)
                if (selectedTask || rowData.task_id === null) {
                  return (
                    <Dropdown
                      value={rowData.task_id}
                      //options={projects.find(p => p.id === rowData.project_id)?.tasks || []}
                      // options={
                      //   rowData.project_id
                      //     ? projects
                      //         .find((p) => p.id === rowData.project_id)
                      //         ?.tasks.filter(
                      //           (task) =>
                      //             !weeklyData.some(
                      //               (row) =>
                      //                 row.project_id === rowData.project_id &&
                      //                 row.task_id === task.id &&
                      //                 row.task_id !== rowData.task_id
                      //             )
                      //         ) || []
                      //     : []
                      // }
                      options={filteredTasks}
                      optionLabel="name"
                      optionValue="id"
                      onChange={(e) => handleTaskChange(rowData, e.value)}
                      placeholder="Select a Task"
                      // disabled={!rowData.project_id}
                      // disabled={
                      //   !rowData.project_id ||
                      //   !rowData.task_id ||
                      //   selectedProject?.status === "delivered" ||
                      //   selectedTask?.status === "done"
                      // }
                      // disabled ={!rowData.project_id || selectedTask?.status === "done"}
                      disabled={
                        (lockdown) ? (true):(

                        !rowData.project_id ||
                        selectedProject?.status === "delivered" ||
                        selectedTask?.status === "done"

                        )
                      }
                    />
                  );
                } else {
                  return (
                    <Dropdown
                      value={rowData.task_id}
                      //options={projects.find(p => p.id === rowData.project_id)?.tasks || []}
                      // options={
                      //     rowData.project_id
                      //     ? projects.find(p => p.id === rowData.project_id)?.tasks.filter(task =>
                      //         !weeklyData.some(row => row.project_id === rowData.project_id && row.task_id === task.id && row.task_id !== rowData.task_id)
                      //     ) || []
                      //     : []
                      // }
                      options={allProjectTasks}
                      optionLabel="name"
                      optionValue="id"
                      onChange={(e) => handleTaskChange(rowData, e.value)}
                      placeholder="Select a Task"
                      disabled={true}
                      // disabled ={!rowData.project_id || selectedTask?.status === "done"}
                    />
                  );
                }
              }}
              footer=""
            />
            {/*MAKE THE DAYS COLUMN x 7  */}
            {days.map((day,index) => {
              const columnClass = getColumnClass(day);
              const dayDate = addDays(currentWeek, index);
              let lockdown = false;
              if(day==="Monday"){
                lockdown = Monday;
              }
              if(day==="Tuesday"){
                lockdown = Tuesday;
              }
              if(day==="Wednesday"){
                lockdown=Wednsday;
              }
              if(day==="Thursday"){
                lockdown=Thursday;
              }
              if(day==="Friday"){
                lockdown=Friday;
              }
              if(day==="Saturday"){
                lockdown=Saturday;
              }
              if(day==="Sunday"){
                lockdown=Sunday;
              }
              return (
                <Column
                  key={day}
                  field={day}
                //   header={day}
                  header={
                  <div className="flex flex-column align-items-center">
                    <span>{day}</span>
                    <small>{format(dayDate,"dd/MM")}</small>
                  </div>}
                  className={columnClass}
                  body={(rowData) => {
                    const selectedProject = projects.find(
                      (p) => p.id === rowData.project_id
                    );

                    const selectedTask = selectedProject?.tasks.find(
                      (t) => t.id === rowData.task_id
                    );
                    if (selectedProject) {
                      // return (
                      //   <InputNumber
                      //     value={rowData[day] ?? 0}
                      //     onValueChange={(e) =>
                      //       handleEdit(rowData, day, e.value) ?? 0
                      //     }
                      //     min={0}
                      //     step={0.5}
                      //     size={1}
                      //     disabled={
                      //       (!rowData.project_id ||
                      //       !rowData.task_id ||
                      //       selectedProject?.status === "delivered" ||
                      //       selectedTask?.status === "done") || lockdown
                      //     }
                      //   />
                      // );
                      const hoursVal = Number(rowData[day] ?? 0) || 0;
                      const dateStr = dateStrForIndex(index);
                      const cellKey = (rowData.project_id && rowData.task_id)
                        ? makeCellKey(rowData.project_id, rowData.task_id, dateStr)
                        : null;

                      const descMissing = cellKey ? !(cellDescriptions[cellKey] || "").trim() : false;

                      const inputDisabled =
                        (!rowData.project_id ||
                          !rowData.task_id ||
                          selectedProject?.status === "delivered" ||
                          selectedTask?.status === "done") || lockdown;

                      return (
                        <div className="flex align-items-center gap-2">
                          <InputNumber
                            value={rowData[day] ?? 0}
                            onValueChange={(e) => handleEdit(rowData, day, e.value) ?? 0}
                            min={0}
                            step={0.5}
                            size={1}
                            disabled={inputDisabled}
                          />

                          {hoursVal > 0 &&  (descMissing || (!descMissing && showDescriptionIcons)) && rowData.project_id && rowData.task_id && (
                            <Button
                              type="button"
                              icon="pi pi-exclamation-circle"
                              rounded
                              text
                              severity={descMissing ? "warning" : "secondary"}
                              onClick={() => openDescModal(rowData, day, index)}
                              tooltip={descMissing ? "Description required" : "Edit description"}
                              tooltipOptions={{ position: "top" }}
                            />
                          )}
                        </div>
                      );
                    } else {
                      return (
                        <InputNumber
                          value={rowData[day] ?? 0}
                          onValueChange={(e) =>
                            handleEdit(rowData, day, e.value) ?? 0
                          }
                          min={0}
                          step={0.5}
                          size={1}
                          disabled={true}
                        />
                      );
                    }
                  }}
                  footer={dayTotals[day]}                          
                  footerClassName={dayTotals[day] > 24 ? 'total-over' : 'total-ok'}    
                />
              );
            })}
          </DataTable>
          <Toast ref={toast} />
          <Dialog
            header={`Description - ${descModal.day} (${descModal.date})`}
            visible={descModal.visible}
            style={{ width: "40rem" }}
            modal
            onHide={closeDescModal}
            footer={
              <div className="flex justify-content-end gap-2">
                <Button label="Close" outlined onClick={closeDescModal} />
                <Button
                  label="Magic"
                  icon="pi pi-bolt"
                  loading={magicLoading}
                  onClick={generateDescription}
                  disabled={
                    !descModal.project_id || 
                    !descModal.task_id || 
                    (Number(descModal.hours) || 0) <= 0
                  }
                />
                <Button
                  label="Save"
                  onClick={() => {
                    setTableVersion(v => v + 1);
                    closeDescModal();
                  }}
                  disabled={!((cellDescriptions[descModal.key] || "").trim())}
                />
              </div>
            }
          >
            <div className="flex flex-column gap-2">
              <label htmlFor="ts-desc">Description</label>
              <InputTextarea
                id="ts-desc"
                rows={5}
                autoResize
                value={cellDescriptions[descModal.key] || ""}
                onChange={(e) =>
                  setCellDescriptions((prev) => ({
                    ...prev,
                    [descModal.key]: e.target.value,
                  }))
                }
                placeholder="Write what you did..."
              />
              {!((cellDescriptions[descModal.key] || "").trim()) && (
                <small className="p-error">Required when hours &gt; 0.</small>
              )}
            </div>
          </Dialog>
          {/* <Button
            label="Save Changes"
            onClick={saveChanges}
            disabled={!uuid || !isValidWeek}
            className="mt-3"
          /> */}
          <Button
            label="Save Changes"
            onClick={saveChanges}
            disabled={!uuid || !isValidWeek || !isValidDescriptions}
            className="mt-3"
          />

          {!isValidDescriptions && (
            <div className="p-error mt-2">
              You have entries with hours &gt; 0 but missing description. Click the ! icon.
            </div>
          )}
          
          {!isValidWeek && (
            <div className="p-error mt-2">
              You have days that exceed 24H of work: {overLimitDays.join(", ")}.
              Limit your logged hours to save your workdata.
            </div>
          )}
        </div>
      </>
    );
}
