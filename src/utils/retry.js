import axios from 'axios';


export async function callApiWithRetry(axiosConfig, retries = 3, delay = 1000) {
  let lastError;
 
  for (let i = 0; i < retries; i++) {
    try {
      const response = await axios(axiosConfig);
      return response.data; 
    } catch (error) {
      lastError = error;
      console.log(`Attempt ${i + 1} failed. Retrying in ${delay / 1000}s...`);
      
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
  throw lastError;
}