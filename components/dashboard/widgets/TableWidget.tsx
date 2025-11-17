
import React from 'react';
import { TableData } from '../../../types';

interface TableWidgetProps {
  title: string;
  data: TableData;
}

const TableWidget: React.FC<TableWidgetProps> = ({ title, data }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 h-full flex flex-col">
      <h3 className="font-semibold text-white mb-2">{title}</h3>
      <div className="overflow-y-auto flex-grow">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-400 uppercase sticky top-0 bg-gray-800">
            <tr>
              {data.headers.map((header) => (
                <th key={header} className="p-2">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-gray-300">
            {data.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-t border-gray-700">
                {Object.values(row).map((cell, cellIndex) => (
                  <td key={cellIndex} className="p-2">
                    {cell}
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

export default TableWidget;
