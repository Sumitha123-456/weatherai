from flask import Flask, render_template, request, jsonify
import requests
import os
from dotenv import load_dotenv

#
app = Flask(__name__)

load_dotenv(dotenv_path=".env")
# API Keys
OPENWEATHER_KEY = os.getenv("OPENWEATHER_KEY")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
print("OPENWEATHER_KEY =", os.getenv("OPENWEATHER_KEY"))

# Home Page
# ====================================

@app.route("/")
def home():
    return render_template("index.html")


# ====================================
# Weather Route
# ====================================

@app.route("/weather/<city>")
def weather(city):

    try:

        url = (
            f"https://api.openweathermap.org/data/2.5/weather"
            f"?q={city}"
            f"&appid={OPENWEATHER_KEY}"
            f"&units=metric"
        )

        response = requests.get(url)

        data = response.json()

        if response.status_code != 200:

            return jsonify({
                "success": False,
                "message": "City not found"
            })

        return jsonify({
            "success": True,
            "city": data["name"],
            "temperature": data["main"]["temp"],
            "humidity": data["main"]["humidity"],
            "pressure": data["main"]["pressure"],
            "wind_speed": data["wind"]["speed"],
            "feels_like": data["main"]["feels_like"],
            "visibility": data["visibility"] / 1000,
            "condition": data["weather"][0]["main"],
            "description": data["weather"][0]["description"],
            "icon": data["weather"][0]["icon"]
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        })


# ====================================
# AI Chat Route
# ====================================

@app.route("/chat", methods=["POST"])
def chat():

    try:

        user_message = request.json.get("message")

        response = requests.post(

            "https://api.groq.com/openai/v1/chat/completions",

            headers={
                "Authorization": f"Bearer {GROQ_API_KEY}",
                "Content-Type": "application/json"
            },

            json={
                "model": "llama-3.3-70b-versatile",

                "messages": [

                    {
                        "role": "system",
                        "content":
                        """
                        You are WeatherAI.

                        Answer:
                        - Weather questions
                        - Coding questions
                        - Career guidance
                        - Student doubts
                        - General AI queries
                        """
                    },

                    {
                        "role": "user",
                        "content": user_message
                    }

                ]
            }
        )

        result = response.json()

        ai_reply = result["choices"][0]["message"]["content"]

        return jsonify({
            "success": True,
            "reply": ai_reply
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "reply": str(e)
        })


# ====================================
# Health Check
# ====================================

@app.route("/health")
def health():

    return jsonify({
        "status": "running",
        "project": "WeatherAI Dashboard"
    })


# ====================================
# Run Flask
# ====================================

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)