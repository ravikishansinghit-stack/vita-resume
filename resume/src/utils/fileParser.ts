import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import mammoth from 'mammoth';
import Tesseract from 'tesseract.js';

// Initialize PDF.js worker
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
GlobalWorkerOptions.workerSrc = pdfWorker;

export const extractTextFromFile = async (file: File, onProgress?: (progress: number) => void): Promise<string> => {
    if (file.type === 'application/pdf') {
        return extractTextFromPDF(file, onProgress);
    } else if (
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
        file.name.endsWith('.docx')
    ) {
        return extractTextFromDocx(file);
    } else if (file.type === 'text/plain') {
        return extractTextFromTxt(file);
    } else {
        throw new Error('Unsupported file type. Please upload PDF, DOCX, or TXT.');
    }
};

const extractTextFromTxt = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => resolve(event.target?.result as string);
        reader.onerror = () => reject(new Error('Failed to read text file'));
        reader.readAsText(file);
    });
};

const extractTextFromPDF = async (file: File, onProgress?: (progress: number) => void): Promise<string> => {
    try {
        const arrayBuffer = await file.arrayBuffer();

        // Load the PDF document
        const loadingTask = getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;

        let fullText = '';

        // First, try to extract text normally
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items
                .map((item: any) => item.str)
                .join(' ');
            fullText += pageText + '\n';
        }

        // Check if meaningful text was extracted
        const trimmedText = fullText.trim();

        // If no text or very little text, it's likely a scanned PDF - use OCR
        if (!trimmedText || trimmedText.length < 100) {
            console.log('PDF appears to be scanned or image-based. Using OCR...');
            if (onProgress) onProgress(10);

            // Convert PDF pages to images and run OCR
            const ocrText = await extractTextWithOCR(pdf, onProgress);

            if (!ocrText || ocrText.trim().length < 50) {
                throw new Error('Unable to extract text from this PDF. The document may be empty or the image quality may be too low for OCR.');
            }

            return ocrText;
        }

        return fullText;
    } catch (error) {
        console.error('PDF Extraction Error:', error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('Failed to read PDF file. Please try a different file format.');
    }
};

const extractTextWithOCR = async (pdf: any, onProgress?: (progress: number) => void): Promise<string> => {
    let fullText = '';
    const numPages = pdf.numPages;

    for (let i = 1; i <= numPages; i++) {
        try {
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale: 2.0 }); // Higher scale for better OCR

            // Create canvas to render PDF page
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;

            if (!context) {
                throw new Error('Failed to get canvas context');
            }

            // Render PDF page to canvas
            await page.render({
                canvasContext: context,
                viewport: viewport
            }).promise;

            // Convert canvas to blob
            const blob = await new Promise<Blob>((resolve) => {
                canvas.toBlob((blob) => resolve(blob!), 'image/png');
            });

            // Run OCR on the image
            const { data: { text } } = await Tesseract.recognize(
                blob,
                'eng',
                {
                    logger: (m) => {
                        if (m.status === 'recognizing text' && onProgress) {
                            const pageProgress = ((i - 1) / numPages) * 90 + 10;
                            const ocrProgress = m.progress * (90 / numPages);
                            onProgress(Math.round(pageProgress + ocrProgress));
                        }
                    }
                }
            );

            fullText += text + '\n\n';

        } catch (error) {
            console.error(`Error processing page ${i}:`, error);
            // Continue with other pages even if one fails
        }
    }

    if (onProgress) onProgress(100);
    return fullText;
};

const extractTextFromDocx = async (file: File): Promise<string> => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });

        if (!result.value.trim() || result.value.trim().length < 50) {
            throw new Error('No meaningful text found in Word document. Please ensure the document contains your resume content.');
        }

        return result.value;
    } catch (error) {
        console.error('DOCX Extraction Error:', error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('Failed to read Word document. Please ensure the file is not corrupted.');
    }
};
