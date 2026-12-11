let cellules = [];

// créer une cellule qui devra étre mise dans le tableau.
let _corp = (X, Y, etat) => {
    let new_corp = {
        id: X + " " + Y, // id, sert principalement a rien
        x: X, // position horizontal
        y: Y, // position vertical
        total_voisine: 0, // le nombre total de voisine vivante
        voisine_id: [],
        vivante: etat,
    };

    /*   
    shéma:
          -1,1 | 0,1 | 1,1
          -----|-----|-----
          -1,0 | 0,0 | 1,0
          -----|-----|-----
          -1,-1| 0,-1| 1,-1
    */

    return new_corp;
};

// prend en entrée un tableau de cellule ( _corp ) et retourne un nouveau tableau avec chaque cellule leur nombre de voisine et leurs id
function verrifier_cellule(tab) {
    tab.forEach((element) => {
        get_voisine(element.x, element.y);
    });
}

// retourne un tableau avec les coordonés des 8 voisine
function get_voisine(origine_x, origine_y) {
    let voisines = [];
    let voisine = (X, Y) => {
        return { x: X, y: Y };
    };

    voisines.push(voisine(origine_x - 1, origine_y + 1)); // haut gauche
    voisines.push(voisine(origine_x, origine_y + 1)); // haut millieu
    voisines.push(voisine(origine_x + 1, origine_y + 1)); // haut droite

    voisines.push(voisine(origine_x - 1, origine_y)); // millieu gauche
    // millieu millieu
    voisines.push(voisine(origine_x + 1, origine_y)); // millieu droite

    voisines.push(voisine(origine_x - 1, origine_y - 1)); // bas gauche
    voisines.push(voisine(origine_x, origine_y - 1)); // bas millieu
    voisines.push(voisine(origine_x + 1, origine_y - 1)); // bas droite

    return voisines;
}

console.log(get_voisine(0, 0));
