import React from 'react';
import { useReactToPrint } from 'react-to-print';

const InvoicePrintButton = ({ printRef, order_id }) => {

    const handlePrint = useReactToPrint({
        contentRef: printRef, // ✅ this returns the DOM node to print
        documentTitle: `${order_id}-invoice`,
        onPrintError: () => alert("There was an error printing the invoice"),
    });

    return <button onClick={() => handlePrint()} className="tf-btn btn-fill animate-hover-btn">
        Print this invoice
    </button>;
};

export default InvoicePrintButton;