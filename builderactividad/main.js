import { BuilderForm } from './builder.js';

let mainContent = document.getElementById("main-content");
let mainContent2 = document.getElementById("main-content-2");

const strLista = ["elemento1", "elemento2", "elemento3"];

function crearFormulario() {
    const builder = new BuilderForm();

    const showName = !!(document.getElementById('opt-name') && document.getElementById('opt-name').checked);
    const showLast = !!(document.getElementById('opt-lastname') && document.getElementById('opt-lastname').checked);
    const showEmail = !!(document.getElementById('opt-email') && document.getElementById('opt-email').checked);
    const showList = !!(document.getElementById('opt-showlist') && document.getElementById('opt-showlist').checked);

    if (showName) builder.addFieldName("Ej: María");
    if (showLast) builder.addFieldLastNmae("Ej: Pérez");
    if (showEmail) builder.addFieldEmail("ejemplo@correo.com");
    if (showList) builder.addList(strLista);

    const html = builder.build();
    if (!mainContent) mainContent = document.getElementById("main-content");
    if (mainContent) mainContent.innerHTML = html;
    else console.warn('Elemento con id "main-content" no encontrado.');
}

function crearFormularioConjunto() {
    const builder = new BuilderForm();
    // Leer opciones del UI para el formulario conjunto
    const showCompany = !!(document.getElementById('opt-conjunto-company') && document.getElementById('opt-conjunto-company').checked);
    const showPhone = !!(document.getElementById('opt-conjunto-phone') && document.getElementById('opt-conjunto-phone').checked);
    const showAddress = !!(document.getElementById('opt-conjunto-address') && document.getElementById('opt-conjunto-address').checked);
    const showCountries = !!(document.getElementById('opt-conjunto-countries') && document.getElementById('opt-conjunto-countries').checked);

    if (showCompany) builder.addFieldCompany("ACME S.A.");
    if (showPhone) builder.addFieldPhone("+52 55 1234 5678");
    if (showAddress) builder.addFieldAddress("Calle Falsa 123, CDMX");
    if (showCountries) builder.addFieldCountries(["México","España","Argentina","Chile","Colombia"]);

    const html = builder.build();
    if (!mainContent2) mainContent2 = document.getElementById('main-content-2');
    if (mainContent2) mainContent2.innerHTML = html;
}

// Exponer funciones globalmente para consola
window.crearFormulario = crearFormulario;
window.crearFormularioConjunto = crearFormularioConjunto;

// Inicialización y bindings
document.addEventListener('DOMContentLoaded', function() {
    mainContent = document.getElementById("main-content");
    mainContent2 = document.getElementById("main-content-2");

    const btn = document.getElementById('btn-action-form');
    if (btn) btn.addEventListener('click', function(e){ e.preventDefault(); crearFormulario(); });

    const btn2 = document.getElementById('btn-action-conjunto');
    if (btn2) btn2.addEventListener('click', function(e){ e.preventDefault(); crearFormularioConjunto(); });

    crearFormulario();
});