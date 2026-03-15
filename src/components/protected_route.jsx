import { Navigate,useParams } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import { useEffect } from "react";
import { useState } from "react";
import { LogOut } from "../features/auth_slice";
import axios from "axios";
import apiBaseUrl from "../api_config";
import Loading from "./Loading";
import { useLayoutEffect } from "react";

export const ProtectedRoute = ({ children, requiredRole }) => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true)

    const checkSession = async () => {
        try {
            await axios.get(`${apiBaseUrl}/me`, { withCredentials: true });
            //console.log(" Session is valid");
        } catch (error) {
            console.warn(" Session expired! Logging out...");
            // console.error(error); 
            // console.error(error.response ? error.response.data : error.message);
            if(user){
                dispatch(LogOut());
            }
          
        } finally {
            setLoading(false); 
        }
    };
    useLayoutEffect(()=>{
        checkSession();
    },[])

    // if (loading) {
    //     //return <div>Loading...</div>;  
    //     return <Loading />
    // }

    if (!user) {
        return <Navigate to="/" replace />; 
    }

    if (user.role !== "admin" && user.role !== requiredRole) {
        return <Navigate to="/dashboard" replace />; 
    }

    return children;
};

export const ProtectedRouteV2 = ({ children, requiredRole, allowOwnProfile = false }) => {
    const { user } = useSelector((state) => state.auth);
    const { id } = useParams(); 
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true)

    const checkSession = async () => {
        try {
            await axios.get(`${apiBaseUrl}/me`, { withCredentials: true });
            //console.log(" Session is valid");
        } catch (error) {
            console.warn(" Session expired! Logging out...");
            // console.error(error); 
            // console.error(error.response ? error.response.data : error.message);
            if(user){
                dispatch(LogOut());
            }
          
        } finally {
            setLoading(false); 
        }
    };
    useLayoutEffect(()=>{
        checkSession();
    },[])

    // if (loading) {
    //     //return <div>Loading...</div>;  // You can customize this (e.g., a spinner)
    //     return <Loading />
    // }

    if (!user) {
        return <Navigate to="/" replace />; 
    }

    if (user.role === "admin") {
        return children;
    }

    if (allowOwnProfile && user.uuid === id) {
        return children;
    }

    // if (user.role !== requiredRole) {
    //     return <Navigate to="/dashboard" replace />;
    // }

    return <Navigate to="/dashboard" replace />;
};

// export default ProtectedRoute;
export const ProtectedRouteV3 = ({ children}) => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(true)

    const checkSession = async () => {
        try {
            await axios.get(`${apiBaseUrl}/me`, { withCredentials: true });
            //console.log(" Session is valid");
        } catch (error) {
            console.warn(" Session expired! Logging out...");
            // console.error(error); 
            // console.error(error.response ? error.response.data : error.message);
            if(user){
                dispatch(LogOut());
            }
          
        } finally {
            setLoading(false); 
        }
    };
    useLayoutEffect(()=>{
        checkSession();
    },[])

    // if (loading) {
    //     //return <div>Loading...</div>;  
    //     return <Loading />
    // }


    if (!user) {
        return <Navigate to="/" replace />; 
    }


    return children;
};