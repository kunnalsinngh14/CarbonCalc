import sqlite3
from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

DATABASE = 'database.db'

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
client = None
if api_key:
    client = genai.Client(api_key=api_key)

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with app.app_context():
        db = get_db()
        with open('schema.sql', mode='r') as f:
            db.cursor().executescript(f.read())
        db.commit()



@app.route('/api/calculate', methods=['POST'])
def calculate_emissions():
    data = request.json
    category = data.get('category')
    
    if not category:
        return jsonify({"error": "category is required"}), 400

    emissions = 0
    if category == 'electricity':
        kwh = float(data.get('kwh', 0))
        source = data.get('source', 'grid')
        residents = int(data.get('residents', 1))
        factor = 0.85 if source == 'grid' else 0.05
        emissions = ((kwh * factor) / residents) / 2000
    elif category == 'flight':
        hours = float(data.get('hours', 0))
        flight_class = data.get('flightClass', 'economy')
        flight_type = data.get('type', 'round_trip')
        
        base = hours * 0.1
        class_mult = 2.5 if flight_class == 'business' else 1.0
        type_mult = 2.0 if flight_type == 'round_trip' else 1.0
        
        emissions = base * class_mult * type_mult
    elif category == 'motorbike':
        distance = float(data.get('distance', 0))
        engine = data.get('engine', 'medium')
        
        factors = {
            'small': 0.00015,
            'medium': 0.00020,
            'large': 0.00030
        }
        factor = factors.get(engine, 0.00020)
        emissions = distance * factor
    elif category == 'car':
        distance = float(data.get('distance', 0))
        fuel = data.get('fuel', 'gasoline')
        
        factors = {
            'gasoline': 0.00040,
            'diesel': 0.00045,
            'electric': 0.00015
        }
        factor = factors.get(fuel, 0.00040)
        emissions = distance * factor
    
    return jsonify({"emissions_tons": round(emissions, 2)})



@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    message = data.get('message', '')
    history = data.get('history', [])
    
    if not api_key:
        return jsonify({"response": "Error: Gemini API key not configured."})
        
    try:
        # Simple prompt approach
        prompt = "You are EcoMind, a friendly sustainability assistant. Keep answers helpful and concise.\n"
        for msg in history[-5:]: # Last 5 messages
            role = "User" if msg['role'] == 'user' else "EcoMind"
            prompt += f"{role}: {msg['text']}\n"
            
        prompt += f"User: {message}\nEcoMind:"
        
        response = client.models.generate_content(
            model='gemini-2.0-flash-lite',
            contents=prompt,
        )
        return jsonify({"response": response.text.strip()})
    except Exception as e:
        return jsonify({"response": f"Sorry, I ran into an error: {str(e)}"}), 500

if __name__ == '__main__':
    if not os.path.exists(DATABASE):
        init_db()
    app.run(debug=True, port=5000)
