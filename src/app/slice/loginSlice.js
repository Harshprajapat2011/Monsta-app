// const { createSlice } = require("@reduxjs/toolkit");
import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

// ✅ Safe JSON parser for cookies
function getSafeParsedCookie(key) {
  try {
    const value = Cookies.get(key);
    // Check if cookie exists and is valid
    if (!value || value === "undefined") return null;
    return JSON.parse(value);
  } catch (err) {
    console.error(`Invalid cookie JSON for key "${key}":`, err);
    Cookies.remove(key); // optional: clean up corrupted cookie
    return null;
  }
}

 export let loginSlice=createSlice({
    name:"loginData",
    initialState:{
        user: getSafeParsedCookie("user") ,
        user:Cookies.get("user") ? JSON.parse(Cookies.get("user")) : null,
        token:Cookies.get("token") ?? ""
    },
    reducers:{
        loginData:function(state,reqData){
                console.log(reqData.payload,"hello12") 
            state.user=reqData.payload               ////ye undefined aa raha h
            state.token=reqData.payload.token
            Cookies.set("user",JSON.stringify(state.user))
            Cookies.set("token",state.token)
            // state.user="harsh"

        },
        logOut:function(state,reqData){
            state.user=null
            state.token=""
            Cookies.remove("user")
            Cookies.remove("token")
    }}
})

export const { loginData, logOut } = loginSlice.actions
export default loginSlice.reducer