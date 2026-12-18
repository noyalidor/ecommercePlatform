import api from "./api";

export const userService= {
  signUp: async (email: string,firstName:string,lastName:string, password: string) => {
    const response = await api.post("users", { email,firstName,lastName, password });
    
    return response.data;
  },
  getUser: async ()=>{
    const response=await api.get("users/details",{withCredentials:true});
    
    return response.data;
  }
};