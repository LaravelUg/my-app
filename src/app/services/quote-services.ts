import axios from 'axios'
export const getQuotes = async () => {
    const response = await axios.get('https://dummyjson.com/quotes');
    return response.data;
}