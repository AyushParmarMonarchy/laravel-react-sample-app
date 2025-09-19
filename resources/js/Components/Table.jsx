import React from 'react';

export default class Table extends React.Component {
    constructor(props) {
        super(props);
    }


    getTableRow(data, rowIndex) {
        const {tableHeaders, onView, onDelete, onEdit, changeStatus} = this.props;
        return (
            <tr key={rowIndex} className='tbodyTrText'>
                {tableHeaders.map((header, colIndex) => {
                    let value = data;

                    if (header.index) {
                        value = data[header.index];
                    }

                    if (header.callback) {
                        value = header.callback(value,data);
                    }

                    return (
                        <>
                            <td className="px-4 py-4 text-nowrap " key={colIndex} onDoubleClick={() => changeStatus(data.id)}>
                                {React.isValidElement(value) ? value : String(value)}
                            </td>                        
                        </>
                    );
                })}
                <td className="py-2 px-4 text-center space-x-2">
                    <button
                        onClick={() => onView(data)}
                        className="bg-blue-500 text-white px-2 py-1 rounded"
                    >
                        View
                    </button>
                    <button
                        onClick={() => onEdit(data)}
                        className="bg-green-500 text-white px-2 py-1 rounded"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => onDelete(data.id)}
                        className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                        Delete
                    </button>
                </td>
            </tr>
        );
    }

    render() {
        const { tableHeaders, tableData } = this.props;

        if (!tableData || tableData.length === 0) {
            return <p className="textColor ">No data available</p>;
        }

        return (
            <div className='table-responsive'>
                <table className="min-w-full ">
                    <thead className="theadText ">
                        <tr>
                            {tableHeaders.map((header, index) => (
                                <th className="py-3.5 px-4 text-left thText text-nowrap" key={index}>
                                    {header.label}
                                </th>
                            ))}
                            <th className="py-3.5 px-4 text-left thText text-nowrap">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="tbodyText ">
                        {tableData.map((row, rowIndex) => this.getTableRow(row, rowIndex))}
                    </tbody>
                </table>
            </div>
        );
    }
}
