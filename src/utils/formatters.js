// Utilidades de formateo

export const formatCurrency = (value) => {
    const number = parseFloat(value);
    if (isNaN(number)) return value;
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 2
    }).format(number);
};

export const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;

    return new Intl.DateTimeFormat('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }).format(date);
};

// Mapa de traducción de encabezados
export const translationMap = {
    "Quincena": "Quincena",
    "Principal amount": "Capital",
    "Fee": "Comisión",
    "Tax": "Impuesto",
    "Amount due": "Total a Pagar",
    "Refunded": "Reembolsado",
    "Amount paid": "Pagado",
    "Late fees": "Cargos por Mora",
    "Accumulated outstanding": "Saldo Acumulado",
    "Total": "Total Final",
    "Settled at": "Fecha de Liquidación"
};

// Columnas que deben formatearse como moneda
export const currencyColumns = [
    "Capital",
    "Comisión",
    "Impuesto",
    "Total a Pagar",
    "Reembolsado",
    "Pagado",
    "Cargos por Mora",
    "Saldo Acumulado",
    "Total Final"
];

// Columnas que deben formatearse como fecha
export const dateColumns = ["Quincena", "Fecha de Liquidación"];
