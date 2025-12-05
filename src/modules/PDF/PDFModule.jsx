import { useState, useEffect } from 'react';
import { Upload, FileText, Download, Trash2, Menu, X } from 'lucide-react';
import PDFViewer from './PDFViewer';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import Modal from '../../components/Modal';
import { extractTextFromPDF } from '../../utils/pdfUtils';
import { summarizeText } from '../../api';
import { saveToStore, getAllFromStore, deleteFromStore } from '../../utils/storage';

const PDFModule = () => {
  const [file, setFile] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [pdfs, setPdfs] = useState([]);
  const [showViewer, setShowViewer] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    loadPDFs();
  }, []);

  const loadPDFs = async () => {
    const allPDFs = await getAllFromStore('pdfs');
    setPdfs(allPDFs.reverse());
  };

  const handleFileUpload = async (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile || uploadedFile.type !== 'application/pdf') {
      alert('Please upload a valid PDF file');
      return;
    }

    setFile(uploadedFile);
    setLoading(true);

    try {
      const { text, numPages } = await extractTextFromPDF(uploadedFile);
      setExtractedText(text);
      setTotalPages(numPages);
      setShowViewer(true);
    } catch (error) {
      console.error('Error processing PDF:', error);
      alert('Failed to process PDF');
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async () => {
    if (!extractedText) return;

    setLoading(true);
    try {
      const response = await summarizeText(extractedText);
      
      setSummary(response);

      // Save to IndexedDB
      await saveToStore('pdfs', {
        fileName: file.name,
        text: extractedText,
        summary: response,
        numPages: totalPages,
      });
      
      loadPDFs();
    } catch (error) {
      console.error('Error summarizing:', error);
      alert('Failed to generate summary');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    const content = `PDF: ${file.name}\n\nExtracted Text:\n${extractedText}\n\nSummary:\n${summary}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${file.name}-summary.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const deletePDF = async (id) => {
    if (confirm('Delete this PDF summary?')) {
      await deleteFromStore('pdfs', id);
      loadPDFs();
    }
  };

  const loadPDF = (pdf) => {
    setExtractedText(pdf.text);
    setSummary(pdf.summary);
    setTotalPages(pdf.numPages);
  };

  return (
    <div className="flex h-full gap-4 relative">
      {/* Mobile History Toggle */}
      <button
        onClick={() => setShowHistory(!showHistory)}
        className="lg:hidden fixed bottom-20 right-4 z-20 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center"
      >
        {showHistory ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* PDF History Sidebar */}
      <div className={`
        ${showHistory ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:relative
        fixed inset-y-0 left-0 z-10
        w-64 bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 overflow-y-auto
        transition-transform duration-300 ease-in-out
      `}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">PDF History</h3>
          <button
            onClick={() => setShowHistory(false)}
            className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-2">
          {pdfs.map((pdf) => (
            <div
              key={pdf.id}
              className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer group"
            >
              <div onClick={() => { loadPDF(pdf); setShowHistory(false); }} className="flex-1">
                <p className="text-sm font-medium truncate flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  {pdf.fileName}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {pdf.numPages} pages
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deletePDF(pdf.id);
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity mt-2"
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Overlay for mobile */}
      {showHistory && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-0"
          onClick={() => setShowHistory(false)}
        />
      )}

      {/* Main PDF Area */}
      <div className="flex-1 bg-white dark:bg-gray-800 rounded-lg p-4 md:p-6 border border-gray-200 dark:border-gray-700 overflow-y-auto">
        <h2 className="text-xl md:text-2xl font-bold mb-6">PDF Analyzer</h2>

        {/* Upload Section */}
        <div className="mb-6">
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-10 h-10 mb-2 text-gray-400" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">PDF files only</p>
            </div>
            <input
              type="file"
              className="hidden"
              accept=".pdf"
              onChange={handleFileUpload}
            />
          </label>
        </div>

        {loading && (
          <div className="flex justify-center py-12">
            <Loader size="lg" text="Processing PDF..." />
          </div>
        )}

        {/* Actions */}
        {extractedText && !loading && (
          <div className="flex gap-2 mb-6">
            <Button onClick={handleSummarize} disabled={loading}>
              Generate Summary
            </Button>
            <Button variant="secondary" onClick={() => setShowViewer(true)}>
              View PDF
            </Button>
            {summary && (
              <Button variant="secondary" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            )}
          </div>
        )}

        {/* Summary Display */}
        {summary && (
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-4">Summary</h3>
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {summary}
            </p>
          </div>
        )}

        {/* PDF Viewer Modal */}
        <Modal
          isOpen={showViewer}
          onClose={() => setShowViewer(false)}
          title={file?.name || 'PDF Viewer'}
          size="xl"
        >
          {file && <PDFViewer file={file} totalPages={totalPages} />}
        </Modal>
      </div>
    </div>
  );
};

export default PDFModule;
