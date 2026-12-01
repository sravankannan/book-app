import axios, { Axios } from "axios";


const axiosInstance = axios.create({
    // baseURL:"http://localhost:3000",
      baseURL:"https://book-server-f2ex.onrender.com/",
    timeout:10000
})

// response interceptors :Hnadling token by headers
axiosInstance.interceptors.request.use(
    (config)=>{
        const token = sessionStorage.getItem("token")
        if(token){
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }
)

//response interceptors : Handling Global/Common errors
axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("Response Received!!!")
        return response;
        },
        (error)=>{
            if(error.response){
                const status = error.response.status;
                if(status== 401){
                    console.log("Unauthorized Access - Invaild")
                }else if(status== 404){
                    console.log("API Not Found !!!")
                }else if(status == 500){
                    console.log("Server Error !!!")
                }else if(error.request){
                    console.log("Client Error ")
                    return error.request
                    //console.log("No response from service")
            }else{
                console.log("Error: " , error.message)
            }
            return Promise.reject(error)
        }
    }
)

export default axiosInstance;