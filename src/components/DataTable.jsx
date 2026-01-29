import { IconFileText } from './Icons';

const DataTable = ({ data, headers, fileName }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                <h2 className="font-semibold text-slate-700 flex items-center gap-2">
                    <span className="w-4 h-4"><IconFileText /></span>
                    Vista Previa: {fileName}
                </h2>
                <span className="text-xs font-mono text-slate-400 bg-slate-200 px-2 py-1 rounded">
                    {data.length} filas
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-100 text-slate-600 uppercase text-xs font-bold tracking-wider">
                        <tr>
                            {headers.map((header, i) => (
                                <th
                                    key={i}
                                    className={`px-6 py-4 whitespace-nowrap text-center ${header === 'TOTAL A PAGAR AJUSTADO' ? 'bg-blue-50 text-blue-700' : ''
                                        }`}
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {data.map((row, rowIndex) => (
                            <tr key={rowIndex} className="hover:bg-slate-50 transition-colors">
                                {headers.map((header, colIndex) => (
                                    <td
                                        key={colIndex}
                                        className={`px-6 py-4 whitespace-nowrap text-center ${row[header]?.toString().includes('$') ? 'font-mono text-slate-700' : 'text-slate-600'
                                            } ${header === 'TOTAL A PAGAR AJUSTADO' ? 'bg-blue-50 font-bold text-blue-800' : ''}`}
                                    >
                                        {row[header]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DataTable;
