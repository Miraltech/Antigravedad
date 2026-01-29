import { useCallback, useState } from 'react';
import { IconUpload, IconRefreshCw } from './Icons';

const UploadArea = ({ onFileSelect, processing }) => {
    const [isDragging, setIsDragging] = useState(false);

    const onDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const onDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const onDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            if (file.type === "text/csv" || file.name.endsWith('.csv') || file.name.endsWith('.tsv')) {
                onFileSelect(file);
            } else {
                alert("Por favor sube un archivo CSV o TSV válido.");
            }
        }
    }, [onFileSelect]);

    const handleFileInput = (e) => {
        const file = e.target.files[0];
        if (file) onFileSelect(file);
    };

    return (
        <div
            className={`
        border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 cursor-pointer
        flex flex-col items-center justify-center gap-4 bg-white
        ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400'}
      `}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => document.getElementById('fileInput').click()}
        >
            <input
                type="file"
                id="fileInput"
                className="hidden"
                accept=".csv,.tsv,.txt"
                onChange={handleFileInput}
            />
            <div className="p-4 bg-blue-100 text-blue-600 rounded-full">
                <span className="w-8 h-8 block"><IconUpload /></span>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-slate-700">
                    Sube tu archivo aquí
                </h3>
                <p className="text-slate-500 text-sm mt-1">
                    Arrastra y suelta tu CSV/TSV o haz clic para explorar
                </p>
            </div>
            {processing && (
                <span className="text-blue-600 animate-pulse flex items-center gap-2">
                    <span className="animate-spin"><IconRefreshCw /></span> Procesando...
                </span>
            )}
        </div>
    );
};

export default UploadArea;
