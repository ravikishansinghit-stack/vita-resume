import { Button } from "@/components/ui/button";
import { Twitter, Facebook, Linkedin, Link as LinkIcon, Check, MessageCircle, Share2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface SocialShareProps {
    title: string;
    url: string;
}

export default function SocialShare({ title, url }: SocialShareProps) {
    const [copied, setCopied] = useState(false);
    const [shareCount, setShareCount] = useState(0);

    useEffect(() => {
        // Mock share count for demonstration
        const mockCount = Math.floor(Math.random() * 50) + 10;
        setShareCount(mockCount);
    }, [url]);

    const shareLinks = {
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
        whatsapp: `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`,
    };

    const handleShare = (platform: string, link: string) => {
        window.open(link, '_blank');
        setShareCount(prev => prev + 1);
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            toast.success("Link copied to clipboard!");
            setShareCount(prev => prev + 1);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            toast.error("Failed to copy link");
        }
    };

    return (
        <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 mr-2 text-slate-500 text-sm font-medium bg-slate-100 px-2 py-1 rounded-full">
                <Share2 className="w-3.5 h-3.5" />
                <span>{shareCount}</span>
            </div>
            <Button
                variant="outline"
                size="icon"
                className="rounded-full w-8 h-8 bg-[#1DA1F2]/10 text-[#1DA1F2] border-[#1DA1F2]/20 hover:bg-[#1DA1F2]/20"
                onClick={() => handleShare('twitter', shareLinks.twitter)}
                title="Share on Twitter"
            >
                <Twitter className="w-4 h-4" />
            </Button>
            <Button
                variant="outline"
                size="icon"
                className="rounded-full w-8 h-8 bg-[#0A66C2]/10 text-[#0A66C2] border-[#0A66C2]/20 hover:bg-[#0A66C2]/20"
                onClick={() => handleShare('linkedin', shareLinks.linkedin)}
                title="Share on LinkedIn"
            >
                <Linkedin className="w-4 h-4" />
            </Button>
            <Button
                variant="outline"
                size="icon"
                className="rounded-full w-8 h-8 bg-[#1877F2]/10 text-[#1877F2] border-[#1877F2]/20 hover:bg-[#1877F2]/20"
                onClick={() => handleShare('facebook', shareLinks.facebook)}
                title="Share on Facebook"
            >
                <Facebook className="w-4 h-4" />
            </Button>
            <Button
                variant="outline"
                size="icon"
                className="rounded-full w-8 h-8 bg-[#25D366]/10 text-[#25D366] border-[#25D366]/20 hover:bg-[#25D366]/20"
                onClick={() => handleShare('whatsapp', shareLinks.whatsapp)}
                title="Share on WhatsApp"
            >
                <MessageCircle className="w-4 h-4" />
            </Button>
            <Button
                variant="outline"
                size="icon"
                className="rounded-full w-8 h-8 hover:bg-slate-100"
                onClick={handleCopy}
                title="Copy Link"
            >
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <LinkIcon className="w-4 h-4 text-slate-600" />}
            </Button>
        </div>
    );
}
