'use strict';

function moyenne(scores) {
    const total = scores.reduce((somme, score) => somme + score, 0);
    return total / scores.length;
}

function competition(scoresDauphines, scoresKoalas) {
    const moyenneDauphines = moyenne(scoresDauphines);
    const moyenneKoalas = moyenne(scoresKoalas);

    console.log(`Moyenne des Dauphines : ${moyenneDauphines}`);
    console.log(`Moyenne des Koalas : ${moyenneKoalas}`);

    if (moyenneDauphines > moyenneKoalas && moyenneDauphines > 100) {
        console.log('Les Dauphines gagnent le trophée !');
    } else if (moyenneKoalas > moyenneDauphines && moyenneKoalas > 100) {
        console.log('Les Koalas gagnent le trophée !');
    } else if (
        moyenneDauphines === moyenneKoalas &&
        moyenneDauphines > 100
    ) {
        console.log('Égalité : les deux équipes gagnent le trophée.');
    } else {
        console.log("Il n'y a pas de gagnant.");
    }
}

const parties = [
    {
        dauphines: [96, 108, 89],
        koalas: [88, 91, 110],
    },
    {
        dauphines: [97, 112, 101],
        koalas: [109, 95, 123],
    },
    {
        dauphines: [97, 112, 101],
        koalas: [109, 95, 106],
    },
];

parties.forEach((partie, index) => {
    console.log(`\n--- Données de test ${index + 1} ---`);
    competition(partie.dauphines, partie.koalas);
});
