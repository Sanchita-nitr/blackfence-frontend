import React, { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import BotFenceReport from "../components/report/BotFenceReport";

export default function TestPdf() {
  const reportRef = useRef(null);

  const handleDownloadPdf = async () => {
    const input = reportRef.current;
    if (!input) return;

    // 1. Render the whole report to a big canvas
    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    // 2. Create A4 PDF
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // 3. Image size in PDF units
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // 4. First page
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // 5. Extra pages – shift the same big image up each time
    while (heightLeft > 0) {
      position -= pdfHeight; // move image up for next slice
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    // 6. Download
    pdf.save("BotFence_Report.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-200 p-6">
      <button
        onClick={handleDownloadPdf}
        className="mb-4 px-4 py-2 bg-green-600 text-white rounded-lg"
      >
        Download PDF
      </button>

      <div ref={reportRef}>
        <BotFenceReport />
      </div>
    </div>
  );
}
