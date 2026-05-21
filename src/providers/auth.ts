import {AuthProvider} from "@refinedev/core";

import {API_URL, dataProvider } from "./data";
import { redirect } from "react-router";


export const authCredentials = {
    email:"micheal.scott@dundermifflin.com",
    password:'demodemo'
};


export const authProvider: AuthProvider ={
    login: async({ email }) => {
        try {
            // Call the login mutation
            const { data } = await dataProvider.custom<{ login: { access_token: string } }>({
                url: API_URL,
                method: 'post',
                headers: {},
                meta: {
                    variables: { email },
                    // Added missing closing brackets inside the mutation template
                    rawQuery: `
                        mutation Login($email: String!) {
                            login(loginInput: { email: $email }) {
                                access_token
                            }
                        }
                    `
                }
            });
            //save the accessToken in localStorage
            localStorage.setItem("access_token",data.login.access_token);

            return {
                success: true,
                redicrectTo:"/"
            }
        } catch (error) {
            console.log(error);
        // Explicitly return a failure object so the function never returns undefined
        return {
            success: false,
            error: {
                name: "Login Failed",
                message:  "An error occurred.",
            }
        };
        }
    },

    logout: async () => {
        localStorage.removeItem("access_token");

        return {
            success: true,
            redirectTo:"/login",
        };
    },

    onError: async (error) => {
        if(error.statusCode === "UNAUTHENTICATED"){
            return {
                logout: true,
                ...error,
            };
        }
        return {error};
    },

    check: async () => {
        //get the identity of the user
        //this is toknow if the user is autneticated or not
       
       try{ await dataProvider.custom({
            url:API_URL,
            method:"post",
            headers:{},
            meta:{
                rawQuery: `query Me {
                me{ name}
                }`
            }
        });

        //if the user is authenticated, redirect to the home page
        return {
            authenticated:  true,
            redirectTo:"/"
        }
    }
        catch(err:any){
            return{
                authenticated: false,
                redirectTo:"/login",
                error: {
                    name: "Check Failed",
                    message: err.message || "An error occurred.",
                }
            }
        }
    },

    //get the user information

    getIdentity: async () => {

    }
}