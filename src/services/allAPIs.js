import { serverURL } from "./serverUrl";
import { commonAPI } from "./commonAPI";

//API CALL FUNCTIONS

//1. Add resume => POST

export const addResumeAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/resumes`,reqBody)
}

//2. Add to History => POST

export const addResumeHistoryAPI = async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/history`,reqBody)
}

//3. get all History => GET

export const getResumeHistoryAPI = async()=>{
    return await commonAPI("GET",`${serverURL}/history`,{})
}

//4. Delete a resume History => DELETE

export const deleteResumeHistoryAPI = async(id)=>{
    return await commonAPI("DELETE",`${serverURL}/history/${id}`,{})
}

//5. get a particular Resume Details from History
export const getAResumeHistoryAPI = async(id)=>{
    return await commonAPI("GET",`${serverURL}/history/${id}`,{})
}

//6. Update a resume from History
export const updateResumeHistoryAPI = async(id,reqBody)=>{
    return await commonAPI("PUT",`${serverURL}/history/${id}`,reqBody)
}