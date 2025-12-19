let mat = [];   
let pC = null;  
let lock = false; 
const nomiImg = [
    "gatto.jpeg",    
    "cane.jpeg",     
    "bue.png",    
    "elefante.png",   
    "pantera.png",     
    "pappagallo.png",
    "tigre.png",
    "topo.png",
    "cavallo.jpg",
    "coniglio.png",
    "criceto.png",
    "luna.png",
    "ords.png",
    "pecora.png",
    "pesce.png",
    "saturno.jpg",
    "scimmia.png",
    "terra.jpg",
    "auto.png",
    "volpe.png",
    "zebra.png",
    "razzo.jpg",
    "fungo.jpg",
    "albero.jpg",
    "sole.png",
    "serpente.png",
    "farfalla.png",
    "pinguino.png",
    "rana.png",
    "giraffa.png",
    "leone.png",
    "maiale.png"

];
function tabella() {
    let diff = document.getElementById('difficoltà').value;
    let R, C; 

    if (diff == "facile") {
         R = 4; C = 4;
         }else if (diff == "media") {
             R = 6; C = 6;
             }else {
                 R = 8; C = 8; 
                }
    creaMat(R, C);
    disegna(R, C);
}

function creaMat(R, C) {
    mat = [];
    let vec = []; 
    let n = R * C; 

    for (let i = 1; i <= n / 2; i++) {
        vec.push(i);
        vec.push(i);
    }
    for (let i = 0; i < R; i++) {
        let riga = [];
        
        for (let j = 0; j < C; j++) {
            // Indice casuale
            let k = Math.floor(Math.random() * vec.length);
            riga.push(vec[k]);
            vec.splice(k, 1); 
        }
        mat.push(riga);
    }
}

function disegna(R, C) {
    let str = "<caption>MEMORY</caption><tbody>";

    for (let i = 0; i < R; i++) {
        str += "<tr>";
        for (let j = 0; j < C; j++) {
            str += `
                <td> 
                    <button 
                        class="carta" data-r="${i}" data-c="${j}" onclick="scelta(this)"> 
                        ? 
                    </button> 
                </td>`;
        }
        str += "</tr>";
    }
    str += "</tbody>";
    document.getElementById("tab").innerHTML = str;
}
function scelta(el) { 
    
    if (lock || el.classList.contains("scoperta") || el.classList.contains("verde")) return;

    let r = el.dataset.r;
    let c = el.dataset.c;
    let val = mat[r][c]; 
    let nomeFile = nomiImg[val - 1]; 
    

    el.innerHTML = `<img src="IMG/${nomeFile}">`; 
    el.classList.add("scoperta"); 

    if (pC === null) {
        pC = el; 
    } else {
        let val1 = mat[pC.dataset.r][pC.dataset.c];

        if (val === val1) { 
            // INDOVINATO
            el.classList.add("verde");
            pC.classList.add("verde");
            
            el.classList.remove("scoperta");
            pC.classList.remove("scoperta");

            pC = null; 
        } else {
            // SBAGLIATO
            lock = true; 
            
            setTimeout(function() {
                el.innerHTML = "?";
                el.classList.remove("scoperta");
                
                pC.innerHTML = "?";
                pC.classList.remove("scoperta");
                
                pC = null;
                lock = false; 
            }, 1000);
        }
    }
}