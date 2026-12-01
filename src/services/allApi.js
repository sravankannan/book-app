import apiService from "../api/apiService";


export const registerAPI = async(userData)=>{
    return await apiService("POST",'/register',userData)
}
//loginAPI = called only auth component
export const loginAPI = async(userData)=>{
    return await apiService("POST",'/login',userData)
}
//googleLoginAPI = c
export const googleLoginApI = async(userData)=>{
    return await apiService("POST",'/google-login',userData)
}

//userUpdateApI = called by edit component when update button clicked

export const userUpdateAPI = async(userId,userData)=>{
    return await apiService("PUT",`/edit/${userId}`,userData)
}

//addBookAPI = called  by uploadbook component when the button is Clicking

export const addBookAPI = async(bookDetails)=>{
    return await apiService("POST",`/books`,bookDetails)
}

//getHomeBookAPI = called by Home component when component loaded

export const getHomeBookAPI=async()=>{
    return await apiService("GET",'/home-books',{})
}

//getHomeBookAPI = called by Home component when component loaded

export const getBookPageAPI=async(searchKey)=>{
    return await apiService("GET",`/all-books?search=${encodeURIComponent(searchKey)}`,{})
}

//getUserBookAPI = called by bookstatus component when component loaded
export const getUserBookAPI = async()=>{
    return await apiService("GET",'/user-books',[])
}

//getUserPurchasedBookAPI = called by purchaseBooks component when component loaded
export const getUserPurchaseBookAPI = async()=>{
    return await apiService("GET",'/bought-books',{})
}

//removeUserBookAPI=called by  bookStatus component when delete button clicked
export const  removeUserBooksAPI =async(bookId)=>{
    return await apiService("DELETE",`/books/${bookId}`,{})
}

//viewUserBookAPI: called by view component when the view button is clicked
export const viewUserBookAPI = async(bookId) => {
    return await apiService("GET",`/view-books/${bookId}`,{})
}

//getAllBooksController = called by admin resources component when component loaded
export const getAllBooksAPI = async ()=>{
    return await apiService("GET",'/books-list',{})
}

//getAllUsersAPI = called by admin resources when componet component loaded
export const getAllUsersAPI = async ()=>{
    return await apiService("GET",'/users-list',{})
}

//updateStatusAPI = called by admin resources component when approved button  clicked

export const updateStatusAPI  = async (id)=>{
    return await apiService("PUT",`/status/${id}`,{})
}

//adminUpdateApI = called by edit component when update button clicked

export const adminUpdateAPI = async(userId,userData)=>{
    return await apiService("PUT",`/edit/${userId}`,userData)
}

//buyBookAPI = called by view component when buy button clicked
export const buyBookAPI= async (id) => {
    return await apiService("PUT", `/books/${id}/buy`, {})
}

//generateBookAPI = called bu upload book component when title typed

export const  generateBookAPI = async(title)=>{
    return await apiService("POST",`/books-ai`,{title})
}