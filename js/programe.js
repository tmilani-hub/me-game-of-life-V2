let cellules = []; // ne contient que des cellules vivante

let vie_donne_vie = 3;
let vie_min = 2;
let vie_max = 3;

cellules.push(_corp(1, 0), _corp(2, 0), _corp(3, 0));

console.log(cellules);
cellules = gen_cellules(cellules);
console.log(cellules);

cellules = gen_cellules(cellules);
console.log(cellules);

cellules = gen_cellules(cellules);
console.log(cellules);

cellules = gen_cellules(cellules);
console.log(cellules);

// prend en entrée un tableau de cellule ( _corp ) et retourne un nouveau tableau avec chaque cellule leur nombre de voisine et leurs id
function gen_cellules(cellules) {
    let mortes = [];

    cellules.forEach((cellule) => {
        cellule.voisine_id = get_voisines_id_viv(
            get_voisine(cellule.x, cellule.y),
            cellules,
        );

        cellule["next_etat"] = next_etat(cellule, cellules);

        cellule.voisine_id.forEach((elem) => {
            if (!elem.etat) {
                mortes.push(elem);
            }
        });
    });

    mortes = suppr_doublon(mortes);

    mortes.forEach((morte) => {
        morte.voisine_id = get_voisines_id_viv(
            get_voisine(morte.x, morte.y),
            cellules,
        );

        morte["next_etat"] = next_etat(morte, cellules);
    });

    next_gen(cellules);
    next_gen(mortes);

    cellules = transfer(mortes, cellules);

    return cellules;
}

// prend une cellule et retourne true si a la prochaine gen, true elle devient vivante et false si elle meurt (ou reste)
function next_etat(elem /* ! etat ! */, cellules) {
    let total = 0;
    let viv = null;

    if (elem.etat) {
        elem.voisine_id.forEach((voisine) => {
            if (voisine.etat) {
                total++;
            }
        });

        if (total >= vie_min && total <= vie_max) {
            viv = true;
        } else {
            viv = false;
        }
    } else {
        let voisis = get_voisines_id_viv(get_voisine(elem.x, elem.y), cellules);

        voisis.forEach((voisi) => {
            if (voisi.etat) {
                total++;
            }
        });

        viv = total == vie_donne_vie;
    }

    return viv;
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

// retourne un nouveau tableau avec le _corp de chaque voisine qui sera a mettre dans le tableau voisine de l'élément appeler
function get_voisines_id_viv(voisines, cellules) {
    let new_voisines_id_viv = [];
    let expected = 0;

    voisines.forEach((voisine) => {
        cellules.forEach((tab_ELEM) => {
            if (voisine.x == tab_ELEM.x && voisine.y == tab_ELEM.y) {
                new_voisines_id_viv.push({
                    x: voisine.x,
                    y: voisine.y,
                    id: tab_ELEM.id,
                    etat: tab_ELEM.etat,
                });
            }
        });

        expected++;

        if (new_voisines_id_viv.length < expected) {
            new_voisines_id_viv.push({
                x: voisine.x,
                y: voisine.y,
                id: voisine.x + " " + voisine.y,
                etat: false,
            });
        }
    });

    return new_voisines_id_viv;
}

// passe une gen (c'est juste passer)
function next_gen(cellules) {
    cellules.forEach((elem) => {
        elem.etat = elem.next_etat;
        elem.next_etat = null;
    });

    return cellules;
}

function transfer(tab1, tab2) {
    tab1.forEach((elem) => {
        if (elem.etat) {
            tab2.push(elem);
        }
    });

    return tab2;
}

// supprime les doublons d'un tableau
function suppr_doublon(tabs) {
    for (let i = 0; i < tabs.length; i++) {
        for (let o = 0; o < tabs.length; o++) {
            if (tabs[i].id == tabs[o].id) {
                tabs.splice(o, 1);
            }
        }
    }

    return tabs;
}

// créer une cellule qui devra étre mise dans le tableau.
function _corp(X, Y) {
    let new_corp = {
        id: X + " " + Y, // id, sert principalement a rien
        x: X, // position horizontal
        y: Y, // position vertical
        voisine_id: [], // l'id seulement de chaque voisine
        etat: true, // vivante ou morte  (morte = false, vivante = true)
        next_etat: null, // prochain etat de cette cellule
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
}
