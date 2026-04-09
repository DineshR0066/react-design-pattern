import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchCustomerDetails, loginCred } from "./api";

export const useCustomerDetail = () => {
       return  useQuery({
            queryKey : ["customers"], 
            queryFn : fetchCustomerDetails,
            staleTime: 5*60*1000
        })
};

export const useLogin = () => {
    return useMutation({
        mutationFn: loginCred,
        onSuccess: ()=>{
            alert('login succesful');
        },
        onError: () =>{
            alert('login unsuccessful');
        }
    });
}
