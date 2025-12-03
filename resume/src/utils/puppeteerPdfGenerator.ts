import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { toast } from "@/hooks/use-toast";

/**
 * Advanced PDF Generator with Intelligent Page Breaking
 */

interface PDFOptions {
    format?: 'a4' | 'letter';
    orientation?: 'portrait' | 'landscape';
    quality?: number;
    scale?: number;
    margin?: number;
    filename?: string;
    smartBreaks?: boolean;
}

// Helper to wait for images and fonts
async function prepareElement(element: HTMLElement): Promise<void> {
    const images = Array.from(element.querySelectorAll('img'));
    await Promise.all(images.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(resolve => {
            img.onload = resolve;
            img.onerror = resolve;
        });
    }));
    await document.fonts.ready;
    await new Promise(resolve => setTimeout(resolve, 500));
}


export async function generatePDF(
    elementId: string = 'resume-content',
    filename: string = 'resume.pdf',
    options: PDFOptions = {}
): Promise<void> {
    const {
        format = 'a4',
        orientation = 'portrait',
        scale = 2,
        margin = 0,
        quality = 0.98
    } = options;

    let originalZoom = '';
    const element = document.getElementById(elementId);

    try {
        if (!element) throw new Error(`Element ${elementId} not found`);

        toast({
            title: "Generating PDF",
            description: "Analyzing layout and calculating page breaks...",
        });

        await prepareElement(element);

        // --- ZOOM HANDLING ---
        // We must reset zoom to 1 to ensure html2canvas and calculations are consistent.
        originalZoom = element.style.zoom;
        element.style.zoom = '1';

        // Wait for layout update - increased to ensure DOM is settled
        await new Promise(resolve => setTimeout(resolve, 500));

        // Debugging: Check for spacers
        // We use a broad search to ensure we find them
        let spacers = Array.from(element.querySelectorAll('.page-break-spacer'));
        console.log(`[PDF Generator] Found ${spacers.length} spacers.`);

        // Fallback: If no spacers found, try to find them by class name globally within the element
        if (spacers.length === 0) {
            const allSpacers = document.getElementsByClassName('page-break-spacer');
            spacers = Array.from(allSpacers).filter(s => element.contains(s));
            console.log(`[PDF Generator] Retry found ${spacers.length} spacers.`);
        }

        // 1. Setup PDF Dimensions
        const pdf = new jsPDF({
            orientation,
            unit: 'mm',
            format,
            compress: true
        });

        const pdfPageWidth = pdf.internal.pageSize.getWidth();
        const pdfPageHeight = pdf.internal.pageSize.getHeight();
        const printWidth = pdfPageWidth - (margin * 2);
        const printHeight = pdfPageHeight - (margin * 2);


        const canvas = await html2canvas(element, {
            scale: scale,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff',
            windowWidth: element.scrollWidth,
            onclone: (clonedDoc) => {
                const clonedElement = clonedDoc.getElementById(elementId);
                if (clonedElement) {
                    clonedElement.style.height = 'auto';
                    clonedElement.style.overflow = 'visible';
                }
            }
        });

        const imgData = canvas.toDataURL('image/jpeg', quality);
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;

        // Calculate ratio to fit content to PDF width
        const ratio = printWidth / imgWidth;
        const scaledHeight = imgHeight * ratio; // Total height in PDF units (mm)

        let currentHeight = 0; // Where we are in the source image (mm)
        let remainingHeight = scaledHeight;

        // Calculate page height in DOM pixels for break point calculations
        const pageHeightInDomPixels = (printHeight / ratio) / scale;

        // Check for spacers to use explicit pagination
        // We already found spacers above

        if (spacers.length > 0) {
            // --- SPACER-BASED SLICING ---
            // The user sees explicit pages separated by spacers. We want to replicate this structure.
            // We will cut exactly at the spacers and skip the spacer height.

            const rootRect = element.getBoundingClientRect();
            const spacerRegions = spacers.map(s => {
                const rect = s.getBoundingClientRect();
                return {
                    top: (rect.top - rootRect.top) * scale, // Scale to image coordinates
                    height: rect.height * scale
                };
            });

            // Define page boundaries in Image Coordinates
            const pages = [];
            let lastEnd = 0;

            spacerRegions.forEach(spacer => {
                pages.push({
                    start: lastEnd,
                    end: spacer.top,
                    height: spacer.top - lastEnd
                });
                lastEnd = spacer.top + spacer.height;
            });

            // Add the last page (after the last spacer)
            if (lastEnd < imgHeight) {
                pages.push({
                    start: lastEnd,
                    end: imgHeight,
                    height: imgHeight - lastEnd
                });
            }

            // Render each page
            for (let i = 0; i < pages.length; i++) {
                const page = pages[i];

                if (i > 0) pdf.addPage();

                // We need to fit this "page" into the PDF page.
                // If the content is taller than the PDF page (unlikely if spacers are correct), it will be clipped.
                // But we assume the spacers were placed correctly to fit A4.

                // Calculate height in PDF units
                const pageHeightInPDF = page.height * ratio;

                pdf.saveGraphicsState();

                // Clip to the content height we are printing
                pdf.rect(margin, margin, printWidth, pageHeightInPDF, null);
                pdf.clip();

                // Draw the image, shifted up by page.start
                // Note: We use the SAME imgData (the whole resume), but we just view a window of it.
                pdf.addImage(
                    imgData,
                    'JPEG',
                    margin,
                    margin - (page.start * ratio), // Shift up by the start position (converted to PDF units)
                    printWidth,
                    scaledHeight // The total height of the original image in PDF units
                );

                pdf.restoreGraphicsState();
            }

        } else {
            // --- ORIGINAL SMART SLICING ---
            // Fallback if no spacers are found (e.g. older templates or feature disabled)

            while (remainingHeight > 0) {
                // Determine if we need a page break
                let heightToPrintOnThisPage = printHeight;
                let shouldBreak = false;

                if (remainingHeight <= printHeight) {
                    // Fits on one page
                    heightToPrintOnThisPage = remainingHeight;
                } else {
                    // Needs a break
                    shouldBreak = true;

                    // Calculate where the exact bottom of the page lands in pixels
                    const pageBottomInPDF = currentHeight + printHeight;
                    const pageBottomInPixels = pageBottomInPDF / ratio;

                    // Scan the DOM to find the best cut point
                    const safeBreakPointInDom = findSafeBreakPoint(element, pageBottomInPixels, scale, pageHeightInDomPixels);

                    // Convert safe breakpoint back to PDF units (relative to top of image)
                    const safeBreakPointInPDF = safeBreakPointInDom * scale * ratio;

                    // Calculate how much of the image we are printing on THIS page
                    // This is the distance from currentHeight to the cut point
                    heightToPrintOnThisPage = safeBreakPointInPDF - currentHeight;
                }

                // Safety check: Ensure we advance at least a little bit to avoid infinite loops
                if (heightToPrintOnThisPage < 1) {
                    heightToPrintOnThisPage = printHeight; // Force advance if stuck
                }

                // --- RENDER PAGE ---

                // 1. Save Graphics State (push context)
                // @ts-ignore - jsPDF types might be missing context2d methods depending on version, but they exist
                pdf.saveGraphicsState();

                // 2. Set Clipping Rect
                // We want to clip everything outside the area we are printing on this page.
                // The rect is defined by (x, y, w, h) on the PDF page.
                // We print at (margin, margin).
                // We want to show 'heightToPrintOnThisPage' amount of content.
                pdf.rect(margin, margin, printWidth, heightToPrintOnThisPage, null); // Draw rect (invisible)
                pdf.clip(); // Clip to that rect

                // 3. Add Image
                // We place the TOP of the image at 'margin - currentHeight'.
                // This "scrolls" the image up so the part we want to see aligns with the top margin.
                // The clipping rect ensures we don't see the bottom part (next page content).
                pdf.addImage(
                    imgData,
                    'JPEG',
                    margin,
                    margin - currentHeight,
                    printWidth,
                    scaledHeight
                );

                // 4. Restore Graphics State (pop context, removes clip)
                pdf.restoreGraphicsState();

                // --- END RENDER PAGE ---

                // Update trackers
                currentHeight += heightToPrintOnThisPage;
                remainingHeight -= heightToPrintOnThisPage;

                // If there is more content, add a new page
                if (remainingHeight > 0.1) { // Use small epsilon for float comparison
                    pdf.addPage();
                }
            }
        }

        pdf.save(filename);
        toast({ title: "Success", description: "Resume exported successfully!" });

    } catch (error) {
        console.error(error);
        toast({ variant: "destructive", title: "Export Failed", description: "Check console for details." });
    } finally {
        // Restore zoom
        if (element) {
            element.style.zoom = originalZoom;
        }
    }
}

/**
 * 🕵️ Finds the safest Y-coordinate to cut the image
 * Looks for gaps between elements near the bottom of the page
 */
function findSafeBreakPoint(rootElement: HTMLElement, idealCutPointPx: number, scale: number, pageHeightDomPx: number): number {
    const hardCut = idealCutPointPx / scale; // Convert Image Pixels to DOM Pixels
    const rootRect = rootElement.getBoundingClientRect();
    const pageStart = hardCut - pageHeightDomPx;

    // 1. Check for 'no-break' elements crossing the line
    // We prioritize these above all else.
    const noBreakElements = Array.from(rootElement.querySelectorAll('.no-break'));
    let bestCut = hardCut;
    let foundForcedBreak = false;

    for (const el of noBreakElements) {
        const rect = el.getBoundingClientRect();
        const top = rect.top - rootRect.top;
        const bottom = rect.bottom - rootRect.top;

        // If this element straddles the cut line
        if (top < hardCut && bottom > hardCut) {
            // Only force break if the element actually starts on this page
            if (top > pageStart) {
                // We found a no-break element crossing the line.
                // We MUST cut before it.
                if (!foundForcedBreak || top < bestCut) {
                    bestCut = top;
                    foundForcedBreak = true;
                }
            }
        }
    }

    if (foundForcedBreak) {
        return bestCut - 10; // Buffer
    }

    // 2. If no forced break, use the scan logic
    // We look at a buffer zone above the ideal cut point
    const scanZone = 200;
    const elements = Array.from(rootElement.querySelectorAll('div, section, li, p, h1, h2, h3, h4, h5, h6, tr, td, article, header, footer, span'));

    // Reset bestCut to hardCut for the scan
    bestCut = hardCut;

    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const top = rect.top - rootRect.top;
        const bottom = rect.bottom - rootRect.top;

        // Check if this element is crossing the danger zone
        if (top < hardCut && bottom > hardCut) {
            // This element is being sliced! 

            // If it's a text element, we REALLY want to avoid splitting it
            const isText = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LI', 'SPAN', 'A', 'TR'].includes(el.tagName);

            // If it's text OR it's close enough to the bottom
            if (isText || (hardCut - top < scanZone)) {
                // Only consider it if it starts on this page
                if (top > pageStart) {
                    if (top < bestCut) {
                        bestCut = top;
                    }
                }
            }
        }
    });

    // If we found a better cut point, return it (minus a small buffer)
    if (bestCut < hardCut) {
        return bestCut - 5;
    }

    return hardCut; // Return the pixel value where we should split
}
