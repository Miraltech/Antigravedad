import { useState, useCallback } from 'react';
import Papa from 'papaparse';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

import Header from './components/Header';
import UploadArea from './components/UploadArea';
import DataTable from './components/DataTable';
import {
  formatCurrency,
  formatDate,
  translationMap,
  currencyColumns,
  dateColumns
} from './utils/formatters';

function App() {
  const [data, setData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [fileName, setFileName] = useState(null);
  const [processing, setProcessing] = useState(false);

  const processFile = useCallback((file) => {
    setProcessing(true);
    setFileName(file.name);

    Papa.parse(file, {
      header: false,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const rawData = results.data;
          if (rawData.length < 2) {
            alert("El archivo parece estar vacío o no tiene formato válido.");
            setProcessing(false);
            return;
          }

          const originalHeaders = rawData[0];
          const validIndices = [];
          const cleanHeaders = [];

          originalHeaders.forEach((header, index) => {
            const trimmedHeader = header?.trim();
            if (trimmedHeader && trimmedHeader !== "") {
              validIndices.push(index);
              cleanHeaders.push(translationMap[trimmedHeader] || trimmedHeader);
            }
          });

          // Inserción de columna "TOTAL A PAGAR AJUSTADO"
          const refundIndex = cleanHeaders.indexOf("Reembolsado");
          if (refundIndex !== -1) {
            cleanHeaders.splice(refundIndex + 1, 0, "TOTAL A PAGAR AJUSTADO");
          }

          const cleanRows = rawData.slice(1).map(row => {
            const cleanRow = {};
            let amountDueVal = 0;
            let refundedVal = 0;

            validIndices.forEach((colIndex, i) => {
              let cellValue = row[colIndex];
              const originalHeaderName = originalHeaders[colIndex]?.trim();
              const headerKey = translationMap[originalHeaderName] || originalHeaderName;

              if (headerKey === "Total a Pagar") {
                amountDueVal = parseFloat(cellValue) || 0;
              }
              if (headerKey === "Reembolsado") {
                // Valor absoluto para corregir el signo negativo del CSV
                refundedVal = Math.abs(parseFloat(cellValue) || 0);
                cellValue = refundedVal.toString();
              }

              if (dateColumns.includes(headerKey)) {
                cellValue = formatDate(cellValue);
              } else if (currencyColumns.includes(headerKey)) {
                cellValue = formatCurrency(cellValue);
              }

              cleanRow[headerKey] = cellValue;
            });

            // Cálculo correcto de la resta
            const adjustedValue = amountDueVal - refundedVal;
            cleanRow["TOTAL A PAGAR AJUSTADO"] = formatCurrency(adjustedValue);

            return cleanRow;
          });

          setHeaders(cleanHeaders);
          setData(cleanRows);
        } catch (error) {
          console.error(error);
          alert("Hubo un error al procesar el archivo.");
        } finally {
          setProcessing(false);
        }
      }
    });
  }, []);

  const handleClear = () => {
    setData([]);
    setHeaders([]);
    setFileName(null);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF('l', 'mm', 'a4'); // Landscape

    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, 297, 20, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text(`Desglose Financiero - ${fileName}`, 14, 13);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.text(`Generado el: ${new Date().toLocaleDateString()}`, 14, 30);

    const tableBody = data.map(row => headers.map(header => row[header]));

    doc.autoTable({
      head: [headers],
      body: tableBody,
      startY: 35,
      theme: 'grid',
      styles: { fontSize: 7, cellPadding: 2, halign: 'center' },
      headStyles: { fillColor: [37, 99, 235], textColor: 255, fontStyle: 'bold', halign: 'center' },
      alternateRowStyles: { fillColor: [240, 245, 255] },
      columnStyles: {
        0: { cellWidth: 22 }
      }
    });

    doc.save(`Desglose_Financiero_${fileName ? fileName.split('.')[0] : 'reporte'}.pdf`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        <Header
          hasData={data.length > 0}
          onClear={handleClear}
          onExportPDF={handleExportPDF}
        />

        {data.length === 0 && (
          <UploadArea onFileSelect={processFile} processing={processing} />
        )}

        {data.length > 0 && (
          <DataTable data={data} headers={headers} fileName={fileName} />
        )}
      </div>
    </div>
  );
}

export default App;
