import { createContext, useEffect, useReducer } from "react";

const initial_state = {
    user: (() => {
        const user = localStorage.getItem("user");
       
        if (user && user !== "undefined") {
            try {
                return JSON.parse(user);
            } catch (error) {
                console.error("Error parsing user from localStorage", error);
                return null; 
            }
        }
        return null; 
    })(),
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null,
};

export const AuthContext = createContext(initial_state);

const AuthReducer = (state, action) => {
    switch (action.type) {
        case "LOGIN_START":
            return {
                user: null,
                token: null, // Reset token
                loading: true,
                error: null,
            };
        case "LOGIN_SUCCESS":
            return {
                user: action.payload.user,
                token: action.payload.token,
                loading: false,
                error: null,
            };
        case "LOGIN_FAILURE":
            return {
                user: null,
                token: null, // Reset token
                loading: false,
                error: action.payload,
            };
        case "LOGOUT":
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            return {
                user: null,
                token: null,
                loading: false,
                error: null,
            };
        case "REGISTER_SUCCESS":
            localStorage.removeItem("token");
            return {
                user: null,
                token: null,
                loading: false,
                error: null,
            };
        default:
            return state;
    }
};

export const AuthContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(AuthReducer, initial_state);

    
    useEffect(() => {
        console.log("Updated user in AuthContext:", state.user);  
        if (state.user) {
            console.log("User ID from AuthContext:", state.user._id);  
        }
        console.log("Token in AuthContext:", state.token); 
        localStorage.setItem("user", JSON.stringify(state.user));
        localStorage.setItem("token", state.token);
    }, [state.user, state.token]);

    
    return (
        <AuthContext.Provider
            value={{
                user: state.user,
                token: state.token,
                loading: state.loading,
                error: state.error,
                dispatch, 
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
