const apiURL = 'https://v6.exchangerate-api.com/v6/1c019de6f0da29f80756824d/latest/USD';

async function convertir() {
    const monto = parseFloat(document.getElementById('usd').value);
    if (isNaN(monto) || monto <= 0) {
        document.getElementById('resultados').innerText = 'Ingrese un monto válido en USD.';
        return;
    }
    try {
        const respuesta = await fetch(apiURL);
        if (!respuesta.ok) throw new Error('Error al conectar con la API');
        const datos = await respuesta.json();
        const guaranies = monto * datos.conversion_rates.PYG;
        const pesos = monto * datos.conversion_rates.ARS;
        const reales = monto * datos.conversion_rates.BRL;
        document.getElementById('resultados').innerHTML = `
            <p>Guaraníes (PYG): <span style="color:green;">${guaranies.toLocaleString()}</span></p>
            <p>Peso Argentino (ARS): <span style="color:blue;">${pesos.toLocaleString()}</span></p>
            <p>Real Brasileño (BRL): <span style="color:purple;">${reales.toLocaleString()}</span></p>
        `;
    } catch (error) {
        document.getElementById('resultados').innerText = 'No se pudieron cargar los datos.';
    }
}

document.getElementById('convertir').addEventListener('click', convertir);