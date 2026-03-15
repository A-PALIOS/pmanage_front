import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import apiBaseUrl from '../../api_config.jsx'
import { useSelector } from 'react-redux'
import { FilterMatchMode, FilterOperator } from 'primereact/api';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { Dropdown } from 'primereact/dropdown'
import { MultiSelect } from 'primereact/multiselect'


const TeamProjectList = () => {
    const {user} =useSelector((state)=>state.auth)
    // console.log(user)
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState(null);
    const [globalFilterValue, setGlobalFilterValue] = useState('');

    const [teams,setTeams]=useState([]);
    const [projects,setProjects]=useState([]);

   // const [selectedTeams,setSelectedTeams]=useState([]);
    //const [assignedTeams,setAssignedTeams]=useState([]);
    const [selectedTeam, setSelectedTeam] = useState(null); 
    const [teamProjects, setTeamProjects] = useState([]); 
    
    const [msg, setMsg] = useState("");

    // const [assignTeam,setAssignTeam]=useState([]);
    const [assignProject,setAssignProject]=useState([]);

    const [refresh,setRefresh]=useState(false);
    


    useEffect(()=>{
        getTeams();
        setLoading(false);
        getProjects();
        // initFilters();
    },[refresh]);
    ///REQUEST TEANS FROM SERVER AND SET CONST
    const getTeams = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/teams`, {timeout: 5000});
            const taskData=response.data;
            setTeams(response.data);

            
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

    ///REQUEST PROJECTS FROM SERVER AND SET CONST
    const getProjects = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/projects`, {timeout: 5000});
            const projectData=response.data;
            setProjects(response.data);

            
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

    // const getAssignedTeams =async(teamId)=>{
    //     try {
    //         const response= await axios.get(`${apiBaseUrl}/teams/${teamId}/projects`)
    //         setAssignedTeams(response.data);
    //     } catch (error) {
            
    //     }
        
    // }
    const getProjectsForTeam = async (teamId) => {
        try {
            const response = await axios.get(`${apiBaseUrl}/teams/${teamId}/projects`);
            setTeamProjects(response.data);
        } catch (error) {
            console.error("Failed to fetch projects:", error.message);
            setTeamProjects([]); 
        }
    };

    const handleTeamSelection = (e) => {
        const teamId = e.value;
        setSelectedTeam(teamId);
        getProjectsForTeam(teamId);
    };

    useEffect(() => {
        if (selectedTeam) {
            getProjectsForTeam(selectedTeam); 
        }
    }, [refresh, selectedTeam]);


     ///SAVE FUNC POST TO CREATE-TEAM_PROJECT
     const saveTeamProject = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiBaseUrl}/projects/assign-team`, {
                // teamId:assignTeam,
                teamId:selectedTeam,
                projectId:assignProject,
               
            });
            setRefresh(prev => !prev);
        } catch (error) {
            if (error.response) {
                setMsg(error.response.data.msg);
            }
        }
    };
    
    ///DELETE TEAM FROM SERVER  
    const deleteTeamProject = async(projectId,teamId)=>{
        await axios.delete(`${apiBaseUrl}/projects/${projectId}/teams/${teamId}`);
        setRefresh(prev => !prev);
    }

    ////
    // const canCurrentUserManageTeam = () => {
    //     if (!user) return false;
    //     if (user.role === 'admin') return true;
    //     const uuids = new Set([
    //       teamProjects?.manager?.uuid,
    //       ...(teamProjects?.users?.map(u => u.uuid) || [])
    //     ]);
    //     return uuids.has(user.uuid);
    //   };
    //   console.log(teamProjects)

    ///ACTION BUTTONS FUNCTION
        const actionsBodyTemplate=(rowData)=>{
            const projectId=rowData.id
            // console.log(rowData)
            // console.log(teamProjects)
            return(
                
                <div className=" flex flex-wrap justify-content-start gap-3">
                   
                    {/* {user && (user.role!=="admin") &&(
                        <div>
                        </div>
                    )} */}
                    {/* {user && (user.role ==="admin" ) && ( */}
                    {/* {user && (user.role ==="admin" || (user.uuid===teamProjects?.manager?.uuid) ) && ( */}
                    <span className='flex align-items-start'>
                         {/* teamId: {selectedTeam} projectId: {projectId} */}
                        <Button className='action-button' outlined icon="pi pi-trash" severity="danger" aria-label="delete" onClick={()=>deleteTeamProject(projectId,selectedTeam)} />
                    </span>
                
                    {/* )} */}
    
                </div>
     
            );
        }
    
  return (
    <div className="card">
      <h1 className="title">Team Management</h1>

      {/* <MultiSelect value={selectedTeams} onChange={(e) => setSelectedTeams(e.value)} options={teams} optionLabel="name" optionValue="id" display="chip" placeholder="Επιλέξτε Μέλη" className="w-full md:w-20rem" /> */}
      <div className="flex flex-space-around center">
        {/* <Dropdown
            value={selectedTeam}
            options={user && user.role==="admin" ? (teams) :(teams.filter(t => t.manager?.uuid === user?.uuid) )} 
            onChange={handleTeamSelection}
            optionLabel="name"
            optionValue="id"
            placeholder="Επιλέξτε Ομάδα"
            className="w-full md:w-20rem mb-4"
        /> */}
      </div>
      <div>
        {/* {user && (user.role === "admin" || user.role === "manager") && ( */}
          <form
            onSubmit={saveTeamProject}
            className="flex flex-wrap align-items-end gap-1"
          >
            <p className="has-text-centered">{msg}</p>
            <div className="field">
              <label className="label">Select Team</label>
              <div className="control">
                {/* <Dropdown value={assignTeam} onChange={(e)=>setAssignTeam(e.target.value)} options={user && user.role==="admin" ? (teams) :(teams.filter(t => t.manager?.uuid === user?.uuid) )}  optionLabel="name" optionValue="id" placeholder='Αναθεση σε προτζεκτ'/> */}
                <Dropdown
                  value={selectedTeam}
                  options={
                    user && user.role === "admin"
                      ? teams
                      : teams.filter((t) => t.manager?.uuid === user?.uuid)
                  }
                  onChange={handleTeamSelection}
                  optionLabel="name" 
                  optionValue="id" 
                  placeholder='Choose Team'
                />
              </div>
            </div>

            <div className="field">
              <label className="label">Assign Project</label>
              <div className="control">
                <Dropdown
                  value={assignProject}
                  onChange={(e) => setAssignProject(e.target.value)}
                  options={projects}
                  optionLabel="name"
                  optionValue="id"
                  placeholder="Assign to Project"
                />
              </div>
            </div>
            <div className="field">
              <div className="control">
                <Button
                  outlined
                  type="submit"
                  className="button is-success is-fullwidth"
                >
                  Save
                </Button>
              </div>
            </div>
          </form>
         {/* )} */}
        {/* DataTable to show projects of the selected team */}
        <DataTable value={teamProjects.projects} className="mt-4">
          <Column field="name" header="Project Name" />
          <Column field="status" header="Status" />
          <Column field="due_date" header="Due Date" />
          {user &&
            (user.role === "admin" ||
              user.uuid === teamProjects?.manager?.uuid) && (
              <Column
                header="Ενέργειες"
                field="id"
                body={actionsBodyTemplate}
                alignFrozen="right"
                frozen
              />
            )}
        </DataTable>
      </div>
    </div>
  );
}

export default TeamProjectList