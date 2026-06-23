const inicio = new Date("2019-06-23");

function actualizarContador() {

    const hoy = new Date();

    const diferencia = hoy - inicio;

    const totalDias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const totalHoras = Math.floor(diferencia / (1000 * 60 * 60));
    const totalMinutos = Math.floor(diferencia / (1000 * 60));

    let años = hoy.getFullYear() - inicio.getFullYear();
    let meses = hoy.getMonth() - inicio.getMonth();
    let dias = hoy.getDate() - inicio.getDate();

    if (dias < 0) {
        meses--;
        const ultimoMes = new Date(
            hoy.getFullYear(),
            hoy.getMonth(),
            0
        ).getDate();

        dias += ultimoMes;
    }

    if (meses < 0) {
        años--;
        meses += 12;
    }

    document.getElementById("tiempo").innerHTML = `
        ${años} años
        <br><br>
        📅 ${totalDias.toLocaleString()} días juntos
        <br>
        ⏰ ${totalHoras.toLocaleString()} horas compartidas
        <br>
        💕 ${totalMinutos.toLocaleString()} minutos de amor
    `;
}

actualizarContador();

function crearCorazon(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * window.innerWidth + "px";

    heart.style.fontSize =
        (Math.random() * 20 + 15) + "px";

    heart.style.animationDuration =
        (Math.random() * 3 + 3) + "s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);
}

setInterval(crearCorazon,250);
