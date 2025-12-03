import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SEO } from './SEO';
import { HelmetProvider } from 'react-helmet-async';

describe('SEO Component', () => {
    const renderWithHelmet = (component: React.ReactElement) => {
        return render(
            <HelmetProvider>
                {component}
            </HelmetProvider>
        );
    };

    it('renders with default props', () => {
        renderWithHelmet(<SEO />);
        // Component should render without errors
        expect(document.title).toBeDefined();
    });

    it('sets custom title', () => {
        renderWithHelmet(<SEO title="Test Page" />);
        expect(document.title).toBe('Test Page | VitaBuilder');
    });

    it('sets custom description', () => {
        const description = "Test description";
        renderWithHelmet(<SEO description={description} />);
        const metaDescription = document.querySelector('meta[name="description"]');
        expect(metaDescription?.getAttribute('content')).toBe(description);
    });

    it('includes Open Graph meta tags', () => {
        renderWithHelmet(<SEO title="Test" url="https://example.com" />);
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const ogUrl = document.querySelector('meta[property="og:url"]');

        expect(ogTitle).toBeTruthy();
        expect(ogUrl?.getAttribute('content')).toBe('https://example.com');
    });

    it('includes Twitter Card meta tags', () => {
        renderWithHelmet(<SEO />);
        const twitterCard = document.querySelector('meta[name="twitter:card"]');
        expect(twitterCard?.getAttribute('content')).toBe('summary_large_image');
    });

    it('includes structured data', () => {
        renderWithHelmet(<SEO />);
        const scripts = document.querySelectorAll('script[type="application/ld+json"]');
        expect(scripts.length).toBeGreaterThan(0);
    });
});
