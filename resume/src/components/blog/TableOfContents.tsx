import { useEffect, useState } from 'react';
import { List } from 'lucide-react';

interface TOCItem {
    id: string;
    text: string;
    level: number;
}

interface TableOfContentsProps {
    content: string;
}

export default function TableOfContents({ content }: TableOfContentsProps) {
    const [tocItems, setTocItems] = useState<TOCItem[]>([]);
    const [activeId, setActiveId] = useState<string>('');

    useEffect(() => {
        // Parse HTML content to extract headings
        const parser = new DOMParser();
        const doc = parser.parseFromString(content, 'text/html');
        const headings = doc.querySelectorAll('h1, h2, h3, h4');

        const items: TOCItem[] = Array.from(headings).map((heading, index) => {
            const id = `heading-${index}`;
            heading.id = id;
            return {
                id,
                text: heading.textContent || '',
                level: parseInt(heading.tagName.charAt(1))
            };
        });

        setTocItems(items);

        // Scroll spy functionality
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: '-80px 0px -80% 0px' }
        );

        headings.forEach((heading) => observer.observe(heading));

        return () => observer.disconnect();
    }, [content]);

    const scrollToHeading = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    if (tocItems.length === 0) return null;

    return (
        <div className="sticky top-24 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <List className="w-5 h-5 text-slate-700" />
                <h3 className="font-bold text-slate-900">Table of Contents</h3>
            </div>
            <nav className="space-y-2">
                {tocItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => scrollToHeading(item.id)}
                        className={`block w-full text-left text-sm transition-all ${activeId === item.id
                                ? 'text-blue-600 font-semibold border-l-2 border-blue-600 pl-3'
                                : 'text-slate-600 hover:text-slate-900 border-l-2 border-transparent pl-3 hover:border-slate-300'
                            }`}
                        style={{ paddingLeft: `${(item.level - 1) * 12 + 12}px` }}
                    >
                        {item.text}
                    </button>
                ))}
            </nav>
        </div>
    );
}
