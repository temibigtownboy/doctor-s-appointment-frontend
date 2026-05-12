import React, { createContext, useState, useEffect } from "react"; 
import { doctors } from "../../assets/assets";

export const AppContext = createContext();

const AppContextProvider = (props) => {
    const currencySymbol = "$";
    const [appointments, setAppointments] = useState([]);

        // Load saved appointments from localStorage on app start
    useEffect(()=>{
        const savedAppointments= JSON.parse(localStorage.getItem("appointments")) ||[];
        setAppointments(savedAppointments);
    },[])

    // Function to update localStorage whenever appointments change
    const saveAppointmentsToStorage=(updatedAppointments)=>{
        setAppointments(updatedAppointments)
        localStorage.setItem("appointments", JSON.stringify(updatedAppointments))
    }

    // Add a new appointment and save to localStorage
    const addAppointment = (appointment) => {
        const updatedAppointments=[...appointments, appointment]
        saveAppointmentsToStorage(updatedAppointments)
    };

      // Cancel an appointment and update localStorage
    const cancelAppointment = (id) => {
        const updatedAppointments= appointments.filter(app =>app.id !== id);
        saveAppointmentsToStorage(updatedAppointments)
    };

        // Reschedule an appointment and update localStorage
    const rescheduleAppointment = (id, newDetails) => {
        const updatedAppointments=appointments.map(app => app.id === id ?{...app, ...newDetails}:app);
        saveAppointmentsToStorage(updatedAppointments)
    };

    const value = { 
        doctors,  
        currencySymbol, 
        appointments, 
        addAppointment, 
        cancelAppointment, 
        rescheduleAppointment 
    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};

export default AppContextProvider;
