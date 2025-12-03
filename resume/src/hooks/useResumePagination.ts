import React, { useEffect, useLayoutEffect } from 'react';

// A4 dimensions in pixels (assuming 96 DPI)
// A4 is 210mm x 297mm
// 1mm = 3.78px
// Width: 794px
// Height: 1123px
const A4_HEIGHT_PX = 1123;
const PAGE_MARGIN_PX = 0; // Assuming full bleed or handled by padding

export const useResumePagination = (
    containerRef: React.RefObject<HTMLDivElement>,
    data: any,
    templateId: string,
    scale: number = 1
) => {

    useLayoutEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;

        // 1. Cleanup existing spacers to restore original layout for measurement
        const existingSpacers = container.querySelectorAll('.page-break-spacer');
        existingSpacers.forEach(el => el.remove());

        // 2. Wait for images/fonts (simplified)
        // In a real scenario, we might need a ResizeObserver or similar.

        // 3. Calculate Breaks
        // We need to account for the zoom scale.
        // The A4 height in pixels is constant (1123px), but getBoundingClientRect returns scaled values.
        const scaledPageHeight = A4_HEIGHT_PX * scale;
        const scaledSpacerHeight = 40 * scale;
        const scaledMargin = 20 * scale;

        let pageNumber = 1;

        // We will iterate through children to find where to insert breaks
        // This is a simplified approach. For complex nested structures, 
        // we might need to traverse deeper or use the "findSafeBreakPoint" logic.

        // However, since we can't easily split a text node or a deeply nested component 
        // without breaking React, we will look for "Block" level elements to push.

        // Get all direct children or significant blocks
        // We target elements that are safe to push (sections, divs)
        const elements = Array.from(container.querySelectorAll('section, .allow-break, .section-break > div'));

        // Sort elements by their position in the document to process them in order
        elements.sort((a, b) => {
            const rectA = a.getBoundingClientRect();
            const rectB = b.getBoundingClientRect();
            return rectA.top - rectB.top;
        });

        const containerTop = container.getBoundingClientRect().top;

        // We need to track where the current page ends
        let pageBottomLimit = scaledPageHeight;

        for (const el of elements) {
            const rect = el.getBoundingClientRect();
            // const elTop = rect.top - containerTop;
            const elBottom = rect.bottom - containerTop;
            // const elHeight = rect.height;

            // Check if this element crosses the page boundary
            if (elBottom > pageBottomLimit) {
                // This element crosses the line.
                // We need to insert a break BEFORE this element.

                // Create Spacer
                const spacer = document.createElement('div');
                spacer.className = 'page-break-spacer';
                spacer.style.height = '40px';
                spacer.style.background = '#f1f5f9'; // Match the background of the preview area
                spacer.style.borderTop = '1px solid #e2e8f0'; // Light border for page edge
                spacer.style.borderBottom = '1px solid #e2e8f0';

                // Handle padding to make spacer full width
                const computedStyle = window.getComputedStyle(container);
                const paddingLeft = computedStyle.paddingLeft;
                const paddingRight = computedStyle.paddingRight;

                spacer.style.marginLeft = `-${paddingLeft}`;
                spacer.style.marginRight = `-${paddingRight}`;
                spacer.style.width = `calc(100% + ${paddingLeft} + ${paddingRight})`;

                spacer.style.display = 'flex';
                spacer.style.alignItems = 'center';
                spacer.style.justifyContent = 'center';
                spacer.style.color = '#94a3b8';
                spacer.style.fontSize = '12px';
                spacer.style.fontWeight = '500';
                spacer.style.marginTop = '0';
                spacer.style.marginBottom = '0';
                spacer.style.boxShadow = 'inset 0 4px 6px -1px rgb(0 0 0 / 0.05)'; // Inner shadow for depth
                spacer.innerHTML = `<span>Page ${pageNumber + 1}</span>`;

                // Insert spacer before the element
                if (el.parentNode) {
                    el.parentNode.insertBefore(spacer, el);
                }

                // Update page limit
                // The new page starts after the spacer.
                // We effectively pushed the content down.
                // The new limit is the previous limit + A4_HEIGHT + spacerHeight
                pageBottomLimit += (scaledPageHeight + scaledSpacerHeight + scaledMargin);
                pageNumber++;
            }
        }

    }, [data, templateId, containerRef, scale]);
};
