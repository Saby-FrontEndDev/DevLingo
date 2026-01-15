// Variabile globale per salvare i dati scaricati
// La usiamo come "memoria" per non dover chiedere sempre al server
let tuttiITermini = []; 

// 1. CARICARE I DATI (Come nell'altro progetto)
async function caricaDati() {
    try {
        const response = await fetch('/api/termini');
        tuttiITermini = await response.json(); // Salviamo i dati nella variabile globale
        
        // Appena arrivano i dati, mostriamo tutto
        mostraTermini(tuttiITermini);
        
    } catch (error) {
        console.error("Errore nel caricamento:", error);
    }
}

// 2. FUNZIONE PER DISEGNARE LE CARD SULLO SCHERMO
function mostraTermini(listaDaMostrare) {
    const container = document.getElementById('container-termini');
    container.innerHTML = ''; // Pulisce il contenitore (toglie le vecchie card)

    // Se la lista è vuota (nessun risultato trovato)
    if (listaDaMostrare.length === 0) {
        container.innerHTML = '<p class="text-center text-muted">Nessun termine trovato.</p>';
        return;
    }

    // Per ogni termine nella lista, creiamo l\'HTML
    listaDaMostrare.forEach(term => {
        // Creiamo una colonna Bootstrap
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';

        // Creiamo la card dentro la colonna
        // Nota l'uso di ` ` (backticks) per scrivere HTML su più righe
        col.innerHTML = `
            <div class="term-card">
                <div class="category-badge mb-2">${term.categoria}</div>
                <h3 class="fw-bold font-tech text-primary mb-3">${term.termine}</h3>
                <p class="text-secondary">${term.significato}</p>
            </div>
        `;
        
        container.appendChild(col);
    });
}

// 3. IL FILTRO (La Logica di Ricerca)
// Ascoltiamo l'evento 'input' sulla barra di ricerca
document.getElementById('search-input').addEventListener('input', (e) => {
    const testoCercato = e.target.value.toLowerCase(); // Convertiamo tutto in minuscolo per evitare problemi (A != a)

    // IL CUORE DEL PROGETTO: LA FUNZIONE FILTER
    const terminiFiltrati = tuttiITermini.filter(term => {
        // Controlliamo se il termine O la definizione contengono il testo cercato
        const trovaNelTitolo = term.termine.toLowerCase().includes(testoCercato);
        const trovaNellaDef = term.significato.toLowerCase().includes(testoCercato);
        
        return trovaNelTitolo || trovaNellaDef; // Se uno dei due è vero, tieni la card
    });

    // Ridisegna lo schermo solo con i risultati filtrati
    mostraTermini(terminiFiltrati);
});

// Avvia tutto
caricaDati();