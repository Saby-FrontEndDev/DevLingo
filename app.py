from flask import Flask, render_template, jsonify

app = Flask(__name__)

# --- LEZIONE DI PYTHON ---
# Questa è una LISTA di DIZIONARI.
# Immaginala come un foglio Excel:
# Ogni riga (Dizionario) ha delle colonne ('termine', 'significato', 'categoria')
termini = [
    {
        'id': 1, 
        'termine': 'Frontend', 
        'significato': 'La parte del sito che l\'utente vede e con cui interagisce (HTML, CSS, JS).',
        'categoria': 'Sviluppo Web'
    },
    {
        'id': 2, 
        'termine': 'Backend', 
        'significato': 'Il motore del sito, dove girano i dati e la logica (Python, Node, Java).',
        'categoria': 'Sviluppo Web'
    },
    {
        'id': 3, 
        'termine': 'API', 
        'significato': 'Application Programming Interface. Un cameriere che porta i dati dal server al client.',
        'categoria': 'Concetti'
    },
    {
        'id': 4, 
        'termine': 'Bug', 
        'significato': 'Un errore nel codice che impedisce al programma di funzionare come previsto.',
        'categoria': 'Generale'
    }
]

@app.route('/')
def home():
    return render_template('index.html')

# Creiamo l'API per dare i dati al JavaScript
@app.route('/api/termini')
def get_termini():
    return jsonify(termini)

if __name__ == '__main__':
    app.run(debug=True)