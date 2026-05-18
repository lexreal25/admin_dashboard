import { GraphQLClient } from "graphql-request";
import { fetchWrapper } from "./fetch-wrappers";
import { createClient } from "graphql-ws";

export const API_URL = "https://api.crm.refime.dev";
export const WC_URL = "wss://api.crm.refime.dev/graphql";


export const client = new GraphQLClient(API_URL,{
    fetch:(url: string, options:RequestInit) => {
        try {
            return fetchWrapper(url, options);
        } catch (error) {
            return Promise.reject(error as Error);
            
        }
    }
})

export const wsClient = typeof window !=="undefined" ? UNSAFE_createClientRoutes()