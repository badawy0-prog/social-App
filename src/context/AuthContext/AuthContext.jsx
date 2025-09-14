import axios from "axios";
import { useEffect, useState } from "react";
import { createContext} from "react";
import toast from "react-hot-toast";

export const AuthContext=createContext ()


export function AuthContextProvider({children}) {
    const [userToken , setUserToken] = useState(localStorage.getItem("token") || '')
    const [userData , setUserData] = useState(null)


    function getLoggedUserData(){
        axios.get('https://linked-posts.routemisr.com/users/profile-data', {
            headers: {
                token: userToken
            }
        
        }).then((res)=>{
            setUserData(res.data.user)
        }).catch((err)=>{
            toast.error("Error getting user data")

        })
    }

    useEffect(()=>{
        getLoggedUserData()
    } , [])



    return <AuthContext.Provider value={{userToken, setUserToken , userData}}>
        {children}
    </AuthContext.Provider>
}



