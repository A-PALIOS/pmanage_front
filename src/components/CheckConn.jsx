import { useEffect } from "react"
import { useLocation,useNavigate } from "react-router-dom"
import { useDispatch ,useSelector} from "react-redux"
import { LogOut } from "../features/auth_slice"
import ErrorBoundary from "./ErrorBoundary"
import apiBaseUrl from "../api_config"
import axios from "axios"


const CheckCon = ({children }) => {
    const location = useLocation(); 
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);


    // const checkSession = () => {
    //     const hasSession = document.cookie.split("; ").some((c) => c.startsWith("connect.sid="));
    //     console.log(hasSession)
    //     if (!hasSession) {
    //         console.warn("Session expired! Logging out...");
    //         dispatch(LogOut());
    //         navigate("/");
    //     }
    // };
    const checkSession = async () => {
        try {
            await axios.get(`${apiBaseUrl}/me`, { withCredentials: true });
            console.log("Session is valid");
        } catch (error) {
            console.warn("Session expired! Logging out...");
            // console.error(error); 
            // console.error(error.response ? error.response.data : error.message);
            if(user){
                dispatch(LogOut());
            }
            // 
            setTimeout(() => {
                navigate("/");
            }, 0);
        }
    };


    useEffect(()=>{
        if (location.pathname !== "/") {
            checkSession(); 
        }
        // checkSession();
    },[location.pathname])

    return(
        <>
        <ErrorBoundary>
            {children }
        </ErrorBoundary>
       
        </>

    );

}
export default CheckCon;