import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, Target, RefreshCw } from 'lucide-react';

interface LiveATSScorerProps {
    resumeData: any;
}

const LiveATSScorer = ({ resumeData }: LiveATSScorerProps) => {
    const [jobDescription, setJobDescription] = useState('');
    const [score, setScore] = useState(0);
    const [missingKeywords, setMissingKeywords] = useState<string[]>([]);
    const [matchedKeywords, setMatchedKeywords] = useState<string[]>([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    // Simple keyword extraction and matching logic
    const analyzeMatch = (jd: string, data: any) => {
        if (!jd.trim()) {
            setScore(0);
            setMissingKeywords([]);
            setMatchedKeywords([]);
            return;
        }

        setIsAnalyzing(true);

        // Simulate processing time for "real-time" feel
        setTimeout(() => {
            const jdText = jd.toLowerCase();
            // Extract potential keywords (simple regex for words > 3 chars)
            const potentialKeywords = jdText.match(/\b[a-z]{4,}\b/g) || [];
            // Filter out common stop words (very basic list)
            const stopWords = ['this', 'that', 'with', 'from', 'have', 'will', 'your', 'their', 'what', 'about', 'more', 'when', 'make', 'time', 'just', 'into', 'year', 'good', 'some', 'could', 'them', 'other', 'than', 'then', 'look', 'only', 'come', 'its', 'over', 'think', 'also', 'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way', 'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us'];
            const uniqueKeywords = Array.from(new Set(potentialKeywords.filter(k => !stopWords.includes(k))));

            // Flatten resume data to string
            const resumeString = JSON.stringify(data).toLowerCase();

            const matched = uniqueKeywords.filter(keyword => resumeString.includes(keyword));
            const missing = uniqueKeywords.filter(keyword => !resumeString.includes(keyword));

            const calculatedScore = Math.round((matched.length / uniqueKeywords.length) * 100) || 0;

            setScore(calculatedScore);
            setMatchedKeywords(matched);
            setMissingKeywords(missing.slice(0, 10)); // Top 10 missing
            setIsAnalyzing(false);
        }, 500);
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            analyzeMatch(jobDescription, resumeData);
        }, 1000); // Debounce analysis

        return () => clearTimeout(timer);
    }, [jobDescription, resumeData]);

    return (
        <div className="space-y-4">
            <Card className="border-blue-200 bg-blue-50">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-blue-900 flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        Target Job Match
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <Textarea
                            placeholder="Paste the job description here to see your match score..."
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            className="min-h-[100px] text-xs bg-white"
                        />

                        {jobDescription && (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-700">Match Score</span>
                                    <span className={`text-lg font-bold ${score >= 70 ? 'text-green-600' : score >= 40 ? 'text-yellow-600' : 'text-red-600'}`}>
                                        {isAnalyzing ? '...' : `${score}%`}
                                    </span>
                                </div>
                                <Progress value={score} className="h-2" />

                                {!isAnalyzing && (
                                    <div className="space-y-2">
                                        {missingKeywords.length > 0 && (
                                            <div className="text-xs">
                                                <p className="font-semibold text-red-600 mb-1">Missing Keywords:</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {missingKeywords.map(k => (
                                                        <Badge key={k} variant="outline" className="bg-red-50 text-red-700 border-red-200 text-[10px] px-1 py-0">
                                                            {k}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        {matchedKeywords.length > 0 && (
                                            <div className="text-xs">
                                                <p className="font-semibold text-green-600 mb-1">Matched:</p>
                                                <p className="text-gray-500">{matchedKeywords.length} keywords found</p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default LiveATSScorer;
