export default async function handler(request, response) {
  // 1. Get the city name from the front-end request
  // (e.g., /api/getWeather?city=Kolkata)
  const { city } = request.query;

  // 2. Get your SECRET API key from Vercel's Environment Variables
  const API_KEY = process.env.VITE_OPENWEATHER_API_KEY; // 'process.env' server-e kaj kore

  const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    // 3. Call the real OpenWeather API from the server
    const apiResponse = await fetch(API_URL);
    
    if (!apiResponse.ok) {
      // Pass the error from OpenWeather back to your front-end
      return response.status(apiResponse.status).json({ message: 'City not found or API error' });
    }

    const data = await apiResponse.json();
    
    // 4. Send the weather data (and ONLY the data) back to your front-end
    response.status(200).json(data);

  } catch (error) {
    response.status(500).json({ message: 'Server error' });
  }
}