import { IconFileSpreadsheet, IconTrash2, IconDownload } from './Icons';

const Header = ({ hasData, onClear, onExportPDF }) => {
    return (
        <header className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div>
                <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <span className="text-blue-600"><IconFileSpreadsheet /></span>
                    Analizador Financiero
                </h1>
                <p className="text-slate-500 mt-1">Transforma, limpia y exporta tus datos CSV/TSV</p>
            </div>
            {hasData && (
                <div className="flex gap-3 mt-4 md:mt-0">
                    <button
                        onClick={onClear}
                        className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-slate-200 bg-white"
                    >
                        <span className="w-4 h-4"><IconTrash2 /></span>
                        Limpiar
                    </button>
                    <button
                        onClick={onExportPDF}
                        className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-all active:scale-95"
                    >
                        <span className="w-4 h-4"><IconDownload /></span>
                        Descargar PDF
                    </button>
                </div>
            )}
        </header>
    );
};

export default Header;
