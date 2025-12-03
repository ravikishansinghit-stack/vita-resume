import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/auth/AuthProvider';
import { TrendingUp, TrendingDown, Minus, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ATSScoreHistory {
    id: string;
    resume_id: string;
    score: number;
    industry: string | null;
    created_at: string;
    suggestions: any;
}

interface ATSScoreHistoryProps {
    resumeId: string;
}

export function ATSScoreHistoryChart({ resumeId }: ATSScoreHistoryProps) {
    const { user } = useAuth();
    const [history, setHistory] = useState<ATSScoreHistory[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user && resumeId) {
            loadHistory();
        }
    }, [user, resumeId]);

    const loadHistory = async () => {
        try {
            const { data, error } = await supabase
                .from('ats_score_history')
                .select('*')
                .eq('resume_id', resumeId)
                .order('created_at', { ascending: true });

            if (error) throw error;
            setHistory(data || []);
        } catch (error) {
            console.error('Error loading ATS history:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Card>
                <CardContent className="py-8">
                    <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (history.length === 0) {
        return (
            <Card className="border-dashed border-2">
                <CardContent className="py-8 text-center">
                    <TrendingUp className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-600">No ATS score history yet</p>
                    <p className="text-sm text-slate-500 mt-1">
                        Scores will be tracked automatically as you make changes
                    </p>
                </CardContent>
            </Card>
        );
    }

    const chartData = history.map(item => ({
        date: format(new Date(item.created_at), 'MMM dd'),
        score: item.score,
        fullDate: format(new Date(item.created_at), 'PPP'),
    }));

    const latestScore = history[history.length - 1]?.score || 0;
    const previousScore = history.length > 1 ? history[history.length - 2]?.score : latestScore;
    const scoreDiff = latestScore - previousScore;
    const percentChange = previousScore > 0 ? ((scoreDiff / previousScore) * 100).toFixed(1) : 0;

    const getTrendIcon = () => {
        if (scoreDiff > 0) return <TrendingUp className="w-5 h-5 text-green-600" />;
        if (scoreDiff < 0) return <TrendingDown className="w-5 h-5 text-red-600" />;
        return <Minus className="w-5 h-5 text-slate-600" />;
    };

    const getTrendColor = () => {
        if (scoreDiff > 0) return 'text-green-600';
        if (scoreDiff < 0) return 'text-red-600';
        return 'text-slate-600';
    };

    return (
        <Card className="shadow-lg border-slate-200">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                            ATS Score History
                        </CardTitle>
                        <CardDescription>Track your resume's ATS score improvements over time</CardDescription>
                    </div>
                    <div className="text-right">
                        <div className="text-3xl font-bold text-slate-900">{latestScore}%</div>
                        <div className={`flex items-center gap-1 text-sm font-medium ${getTrendColor()}`}>
                            {getTrendIcon()}
                            {scoreDiff !== 0 && (
                                <span>
                                    {scoreDiff > 0 ? '+' : ''}{scoreDiff} ({percentChange}%)
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                            <XAxis
                                dataKey="date"
                                stroke="#64748b"
                                style={{ fontSize: '12px' }}
                            />
                            <YAxis
                                domain={[0, 100]}
                                stroke="#64748b"
                                style={{ fontSize: '12px' }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'white',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                                }}
                                labelFormatter={(label, payload) => {
                                    if (payload && payload[0]) {
                                        return payload[0].payload.fullDate;
                                    }
                                    return label;
                                }}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="score"
                                stroke="#3b82f6"
                                strokeWidth={3}
                                dot={{ fill: '#3b82f6', r: 5 }}
                                activeDot={{ r: 7 }}
                                name="ATS Score"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Score History List */}
                <div className="mt-6 space-y-2">
                    <h4 className="text-sm font-semibold text-slate-700 mb-3">Recent Scores</h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                        {history.slice().reverse().map((item, index) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-slate-400" />
                                    <span className="text-sm text-slate-600">
                                        {format(new Date(item.created_at), 'PPP')}
                                    </span>
                                    {item.industry && (
                                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                                            {item.industry}
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-slate-900">{item.score}%</span>
                                    {index < history.length - 1 && (
                                        <span className={`text-xs ${item.score > history[history.length - index - 2].score
                                                ? 'text-green-600'
                                                : item.score < history[history.length - index - 2].score
                                                    ? 'text-red-600'
                                                    : 'text-slate-600'
                                            }`}>
                                            {item.score > history[history.length - index - 2].score && '+'}
                                            {item.score - history[history.length - index - 2].score}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
