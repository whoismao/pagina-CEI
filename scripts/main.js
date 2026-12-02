(function () {
  'use strict';

  const ZONA_VE = 'America/Caracas';
  const anioDinamico = new Date().getFullYear();
  
  // CONFIGURACIÓN DE EVENTOS
  const eventos = [
    { 
      fecha: `${anioDinamico}-12-14`, 
      titulo: "CEI Flash Talks" 
    }
  ];

  let mesActualCalendario = 0;
  let anioActualCalendario = 0;

  function fechaVenezuela() {
    const partes = new Intl.DateTimeFormat('en-CA', {
      timeZone: ZONA_VE,
      year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const map = Object.fromEntries(partes.map(p => [p.type, p.value]));
    return new Date(Number(map.year), Number(map.month) - 1, Number(map.day));
  }

  function actualizarRelojVenezuela() {
    const el = document.getElementById('reloj-venezuela');
    if (!el) return;
    const opciones = {
      timeZone: ZONA_VE,
      dateStyle: 'medium',
      timeStyle: 'medium'
    };
    el.textContent = new Intl.DateTimeFormat('es-VE', opciones).format(new Date());
  }

  function generarCalendario(mes, anio) {
    const gridDias = document.getElementById('dias-grid');
    const mesAnio = document.getElementById('mes-año');
    if (!gridDias || !mesAnio) return;

    const hoy = fechaVenezuela();
    const diaActual = hoy.getDate();
    const esMesActual = (mes === hoy.getMonth() && anio === hoy.getFullYear());

    const nombresMeses = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    mesAnio.textContent = `${nombresMeses[mes]} ${anio}`;

    const primerDiaMes = new Date(anio, mes, 1).getDay();
    const diasEnMes = new Date(anio, mes + 1, 0).getDate();
    const inicioSemana = (primerDiaMes === 0) ? 6 : primerDiaMes - 1;

    gridDias.innerHTML = '';

    for (let i = 0; i < inicioSemana; i++) {
      const vacio = document.createElement('div');
      vacio.className = 'dia-vacio';
      vacio.setAttribute('aria-hidden', 'true');
      gridDias.appendChild(vacio);
    }

    for (let i = 1; i <= diasEnMes; i++) {
      const diaElem = document.createElement('div');
      diaElem.className = 'dia-numero';
      diaElem.textContent = i;

      if (esMesActual && i === diaActual) {
        diaElem.classList.add('hoy');
        diaElem.setAttribute('aria-current', 'date');
      }

      const mesStr = String(mes + 1).padStart(2, '0');
      const diaStr = String(i).padStart(2, '0');
      const fechaStr = `${anio}-${mesStr}-${diaStr}`;

      const eventoEncontrado = eventos.find(ev => ev.fecha === fechaStr);
      
      if (eventoEncontrado) {
        diaElem.classList.add('evento');
        const tooltip = document.createElement('span');
        tooltip.className = 'tooltip-evento';
        tooltip.textContent = eventoEncontrado.titulo;
        diaElem.appendChild(tooltip);
      }

      gridDias.appendChild(diaElem);
    }
  }

  function cambiarMes(delta) {
    mesActualCalendario += delta;
    if (mesActualCalendario > 11) {
      mesActualCalendario = 0;
      anioActualCalendario++;
    } else if (mesActualCalendario < 0) {
      mesActualCalendario = 11;
      anioActualCalendario--;
    }
    generarCalendario(mesActualCalendario, anioActualCalendario);
  }

  document.addEventListener('DOMContentLoaded', () => {
    actualizarRelojVenezuela();
    setInterval(actualizarRelojVenezuela, 1000);

    const hoy = fechaVenezuela();
    mesActualCalendario = hoy.getMonth();
    anioActualCalendario = hoy.getFullYear();
    
    generarCalendario(mesActualCalendario, anioActualCalendario);

    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    
    if (btnPrev) btnPrev.addEventListener('click', () => cambiarMes(-1));
    if (btnNext) btnNext.addEventListener('click', () => cambiarMes(1));
  });
})();