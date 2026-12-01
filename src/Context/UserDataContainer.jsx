import { createContext } from "react";
import { useState } from "react";

export let userData = createContext();

export function UserDataContainer(props) {
    
    let [tokens, setTokens] = useState(localStorage.getItem('userToken'));
    return <userData.Provider value = { { tokens, setTokens } }>
        {props.children}
    </userData.Provider>
}