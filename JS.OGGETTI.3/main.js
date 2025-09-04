let bowling = {
    'players': [
        {'name': 'Livio', 'scores': []},
        {'name': 'Paola', 'scores': []},
        {'name': 'Filippo', 'scores': []},
        {'name': 'Giuseppe', 'scores': []},
        {'name': 'Alberto', 'scores': []},
        {'name': 'Lucrezia', 'scores': []}
    ],
    
    creaPunteggioCasuale: function(){
        this.players.forEach(giocatore => {
            for (let i=1; i<=10;i++){
                giocatore.scores.push(Math.floor(Math.random() * (10 - 1 +1) + 1))
            }
            console.log(giocatore.scores);
            
        })
        
    },
    
    newPlayer: function(nomegiocatore){
        let newplayer = {name: nomegiocatore, scores:[] }
        for (let i=1; i<=10;i++){
            newplayer.scores.push(Math.floor(Math.random() * (10 - 1 +1) + 1))
        }
        this.players.push(newplayer)
        console.log(newplayer.scores);
        
    },
    
    punteggioMassimo: function(){
        this.players.forEach(giocatore => {
            let tot = giocatore.scores.reduce((acc, num) => acc + val)
            giocatore.totale = tot
        })
        this.players.sort((a,b) => b.totale - a.totale)
        
    },
    
    winner: function(){
        let vincitore = this.players[0]
        console.log(`Vince la partita ${vincitore.name}`)
    }
    
    
    
    
}

bowling.creaPunteggioCasuale();
bowling.newPlayer('Pierfrancesco');
bowling.winner();










