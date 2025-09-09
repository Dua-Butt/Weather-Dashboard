from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os

app = Flask(__name__)
CORS(app)

API_KEY = os.getenv("OPENWEATHER_KEY", "your_api_key_here")

@app.route("/weather", methods=["GET"])
def get_weather():
    city = request.args.get("city")
    if not city:
        return jsonify({"error": "City is required"}), 400

    url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
    response = requests.get(url).json()

    if response.get("cod") != 200:
        return jsonify({"error": "City not found"}), 404

    data = {
        "city": response["name"],
        "temperature": f"{response['main']['temp']}°C",
        "humidity": f"{response['main']['humidity']}%",
        "condition": response["weather"][0]["description"].title(),
        "wind": f"{response['wind']['speed']} m/s"
    }
    return jsonify(data)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
