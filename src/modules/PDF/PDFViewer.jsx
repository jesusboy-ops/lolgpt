import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../../components/Button';
import { renderPDFPage } from '../../utils/pdfUtils';

const PDFViewer = ({ file, totalPages }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (file && canvasRef.current) {
      renderPage();
    }
  }, [file, currentPage]);

  const renderPage = async () => {
    if (canvasRef.current) {
      await renderPDFPage(file, currentPage, canvasRef.current);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg mb-4 overflow-auto max-h-[600px]">
        <canvas ref={canvasRef} className="max-w-full" />
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="secondary"
          onClick={goToPrevPage}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        
        <span className="text-sm font-medium">
          Page {currentPage} of {totalPages}
        </span>
        
        <Button
          variant="secondary"
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default PDFViewer;
