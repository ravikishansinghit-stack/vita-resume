import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    url?: string;
    type?: string;
    author?: string;
    publishedTime?: string;
    modifiedTime?: string;
}

export const SEO = ({
    title = "VitaBuilder - AI-Powered Resume Builder",
    description = "Create professional, ATS-friendly resumes in minutes with AI assistance. Choose from 48+ templates and get hired faster.",
    keywords = "resume builder, AI resume, CV maker, ATS friendly resume, professional resume templates, job application, career tools, resume creator, online resume builder, free resume maker",
    image = "/tarp-logo.png",
    url = "https://vitabuilder.com",
    type = "website",
    author = "VitaBuilder Team",
    publishedTime,
    modifiedTime
}: SEOProps) => {
    const siteTitle = title === "VitaBuilder - AI-Powered Resume Builder" ? title : `${title} | VitaBuilder`;
    const siteName = "VitaBuilder";
    const fullImageUrl = image.startsWith('http') ? image : `${url}${image}`;

    // Structured Data (JSON-LD) for better SEO
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": siteName,
        "description": description,
        "url": url,
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "ratingCount": "1250"
        },
        "author": {
            "@type": "Organization",
            "name": author
        }
    };

    const breadcrumbData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [{
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": url
        }]
    };

    return (
        <Helmet>
            {/* Standard Metadata */}
            <html lang="en" />
            <title>{siteTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="author" content={author} />
            <link rel="canonical" href={url} />

            {/* Viewport for responsive design */}
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />

            {/* Theme color for mobile browsers */}
            <meta name="theme-color" content="#1e293b" />

            {/* Robots meta tags */}
            <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
            <meta name="googlebot" content="index, follow" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={siteTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={fullImageUrl} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:locale" content="en_US" />
            {publishedTime && <meta property="article:published_time" content={publishedTime} />}
            {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={url} />
            <meta name="twitter:title" content={siteTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={fullImageUrl} />
            <meta name="twitter:creator" content="@vitabuilder" />
            <meta name="twitter:site" content="@vitabuilder" />

            {/* Additional SEO tags */}
            <meta name="format-detection" content="telephone=no" />
            <meta httpEquiv="x-ua-compatible" content="IE=edge" />

            {/* Structured Data */}
            <script type="application/ld+json">
                {JSON.stringify(structuredData)}
            </script>
            <script type="application/ld+json">
                {JSON.stringify(breadcrumbData)}
            </script>

            {/* Preconnect to external domains for performance */}
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link rel="preconnect" href="https://fhnlzwtpyzzjptvpwrlv.supabase.co" />

            {/* DNS prefetch for faster loading */}
            <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
            <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        </Helmet>
    );
};
