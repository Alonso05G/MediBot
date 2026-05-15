document.addEventListener("DOMContentLoaded", () => {

    
    const html = document.documentElement;
    const btn = document.getElementById("btnDark");

    if(localStorage.getItem("dark") === "true"){

        html.classList.add("dark");

        btn.innerHTML =
            '<i class="fa fa-sun"></i> Modo Claro';

    }else{

        html.classList.remove("dark");

        btn.innerHTML =
            '<i class="fa fa-moon"></i> Modo Oscuro';
    }

    
    const path = window.location.pathname;

    if (path.includes("dashboard.php")) {
        document.getElementById("btnDashboard")?.classList.add("active");
    }
    if (path.includes("usuarios.php")) {
        document.getElementById("btnUsuarios")?.classList.add("active");
    }
    if (path.includes("ia_panel.php")) {
        document.getElementById("btnIA")?.classList.add("active");
    }
    if (path.includes("reportes.php")) {
        document.getElementById("btnReportes")?.classList.add("active");
    }
    if (path.includes("contactos.php")) {
        document.getElementById("btnContactos")?.classList.add("active");
    }
});


function toggleDark(){

    const html = document.documentElement;

    html.classList.toggle("dark");

    if(html.classList.contains("dark")){
        localStorage.setItem("dark", "true");

        document.getElementById("btnDark").innerHTML =
            '<i class="fa fa-sun"></i> Modo Claro';

    }else{

        localStorage.setItem("dark", "false");

        document.getElementById("btnDark").innerHTML =
            '<i class="fa fa-moon"></i> Modo Oscuro';
    }
}


function irDashboard(){ location="/MediBot/admin/dashboard.php"; }
function irUsuarios(){ location="/MediBot/admin/usuarios.php"; }
function irIA(){ location="/MediBot/admin/ia_panel.php"; }
function irReportes(){ location="/MediBot/admin/reportes.php"; }
function irContactos(){ location="/MediBot/admin/contactos.php"; }


function logout(){
    document.body.classList.add("fade-out");
    setTimeout(() => {
        window.location.href = "/medibot/home.html";
    }, 300);
}


function crearPaginacion({
    tableId,
    prevBtn,
    nextBtn,
    pageIndicator,
    rowsPerPage = 10
}){

    const table = document.getElementById(tableId);

    if(!table) return;

    const tbody = table.querySelector("tbody");

    if(!tbody) return;

    let currentPage = 1;

    function render(){

        const rows = Array.from(tbody.querySelectorAll("tr"));

        const totalPages =
            Math.ceil(rows.length / rowsPerPage) || 1;

        rows.forEach((row,index) => {

            const start = (currentPage - 1) * rowsPerPage;
            const end = start + rowsPerPage;

            row.style.display =
                index >= start && index < end
                ? ""
                : "none";
        });

        const indicator =
            document.getElementById(pageIndicator);

        if(indicator){
            indicator.innerText =
                `Página ${currentPage} de ${totalPages}`;
        }

        const prev =
            document.getElementById(prevBtn);

        const next =
            document.getElementById(nextBtn);

        if(prev){
            prev.disabled = currentPage === 1;
        }

        if(next){
            next.disabled = currentPage === totalPages;
        }
    }

    document
    .getElementById(prevBtn)
    ?.addEventListener("click", () => {

        if(currentPage > 1){
            currentPage--;
            render();
        }
    });

    document
    .getElementById(nextBtn)
    ?.addEventListener("click", () => {

        const rows =
            tbody.querySelectorAll("tr");

        const totalPages =
            Math.ceil(rows.length / rowsPerPage);

        if(currentPage < totalPages){
            currentPage++;
            render();
        }
    });


    const observer = new MutationObserver(() => {
        currentPage = 1;
        render();
    });

    observer.observe(tbody,{
        childList:true
    });

    render();
}