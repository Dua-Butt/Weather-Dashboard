import axios from "axios";

const API_URL = "http://localhost:5000/weather";

const getWeather = async (city) => {
  try {
    const res = await axios.get(API_URL, { params: { city } });
    return res.data;
  } catch (error) {
    return { error: "City not found or server error" };
  }
};

export default getWeather;
