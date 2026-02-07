
import React, { useRef, useEffect, useState } from 'react';
import { Project, BusinessDetails, Section, LineItem } from '../types';
import { calculateItemTotal, calculateSectionTotal, calculateProjectTotals, getTranslation } from '../utils';
import { X, Download, Loader2, ZoomIn, ZoomOut } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface QuotePreviewProps {
  project: Project;
  businessDetails: BusinessDetails;
  onClose: () => void;
  autoDownload?: boolean;
}

type BlockType = 'header' | 'info' | 'section_title' | 'item' | 'section_total' | 'totals' | 'notes' | 'footer';

interface QuoteBlock {
  id: string;
  type: BlockType;
  data?: any;
  height?: number;
}

const QuotePreview: React.FC<QuotePreviewProps> = ({ project, businessDetails, onClose, autoDownload = false }) => {
  const [blocks, setBlocks] = useState<QuoteBlock[]>([]);
  const [pages, setPages] = useState<QuoteBlock[][]>([]);
  const [isMeasuring, setIsMeasuring] = useState(true);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  
  // Responsive Scaling
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const { sectionTotal: projectSubtotal, discountAmount, vat: projectVat, total: projectTotal } = calculateProjectTotals(project);
  const t = (key: any) => getTranslation(project.country || 'UK', key);

  // Responsive Scale Logic
  useEffect(() => {
    const handleResize = () => {
      // 210mm in pixels (approx at 96dpi) + padding = 794px
      const A4_WIDTH_PX = 794; 
      const SCREEN_PADDING = 32;
      const availableWidth = window.innerWidth - SCREEN_PADDING;
      
      if (availableWidth < A4_WIDTH_PX) {
        setScale(availableWidth / A4_WIDTH_PX);
      } else {
        setScale(1);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial calculation
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 1. Flatten the project into blocks
  useEffect(() => {
    const flatBlocks: QuoteBlock[] = [];
    
    // Header
    flatBlocks.push({ id: 'header', type: 'header' });
    // Info
    flatBlocks.push({ id: 'info', type: 'info' });

    // Sections
    project.sections.forEach(section => {
      if (section.items.length > 0) {
        flatBlocks.push({ id: `sec-title-${section.id}`, type: 'section_title', data: section });
        section.items.forEach(item => {
          flatBlocks.push({ id: `item-${item.id}`, type: 'item', data: { item, currency: project.currencySymbol } });
        });
      }
    });

    // Totals
    flatBlocks.push({ id: 'totals', type: 'totals' });
    // Notes
    flatBlocks.push({ id: 'notes', type: 'notes' });
    // Footer
    flatBlocks.push({ id: 'footer', type: 'footer' });

    setBlocks(flatBlocks);
  }, [project]);

  // 2. Measure and Paginate
  useEffect(() => {
    if (blocks.length === 0) return;

    // Small timeout to allow DOM to render the hidden measurement container
    const timer = setTimeout(() => {
      const container = document.getElementById('measurement-container');
      if (!container) return;

      const measuredBlocks = blocks.map(block => {
        const el = document.getElementById(`measure-${block.id}`);
        return { ...block, height: el?.offsetHeight || 0 };
      });

      const newPages: QuoteBlock[][] = [];
      let currentPage: QuoteBlock[] = [];
      let currentHeight = 0;
      
      // A4 dimensions in pixels at 96 DPI: 794px x 1123px
      // Padding: 40px top/bottom = 80px total used in CSS
      // Safe content height: ~1000px to leave room for footer
      const MAX_PAGE_HEIGHT = 1000; 

      measuredBlocks.forEach((block, index) => {
        
        // Smart Pagination Logic
        let shouldBreak = false;

        // If block doesn't fit
        if (currentHeight + (block.height || 0) > MAX_PAGE_HEIGHT) {
          shouldBreak = true;
        }

        // Special Rule: Don't leave a Section Title alone at bottom of page
        if (block.type === 'section_title') {
           const nextBlock = measuredBlocks[index + 1];
           if (nextBlock && (currentHeight + (block.height || 0) + (nextBlock.height || 0) > MAX_PAGE_HEIGHT)) {
             shouldBreak = true;
           }
        }

        if (shouldBreak) {
          newPages.push(currentPage);
          currentPage = [];
          currentHeight = 0;
        }

        currentPage.push(block);
        currentHeight += (block.height || 0);
      });

      if (currentPage.length > 0) {
        newPages.push(currentPage);
      }

      setPages(newPages);
      setIsMeasuring(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [blocks]);

  // 3. Render Helpers
  const renderBlockContent = (block: QuoteBlock) => {
    switch (block.type) {
      case 'header':
        return (
          <div className="border-b-2 border-[#545e46] pb-6 mb-6 flex justify-between items-start">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-light tracking-widest text-[#545e46] uppercase mt-2">{project.country === 'ES' ? 'Presupuesto' : 'Quote'}</h1>
            </div>
            <div className="text-right text-xs text-gray-600">
                <h2 className="font-bold text-lg text-gray-900 mb-1">{businessDetails.businessName}</h2>
                <p>{businessDetails.addressLine1}</p>
                {businessDetails.addressLine2 && <p>{businessDetails.addressLine2}</p>}
                <p>{businessDetails.townCity}</p>
                <p>{businessDetails.county} {businessDetails.postcode}</p>
                <p className="mt-2 font-medium">T: {businessDetails.phone}</p>
                <p>E: {businessDetails.email}</p>
            </div>
          </div>
        );
      case 'info':
        return (
          <div className="flex justify-between items-start mb-8">
            <div className="w-1/2">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t('quoteFor')}</h3>
                <p className="font-bold text-lg text-gray-900">{project.clientDetails.name || project.clientName}</p>
                <div className="text-sm text-gray-600 mt-1">
                    <p>{project.address}</p>
                    <p>{project.clientDetails.townCity}</p>
                    <p>{project.clientDetails.postcode}</p>
                    {project.clientDetails.phone && <p className="mt-1">T: {project.clientDetails.phone}</p>}
                </div>
            </div>
            <div className="w-1/3 text-right">
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                    <span className="text-gray-500">{t('quoteDate')}:</span>
                    <span className="font-medium text-gray-900">{new Date(project.quoteDate).toLocaleDateString()}</span>
                    <span className="text-gray-500">{t('quoteRef')}:</span>
                    <span className="font-medium text-gray-900">#{project.id.toUpperCase().substring(0, 8)}</span>
                    <span className="text-gray-500">{t('salesManager')}:</span>
                    <span className="font-medium text-gray-900">{project.salesManager}</span>
                </div>
            </div>
          </div>
        );
      case 'section_title':
        return (
          <div className="mt-6 mb-3">
             <div className="flex justify-between items-end border-b border-gray-300 pb-2">
                <h3 className="font-bold text-lg text-[#545e46]">{block.data.name}</h3>
                <span className="font-bold text-gray-900">{project.currencySymbol}{calculateSectionTotal(block.data).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
             </div>
             {block.data.description && <p className="text-xs text-gray-500 mt-1 italic">{block.data.description}</p>}
          </div>
        );
      case 'item':
        return (
          <div className="flex border-b border-gray-100 py-2 text-sm">
             <div className="flex-1 pr-4 text-gray-700 font-medium">{block.data.item.description}</div>
             <div className="w-24 text-right text-gray-500">{block.data.item.quantity} {block.data.item.unit}</div>
             <div className="w-28 text-right font-bold text-gray-900">{block.data.currency}{calculateItemTotal(block.data.item).toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
          </div>
        );
      case 'totals':
        return (
          <div className="mt-8 pt-4 border-t-2 border-gray-100 flex justify-end">
             <div className="w-64 space-y-2">
                 <div className="flex justify-between text-gray-600 text-sm">
                     <span>{t('subtotal')}</span>
                     <span>{project.currencySymbol}{projectSubtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                 </div>
                 {project.accessCost > 0 && <div className="flex justify-between text-gray-600 text-sm"><span>{t('accessCost')}</span><span>{project.currencySymbol}{project.accessCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</span></div>}
                 {project.locationCost > 0 && <div className="flex justify-between text-gray-600 text-sm"><span>{t('locationCost')}</span><span>{project.currencySymbol}{project.locationCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</span></div>}
                 {project.specialDiscount && project.specialDiscount > 0 ? (
                   <div className="flex justify-between text-red-500 text-sm">
                       <span>{t('specialDiscount')} ({project.specialDiscount}%)</span>
                       <span>-{project.currencySymbol}{discountAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                   </div>
                 ) : null}
                 <div className="flex justify-between text-gray-600 text-sm">
                     <span>{t('vat')} ({project.vatRate}%)</span>
                     <span>{project.currencySymbol}{projectVat.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                 </div>
                 <div className="flex justify-between text-xl font-bold text-[#545e46] pt-2 border-t border-gray-200 mt-2">
                     <span>{t('total')}</span>
                     <span>{project.currencySymbol}{projectTotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                 </div>
             </div>
          </div>
        );
      case 'notes':
        return (
          <div className="grid grid-cols-2 gap-8 text-xs text-gray-500 border-t border-gray-100 pt-6 mt-6">
             <div>
                 <h4 className="font-bold text-gray-900 mb-1 uppercase">{t('notes')}</h4>
                 <p className="whitespace-pre-wrap">{businessDetails.defaultNotes}</p>
                 {project.projectNotes && <p className="mt-2 whitespace-pre-wrap">{project.projectNotes}</p>}
             </div>
             <div>
                 <h4 className="font-bold text-gray-900 mb-1 uppercase">{t('insuranceTerms')}</h4>
                 <p className="whitespace-pre-wrap">{businessDetails.insuranceNote}</p>
                 {project.additionalNotes && <p className="mt-2 whitespace-pre-wrap">{project.additionalNotes}</p>}
             </div>
          </div>
        );
      case 'footer':
        return (
          <div className="mt-8 pt-4 border-t border-gray-300 grid grid-cols-4 gap-4 text-[9px] text-gray-500 uppercase tracking-wide">
             <div><span className="font-bold text-gray-900 block mb-1">Company Info</span><span>{businessDetails.businessName}</span></div>
             <div><span className="font-bold text-gray-900 block mb-1">Bank Details</span><span>{businessDetails.bankName || 'Not Set'}</span></div>
             <div><span className="font-bold text-gray-900 block mb-1">Account Info</span><span>{businessDetails.accountName || ''}</span>{businessDetails.accountNumber && <span className="block">{businessDetails.accountNumber}</span>}</div>
             <div><span className="font-bold text-gray-900 block mb-1">Sort Code / BIC</span><span>{businessDetails.sortCode || 'N/A'}</span></div>
          </div>
        );
      default:
        return null;
    }
  };

  const handleGeneratePdf = async () => {
    setIsGeneratingPdf(true);
    try {
      // Create a standard A4 PDF (210mm x 297mm)
      const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
          compress: true
      });

      const pageElements = document.querySelectorAll('.quote-page-render');
      
      for (let i = 0; i < pageElements.length; i++) {
        const page = pageElements[i] as HTMLElement;
        
        // Add new page if not the first
        if (i > 0) pdf.addPage();
        
        const canvas = await html2canvas(page, {
          scale: 2, // High resolution
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff', // Ensure white background
          // Force width/height to match A4 pixel dimensions at 96dpi approx 794x1123
          width: 794,
          height: 1123,
          windowWidth: 794, 
          windowHeight: 1123
        });
        
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        
        // Add image filling the A4 page exactly (0,0, 210, 297)
        pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
      }
      
      pdf.save(`${project.clientName.replace(/\s+/g, '_')}_Quote.pdf`);
    } catch (error) {
      console.error("PDF Generation Error", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  useEffect(() => {
    if (autoDownload && !isMeasuring && pages.length > 0 && !isGeneratingPdf) {
      setTimeout(() => handleGeneratePdf(), 500);
    }
  }, [autoDownload, isMeasuring, pages]);

  return (
    <div className="fixed inset-0 bg-gray-900/95 z-50 overflow-y-auto flex flex-col items-center">
      
      {/* --- Controls --- */}
      <div className="fixed top-4 right-4 flex gap-3 z-50">
        <button 
          onClick={handleGeneratePdf}
          disabled={isMeasuring || isGeneratingPdf}
          className="bg-white text-gray-900 px-4 sm:px-6 py-2.5 rounded-full font-bold shadow-lg flex items-center gap-2 hover:bg-gray-100 transition-colors disabled:opacity-50 min-w-[120px] sm:min-w-[140px] justify-center text-xs sm:text-sm"
        >
          {isGeneratingPdf ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
          {isGeneratingPdf ? 'Generating...' : t('downloadPdf')}
        </button>
        <button 
          onClick={onClose}
          className="bg-white/20 text-white p-2.5 rounded-full hover:bg-white/30 transition-colors backdrop-blur-sm"
        >
          <X size={24} />
        </button>
      </div>

      {/* --- Loading State --- */}
      {isMeasuring && (
        <div className="absolute inset-0 flex items-center justify-center text-white flex-col gap-4">
          <Loader2 size={48} className="animate-spin" />
          <p className="font-bold text-lg animate-pulse">Calculating Layout...</p>
        </div>
      )}

      {/* --- Measurement Container (Hidden) --- */}
      <div 
        id="measurement-container" 
        className="absolute top-0 left-0 invisible pointer-events-none" 
        style={{ width: '794px' }} // Exact A4 pixel width at 96dpi
      >
        {blocks.map(block => (
          <div key={`measure-${block.id}`} id={`measure-${block.id}`}>
            {renderBlockContent(block)}
          </div>
        ))}
      </div>

      {/* --- Visible Pages --- */}
      {!isMeasuring && (
        <div 
          className="py-12 flex flex-col gap-8 origin-top"
          style={{ 
            transform: `scale(${scale})`,
            marginBottom: `-${(1 - scale) * (pages.length * 1150)}px`
          }}
        >
          {pages.map((pageBlocks, pageIndex) => (
            <div 
              key={pageIndex}
              className="quote-page-render bg-white w-[210mm] h-[297mm] shadow-2xl relative mx-auto"
              style={{ padding: '40px 40px 60px 40px' }} // Matches visual design padding
            >
              {/* Page Content */}
              <div className="h-full flex flex-col relative">
                <div className="flex-1">
                  {pageBlocks.map(block => (
                    <div key={`render-${block.id}`}>
                      {renderBlockContent(block)}
                    </div>
                  ))}
                </div>
                
                {/* Page Footer / Numbering */}
                <div className="absolute bottom-[-30px] left-0 right-0 text-center text-[10px] text-gray-400">
                  Page {pageIndex + 1} of {pages.length}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuotePreview;
