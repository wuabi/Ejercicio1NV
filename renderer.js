const txtNombre = document.getElementById('txtNombre');
const txtNota1 = document.getElementById('txtNota1');
const txtNota2 = document.getElementById('txtNota2');
const txtNota3 = document.getElementById('txtNota3');
const btnAgregar = document.getElementById('btnAgregar');
const detalleEstudiante = document.getElementById('detalleEstudiante');
const lblTotal = document.getElementById('lblTotal');
const lblPromedioG = document.getElementById('lblPromedioG');
const lblMayor = document.getElementById('lblMayor');
const lblMenor = document.getElementById('lblMenor');
const lblAprobados = document.getElementById('lblAprobados');
const lblReprobados = document.getElementById('lblReprobados');
const mensaje = document.getElementById('mensaje');

let contador = 0;
let sumProms = 0;
let aprobados = 0;
let mayorProm;
let menorProm;
let mayorNom = "";
let menorNom = "";

btnAgregar.addEventListener('click', agregarEstudiante);

function agregarEstudiante() {
    const nombre = txtNombre.value.trim();
    const nota1a = txtNota1.value.trim();
    const nota2a = txtNota2.value.trim();
    const nota3a = txtNota3.value.trim();

    if(nombre === '' || nota1a === '' || nota2a === '' || nota3a === ''){
        mensaje.textContent = 'Por favor, complete todos los campos.';
        return;
    }

    const nota1 = parseFloat(nota1a);
    const nota2 = parseFloat(nota2a);
    const nota3 = parseFloat(nota3a);

    if(isNaN(nota1) || isNaN(nota2) || isNaN(nota3)){
        mensaje.textContent = 'Las notas deben ser numeros validos.';
        return;
    }

    if(nota1 < 0 || nota1 > 100 || nota2 < 0 || nota2 > 100 || nota3 < 0 || nota3 > 100){
        mensaje.textContent = 'Las notas ingresadas deben estar entre 0 y 100.'
        return;
    }

    mensaje.textContent = '';

    const promedioE = (nota1 + nota2 + nota3) / 3;
    let estado = "";

    if(promedioE >= 70){
        estado = "Aprobado";
    } else{
        estado = "Reprobado";
    }

    contador++;
    sumProms += promedioE;

    if(estado === "Aprobado"){
        aprobados++;
    }

    if(contador === 1){
        mayorProm = promedioE;
        menorProm = promedioE;
        mayorNom = nombre;
        menorNom = nombre;
    } else{
        if(promedioE > mayorProm){
            mayorProm = promedioE;
            mayorNom = nombre;
        }

        if(promedioE < menorProm){
            menorProm = promedioE;
            menorNom = nombre;
        }
    }

    const fila = document.createElement('tr');

    fila.innerHTML = `
        <td>${contador}</td>
        <td>${nombre}</td>
        <td>${nota1}</td>
        <td>${nota2}</td>
        <td>${nota3}</td>
        <td>${promedioE.toFixed(2)}</td>
        <td>${estado}</td>
    `;
    
    detalleEstudiante.appendChild(fila);

   const promedioG = sumProms / contador;

    lblTotal.textContent = contador;
    lblPromedioG.textContent = promedioG.toFixed(2);
    lblMayor.textContent = `${mayorNom} - ${mayorProm.toFixed(2)}`;
    lblMenor.textContent = `${menorNom} - ${menorProm.toFixed(2)}`;
    lblAprobados.textContent = aprobados;
    lblReprobados.textContent = contador - aprobados;

    LimpiarCampos();
}

function LimpiarCampos() {
    txtNombre.value = "";
    txtNota1.value = "";
    txtNota2.value = "";
    txtNota3.value = "";
    txtNombre.focus();
}