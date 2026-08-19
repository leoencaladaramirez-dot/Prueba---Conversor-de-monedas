const apiURL = "https://mindicador.cl/api";

// Referencias DOM
const inputMonto = document.querySelector("#monto");
const selectMoneda = document.querySelector("#moneda");
const btnBuscar = document.querySelector("#btn-buscar");
const txtResultado = document.querySelector("#resultado");
const txtError = document.querySelector("#error-msg");

let chartInstance = null; 


const getMonedas = async (moneda) => {
  try {
    txtError.textContent = "";
    const res = await fetch(`${apiURL}/${moneda}`);
    
    if (!res.ok) {
      throw new Error(`Error HTTP: ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    txtError.textContent = `Error al consultar la API: ${error.message}`;
    return null;
  }
};


const convertirMoneda = async () => {
  const monto = Number(inputMonto.value);
  const monedaSeleccionada = selectMoneda.value;


  if (!monto || monto <= 0) {
    txtError.textContent = "Por favor ingrese un monto válido mayor a 0.";
    return;
  }

  if (!monedaSeleccionada) {
    txtError.textContent = "Por favor seleccione una moneda.";
    return;
  }

  const data = await getMonedas(monedaSeleccionada);

  if (data && data.serie && data.serie.length > 0) {
    const valorActual = data.serie[0].valor;
    const resultadoCalculado = (monto / valorActual).toFixed(2);

    txtResultado.textContent = `Resultado: $${resultadoCalculado}`;

  
    renderGrafico(data.serie);
  }
};


const renderGrafico = (serie) => {
  
  const ultimos10Dias = serie.slice(0, 10).reverse();

  const labels = ultimos10Dias.map((item) => {
    const fecha = new Date(item.fecha);
    return `${fecha.getDate()}/${fecha.getMonth() + 1}/${fecha.getFullYear()}`;
  });

  const valores = ultimos10Dias.map((item) => item.valor);

  const ctx = document.getElementById("grafico-historial").getContext("2d");

  
  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Historial últimos 10 días",
          data: valores,
          borderColor: "#0284c7",
          backgroundColor: "rgba(2, 132, 199, 0.1)",
          borderWidth: 2,
          fill: true,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          position: "top"
        }
      },
      scales: {
        y: {
          beginAtZero: false
        }
      }
    }
  });
};


btnBuscar.addEventListener("click", convertirMoneda);