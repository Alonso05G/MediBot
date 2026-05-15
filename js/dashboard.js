Chart.defaults.responsive = true;
Chart.defaults.maintainAspectRatio = false;

document.addEventListener("DOMContentLoaded", () => {
    cargarDashboard();

    const observer = new MutationObserver(() => {
      actualizarGraficos();
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    });
});

function cargarDashboard(){
    fetch("api_dashboard.php")
    .then(res => res.json())
    .then(data => {

        window.dashboardData = data;

        setText("usuarios", data.usuarios);
        setText("conversaciones", data.conversaciones);
        setText("rating", data.rating);

        renderTabla(data.feedback);

        crearGrafico(data.ratings);
        crearGraficoLinea(data.fechas, data.totales);
    });
}

function setText(id, val){
    const el = document.getElementById(id);
    if(el) el.innerText = val;
}

function renderTabla(data){

    const tabla = document.getElementById("feedback");

    if(!tabla) return;

    tabla.innerHTML = data.map(f => {

        let estrellas = "⭐".repeat(f.rating);

        return `
        <tr>
            <td>
                ${f.rating} 
                <span class="stars-table">${estrellas}</span>
            </td>

            <td>${f.comentario}</td>

            <td>${f.fecha ?? '-'}</td>
        </tr>
        `;

    }).join("");

    crearPaginacion({
        tableId:"tablaFeedback",
        prevBtn:"prevFeedback",
        nextBtn:"nextFeedback",
        pageIndicator:"paginaFeedback"
    });
}

let chartBar;
let chartLinea;

function crearGrafico(ratings){
    const canvas = document.getElementById("chartBar");
    if(!canvas) return;

    const c = getChartColors();

    if(chartBar) chartBar.destroy();

    chartBar = new Chart(canvas, {
        type: "bar",
        data: {
            labels: ["1⭐","2⭐","3⭐","4⭐","5⭐"],
            datasets: [{
                data: ratings,
                backgroundColor: c.line
            }]
        },
        options: getChartOptions(c)
    });
}

function crearGraficoLinea(fechas, totales){
    const canvas = document.getElementById("chartLine");
    if(!canvas) return;

    const c = getChartColors();

    if(chartLinea) chartLinea.destroy();

    chartLinea = new Chart(canvas, {
        type: "line",
        data: {
            labels: fechas,
            datasets: [{
                label: "Consultas",
                data: totales,
                borderColor: c.line,
                backgroundColor: c.fill,
                tension: 0.4,
                fill: true
            }]
        },
        options: getChartOptions(c)
    });
}

function getChartColors(){

    const dark = document.documentElement.classList.contains("dark");

    return {
        text: dark ? "#ffffff" : "#000000",
        grid: dark
            ? "rgba(255,255,255,0.08)"
            : "rgba(0,0,0,0.08)",

        line: dark ? "#38bdf8" : "#3b82f6",

        fill: dark
            ? "rgba(56,189,248,0.20)"
            : "rgba(59,130,246,0.20)"
    };
}

function getChartOptions(c){
    return {
        plugins: {
            legend: {
                labels: { color: c.text }
            }
        },
        scales: {
            x: {
                ticks: { color: c.text },
                grid: { color: c.grid }
            },
            y: {
                ticks: { color: c.text },
                grid: { color: c.grid }
            }
        }
    };
}

function actualizarGraficos(){
    if(!window.dashboardData) return;

    crearGrafico(window.dashboardData.ratings);
    crearGraficoLinea(
        window.dashboardData.fechas,
        window.dashboardData.totales
    );
}