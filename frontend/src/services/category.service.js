export const productCategory=async()=>{
    try {
       const response=await fetch('https://dummyjson.com/products/categories');
       return await response.json(); 
    } catch (error) {
       return error; 
    }
}