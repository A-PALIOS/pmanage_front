import dotenv from "dotenv"
import { ChatGroq } from "@langchain/groq"
import { HumanMessage,SystemMessage } from "@langchain/core/messages";
import { Button } from "primereact/button";
import { useEffect, useState,useContext } from "react";
import axios from "axios";
import apiBaseUrl from "../../api_config";
// import { UuidContext } from "../../pages/weekly_reports";
import { subMonths,format ,startOfWeek ,endOfWeek} from "date-fns";
import { InputTextarea } from "primereact/inputtextarea";
import { useSelector } from "react-redux";
import UuidContext from "../UuidContext";

const apiKey=import.meta.env.VITE_GROQ_API_KEY


export default function Assistant(){
    const [response, setResponse] = useState(""); 
    const [response2,setResponse2] = useState("")
    const [timesheets,setTimesheets]=useState([]);
    const [projects,setProjects]=useState([]);

    const { uuid } = useContext(UuidContext);

    const [value, setValue] = useState('');

    const today = new Date();

    const mondayThisWeek = startOfWeek(today, { weekStartsOn: 1 });
   // const formatedWeek=format(mondayThisWeek,"yyyy-MM-dd")
    const sixMonthsAgo = subMonths(today, 6);

    const formattedDate = format(sixMonthsAgo, "yyyy-MM-dd");
    /////

    const {currentWeek,setCurrentWeek}=useContext(UuidContext);
    const formatedWeek=format(currentWeek,"yyyy-MM-dd")

    const SundayThisWeek = endOfWeek(currentWeek, { weekStartsOn: 1 });
    const selectedWeekEnd=format(SundayThisWeek,"yyyy-MM-dd")


    const {user} =useSelector((state)=>state.auth)


    
    useEffect(()=>{
        if(uuid){
            getUserTimesheets();
            getUserProjects();
        }
        
    },[uuid,formatedWeek])
        ///GET PROJECTS USERS IS ASSIGNED (& FILTER THOSE WITH NO TASKS)
    const getUserTimesheets = async() =>{
        try {
            const response = await axios.get(`${apiBaseUrl}/timesheets/api/${uuid}/${formatedWeek}/${selectedWeekEnd}`, {timeout: 5000});
            const customerData=response.data;
            setTimesheets(response.data);
            console.log("timesheets test:",response.data);
            console.log("uuid: ",uuid," ,date: ",formatedWeek);

            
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
    const getUserProjects = async()=>{
        try {
            const response =await axios.get(`${apiBaseUrl}/user-projects/${uuid}`)
            setProjects(response.data)
        } catch (error) {
            console.log("Custom error message: Failed to fetch user project-tasks");

            if (error.response && error.response.status === 403) {
                console.log("You are not authorized to view this resource.");
                alert("Access denied! Please contact an administrator.");
            } else {
                console.log("An error occurred:", error.message);
            }
        }
    }


    ////
    // dotenv.config()
    const model = new ChatGroq({
        model: "llama-3.3-70b-versatile",
        temperature: 0,
        apiKey:apiKey
      });
    //   const messages = [
    //     new SystemMessage("Translate the following from English into Italian"),
    //     new HumanMessage("hi!"),
    //   ];
      
    //   model.invoke(messages);
    const handleClick = async () => {

        // const formattedTimesheets = timesheets.map(ts => 
        //     `Date: ${ts.date}, Hours: ${ts.hours}, Project_id: ${ts.project_id},Project_name: ${ts.project_name}, Task_id: ${ts.task_id},Task_name: ${ts.task_name}`
        // ).join("\n");

        
        console.log(timesheets)
        
        
        const messages2 = [
            new SystemMessage("You will receive a list of projects along with their details: name, description, due date, status, and tasks. Each project may have multiple tasks with their own status. Your task is to recommend the top 3 projects the user should focus on. Consider the following criteria in order of importance:"),
            new SystemMessage("1. The project's due date: Projects with closer due dates should be prioritized."),
            new SystemMessage("2. The project's status: Projects marked as 'in progress' should be prioritized over those marked as 'complete' or 'delivered'."),
            new SystemMessage("3. Tasks within the project: Projects with tasks marked as 'in progress' should be given higher priority than those with no active tasks."),
            new SystemMessage("4. Provide a short recommendation explaining why each project is important to focus on based on the above criteria."),
            new SystemMessage("You should provide the recommendation in the following format:"),
            new SystemMessage("- Project Name | Due Date | Status | Task(s) Status"),
            new HumanMessage(`Here are the user's current projects:\n${JSON.stringify(projects)}\n\nCurrent Date: ${formatedWeek} \nPlease recommend the top 3 projects to focus on based on the criteria above.`),
        ];

        const messages3 = [
            new SystemMessage("You will receive a list of daily work hours for a user during the current week."),
            new SystemMessage("Your task is to analyze the data and determine if the user is working too many hours or overtime."),
            new SystemMessage("Consider the following factors:"),
            new SystemMessage("1. The total hours worked this week. If it exceeds 40 hours, warn the user about potential overtime."),
            new SystemMessage("2. Any single workday exceeding 8 hours should be flagged as potential overwork."),
            new SystemMessage("3. If multiple consecutive days exceed 8 hours, highlight this as a potential risk."),
            new SystemMessage("4. Provide a short recommendation on whether the user is overworking and any possible actions they should take."),
            new SystemMessage("You should provide the analysis in the following format:"),
            new SystemMessage("- **Total Hours Worked:** X hours"),
            new SystemMessage("- **Overtime Alert:** [Yes/No]"),
            new SystemMessage("- **Details:** Mention any days with excessive work hours."),
            new SystemMessage("- **Recommendation:** Short advice based on the data."),
            new HumanMessage(`Here is the user's work report for the current week:\n${JSON.stringify(timesheets)}\n\nCurrent Date: ${formatedWeek} \nPlease analyze the report and determine if the user is working too many hours or overtime.`),
        ];

        const messages4 = [
            new SystemMessage("You will receive a summary of a user's work hours for a specific week."),
            new SystemMessage("Your task is to analyze the data and provide a quick managerial overview of the user's work pattern."),
            new SystemMessage("Consider the following factors:"),
            new SystemMessage("1. The total hours worked this week and whether they exceed the standard 40-hour threshold."),
            new SystemMessage("2. Identify any single workday exceeding 8 hours and flag it as potential overwork."),
            new SystemMessage("3. Highlight patterns such as consecutive long workdays or inconsistent work hours."),
            new SystemMessage("4. Identify the primary projects the user has worked on and their time distribution."),
            new SystemMessage("5. Detect any missing or incomplete time entries."),
            new SystemMessage("6. Provide a concise managerial summary and any key concerns or recommendations."),
            new SystemMessage("Format your response as follows:"),
            new SystemMessage("- **Total Hours Worked:** X hours"),
            new SystemMessage("- **Overtime Alert:** [Yes/No]"),
            new SystemMessage("- **Work Patterns Observed:** Mention any notable trends."),
            new SystemMessage("- **Top Projects Worked On:** List key projects and time spent."),
            new SystemMessage("- **Missing Entries:** Indicate if any workdays lack data."),
            new SystemMessage("- **Managerial Recommendation:** A brief summary with key takeaways."),
            new HumanMessage(`Here is the user's work report for the selected week:\n${JSON.stringify(timesheets)}\n\nWeek: ${formatedWeek}\nPlease analyze and provide a summary for managerial review.`),
        ];
        

        // const messages = [
        //     new SystemMessage("you will be give a number of timesheets and will will have to reccomend the user new times based on these the user for the current week"),
        //     new HumanMessage(`below are the timesheets of the previous week i want a recomendation for current week monday 3/3/2025 to friday ,timesheets: ${timesheets}`),
        // ];

        try {
            if(user && (user.role==="manager" || user.role === "admin")){
                const result = await model.invoke(messages4);
                setResponse(result.content); 

            }else{
                const result = await model.invoke(messages3);
                setResponse(result.content); 
            }
            
            const result2 = await model.invoke(messages2);
            setResponse2(result2.content);
            //handleCorrection(result.content);
        } catch (error) {
            console.error("Error calling AI:", error);
            setResponse("Error fetching response.");
        }
    };
    

    return(
        <div>
            {/* {console.log(timesheets)} */}
            <Button label="Start" icon="pi pi-lightbulb" onClick={handleClick} />
            {/* <p><strong>AI Response:</strong> {response}</p> */}
            {/* <h3>AI Recommendations:</h3>
            {response ? (
                <div dangerouslySetInnerHTML={{ __html: response }} />
            ) : (
                <p>No recommendations yet.</p>
            )} */}
            {formatedWeek} .... {selectedWeekEnd}

            
            {response ? (
                // <div>
                //     {/* <pre>{response}</pre> */}
                //     <textarea value={response} style={{width:"-webkit-fill-available",height:"300px"}}> </textarea>

                //     {/* {response} */}
                // </div>
                <>
                <h3>AI Recommendations:</h3>
                <div className="card flex justify-content-left">
                    
                    <InputTextarea autoResize value={response} rows={10} cols={150} readOnly/>
                </div>
                <h3>Further Recomendations</h3>
                <div className="card flex justify-content-left">
                    
                    <InputTextarea autoResize value={response2} rows={10} cols={150} readOnly/>
                </div>
                </>
            ) : (
                <p>No recommendations yet.</p>
            )}
            {/* <h3>Further Recomendations</h3>
            <textarea value={response2} style={{width:"-webkit-fill-available",height:"300px"}}> </textarea> */}
        </div>
    );
}