export default async function handler(request, response) {
  // --- DEBUGGING CODE START ---
  const API_KEY = process.env.OPENWEATHER_API_KEY;

  // This log will appear in your Vercel Functions log.
  console.log("Serverless Function is using API Key:", API_KEY);

  // If the key is missing or undefined, send a clear error back to the browser.
  if (!API_KEY) {
    console.error("CRITICAL ERROR: The OPENWEATHER_API_KEY environment variable is missing!");
    return response.status(500).json({ 
      message: "Server Configuration Error: The API Key is not set on the server." 
    });
  }
  // --- DEBUGGING CODE END ---

  const { city } = request.query;
  const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const apiResponse = await fetch(API_URL);
    
    // Check if the API key was rejected by OpenWeatherMap
    if (apiResponse.status === 401) {
        console.error("OpenWeatherMap rejected the API key.");
        return response.status(401).json({ message: "The API key provided was rejected by the weather service." });
    }

    if (!apiResponse.ok) {
      return response.status(apiResponse.status).json({ message: "Error fetching weather from the service." });
    }

    const data = await apiResponse.json();
    response.status(200).json(data);

  } catch (error) {
    console.error("Catch block error:", error);
    response.status(500).json({ message: "An unexpected error occurred on the server." });
  }
}
