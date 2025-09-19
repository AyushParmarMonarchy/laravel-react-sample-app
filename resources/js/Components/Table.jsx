import React from 'react';
import SecondaryButton from './SecondaryButton';

export default class Table extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            sortConfig: { key: null, direction: "asc" },
            currentPage: 1,
            rowsPerPage: 5,
        };
    }

    // Sorting logic
    handleSort = (key) => {
        this.setState((prevState) => {
            let direction = "asc";
            if (prevState.sortConfig.key === key && prevState.sortConfig.direction === "asc") {
                direction = "desc";
            }
            return { sortConfig: { key, direction } };
        });
    };

    // Get sorted + paginated data
    getProcessedData() {
        const { tableData } = this.props;
        const { sortConfig, currentPage, rowsPerPage } = this.state;

        let sortedData = [...tableData];

        // Sorting
        if (sortConfig.key) {
            sortedData.sort((a, b) => {
                const aVal = a[sortConfig.key];
                const bVal = b[sortConfig.key];

                if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
                if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
                return 0;
            });
        }

        // Pagination
        const start = (currentPage - 1) * rowsPerPage;
        const paginatedData = sortedData.slice(start, start + rowsPerPage);

        return { paginatedData, totalRows: sortedData.length };
    }

    // Pagination controls
    handlePageChange = (newPage) => {
        this.setState({ currentPage: newPage });
    };

    getTableRow(data, rowIndex) {
        const {tableHeaders, onView, onDelete, onEdit, changeStatus} = this.props;
        const { currentPage, rowsPerPage } = this.state;
        let sr = 0
        return (
            <tr key={rowIndex} className='tbodyTrText'>
                <td className='px-4 py-4 text-nowrap'> {currentPage === 1 ? rowIndex+1 : (currentPage - 1) * rowsPerPage + rowIndex +1}</td>
                {tableHeaders.map((header, colIndex) => {
                    let value = data;

                    if (header.index) {
                        value = data[header.index];
                    }

                    if (header.callback) {
                        value = header.callback(value,data);
                    }

                    return (                        
                        <td className="px-4 py-4 text-nowrap" key={colIndex} onDoubleClick={() => changeStatus(data.id)}>
                            {React.isValidElement(value) ? value : String(value)}
                        </td>                        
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
        const { sortConfig, currentPage, rowsPerPage } = this.state;
        const { paginatedData, totalRows } = this.getProcessedData();
        const totalPages = Math.ceil(totalRows / rowsPerPage);


        if (!tableData || tableData.length === 0) {
            return <p className="textColor ">No data available</p>;
        }

        return (
            <div className=''>
                {/* Pagination */}
                <div className="mt-3 flex items-center justify-between m-2 text-white">
                    <span>
                        Page {currentPage} of {totalPages}
                    </span>
                    <div className="space-x-2">
                        <SecondaryButton
                            disabled={currentPage === 1}
                            onClick={() => this.handlePageChange(currentPage - 1)}
                            className="px-3 py-1 border rounded"
                        >
                            Prev
                        </SecondaryButton>
                        <SecondaryButton
                            disabled={currentPage === totalPages}
                            onClick={() => this.handlePageChange(currentPage + 1)}
                            className="px-3 py-1 border rounded"
                        >
                            Next
                        </SecondaryButton>
                    </div>
                </div>
                <table className="min-w-full table table-striped table-secondary default-ordering dataTable no-footer">
                    <thead className="theadText dark">
                        <tr>
                            <th className='py-3.5 px-4 text-left thText text-nowrap'>Sr</th>
                            {tableHeaders.map((header, index) => (
                                <th className="cursor-pointer py-3.5 px-4 text-left thText text-nowrap" onClick={() => this.handleSort(header.index)} key={index}>
                                    {header.label} {" "}
                                    {sortConfig.key === header.index && (sortConfig.direction === "asc" ? "⬆️" : "⬇️")}
                                </th>
                            ))}
                            <th className="py-3.5 px-4 text-left thText text-nowrap">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="tbodyText ">
                        {paginatedData.map((row, rowIndex) => this.getTableRow(row, rowIndex))}
                    </tbody>
                </table>
            </div>
        );
    }
}
