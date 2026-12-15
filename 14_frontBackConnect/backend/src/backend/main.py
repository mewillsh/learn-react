from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def send_greet():
    return {"massage":"Hello World"}

@app.get("/api/jokes")
def jokes():
  jokes = [
        {
            "id": 1,
            "setup": "Why do programmers prefer dark mode?",
            "punchline": "Because light attracts bugs!"
        },
        {
            "id": 2,
            "setup": "Why did the developer go broke?",
            "punchline": "Because he used up all his cache!"
        },
        {
            "id": 3,
            "setup": "Why do Java developers wear glasses?",
            "punchline": "Because they can't C#!"
        },
        {
            "id": 4,
            "setup": "Why was the JavaScript developer sad?",
            "punchline": "Because he didn't Node how to Express himself!"
        },
        {
            "id": 5,
            "setup": "Why did the computer get cold?",
            "punchline": "Because it left its Windows open!"
        },
        {
            "id": 6,
            "setup": "Why do Python programmers have low self-esteem?",
            "punchline": "Because they're constantly comparing themselves to others!"
        },
        {
            "id": 7,
            "setup": "Why did the database administrator leave his wife?",
            "punchline": "She had too many relationships!"
        },
        {
            "id": 8,
            "setup": "Why was the function feeling lonely?",
            "punchline": "Because nobody was calling it!"
        },
        {
            "id": 9,
            "setup": "Why did the programmer quit his job?",
            "punchline": "Because he didn't get arrays!"
        }
    ]
  return jokes