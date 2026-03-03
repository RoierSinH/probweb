function calcular(){
    datos = document.getElementById("dataInput").value
        .split(",")
        .map(x => Number(x.trim()))
        .filter(x => !isNaN(x)); // ✅ CORRECTO

    if(datos.length < 20){
        alert("Mínimo 20 datos");
        return;
    }

    datos.sort((a,b)=>a-b);

    let media = datos.reduce((a,b)=>a+b,0)/datos.length;

    let mediana = datos.length%2==0 ?
    (datos[datos.length/2-1]+datos[datos.length/2])/2 :
    datos[Math.floor(datos.length/2)];

    freq = {};
    datos.forEach(x => freq[x] = (freq[x] || 0) + 1);

    let moda = Object.keys(freq).length > 0
        ? Object.keys(freq).reduce((a,b)=>freq[a]>freq[b]?a:b)
        : "N/A";

    document.getElementById("media").innerText = media.toFixed(2);
    document.getElementById("mediana").innerText = mediana;
    document.getElementById("moda").innerText = moda;
    document.getElementById("min").innerText = datos[0];
    document.getElementById("max").innerText = datos[datos.length-1];
    document.getElementById("rango").innerText = datos[datos.length-1]-datos[0];

    tabla();
    graficas();
}