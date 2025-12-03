import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, AlertTriangle, XCircle, Award, Target, Zap, BarChart3 } from "lucide-react";
import { ATSAnalysisResult } from "@/utils/atsAnalyzer";
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ATSResultsDisplayProps {
    results: ATSAnalysisResult;
}

export const ATSResultsDisplay = ({ results }: ATSResultsDisplayProps) => {
    const ScoreGauge = ({ score, grade, passRate }: { score: number; grade: string; passRate: number }) => {
        const data = [
            { name: 'Score', value: score },
            { name: 'Remaining', value: 100 - score }
        ];
        const COLORS = [score >= 90 ? '#22c55e' : score >= 75 ? '#3b82f6' : score >= 60 ? '#eab308' : '#ef4444', '#e2e8f0'];

        return (
            <div className="space-y-4">
                <div className="h-48 w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                startAngle={180}
                                endAngle={0}
                                paddingAngle={0}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center mt-4">
                        <div className="text-5xl font-bold text-slate-900">{score}</div>
                        <div className="text-2xl font-bold text-blue-600">{grade}</div>
                        <div className="text-xs text-slate-500 mt-1">ATS Score</div>
                    </div>
                </div>
                <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-700">{passRate}%</div>
                        <div className="text-xs text-blue-600">Estimated ATS Pass Rate</div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Main Score Card */}
            <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Award className="w-6 h-6 text-blue-600" />
                            <span>Analysis Results</span>
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm font-bold ${results.score >= 90 ? 'bg-green-100 text-green-700' :
                                results.score >= 75 ? 'bg-blue-100 text-blue-700' :
                                    results.score >= 60 ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-red-100 text-red-700'
                            }`}>
                            {results.summary}
                        </span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
                        <ScoreGauge score={results.score} grade={results.grade} passRate={results.passRate} />

                        {/* Quick Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                                <div className="text-3xl font-bold text-blue-700">{results.formatting.wordCount}</div>
                                <div className="text-xs text-blue-600 font-medium">Words</div>
                            </div>
                            <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                                <div className="text-3xl font-bold text-purple-700">{results.keywords.found.length}</div>
                                <div className="text-xs text-purple-600 font-medium">Skills Found</div>
                            </div>
                            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
                                <div className="text-3xl font-bold text-green-700">{results.actionVerbs.count}</div>
                                <div className="text-xs text-green-600 font-medium">Action Verbs</div>
                            </div>
                            <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                                <div className="text-3xl font-bold text-orange-700">{results.quantifiableAchievements.count}</div>
                                <div className="text-xs text-orange-600 font-medium">Achievements</div>
                            </div>
                        </div>
                    </div>

                    {/* Detailed Metrics */}
                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 font-medium">Contact Info</span>
                                <span className="text-slate-900 font-bold">
                                    {Object.values(results.contactInfo).filter(Boolean).length}/6
                                </span>
                            </div>
                            <Progress
                                value={(Object.values(results.contactInfo).filter(Boolean).length / 6) * 100}
                                className="h-2 bg-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 font-medium">Key Sections</span>
                                <span className="text-slate-900 font-bold">
                                    {Object.values(results.sections).filter(Boolean).length}/7
                                </span>
                            </div>
                            <Progress
                                value={(Object.values(results.sections).filter(Boolean).length / 7) * 100}
                                className="h-2 bg-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600 font-medium">ATS Compatibility</span>
                                <span className="text-slate-900 font-bold">{results.detailedMetrics.atsCompatibility}%</span>
                            </div>
                            <Progress
                                value={results.detailedMetrics.atsCompatibility}
                                className="h-2 bg-slate-200"
                            />
                        </div>
                    </div>

                    {/* Tabbed Content */}
                    <Tabs defaultValue="suggestions" className="w-full">
                        <TabsList className="w-full grid grid-cols-5 mb-4">
                            <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
                            <TabsTrigger value="keywords">Keywords</TabsTrigger>
                            <TabsTrigger value="achievements">Impact</TabsTrigger>
                            <TabsTrigger value="verbs">Action Verbs</TabsTrigger>
                            <TabsTrigger value="metrics">Breakdown</TabsTrigger>
                        </TabsList>

                        {/* Suggestions Tab */}
                        <TabsContent value="suggestions" className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                            {results.suggestions.map((suggestion, index) => (
                                <div key={index} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
                                    {suggestion.type === 'positive' ? (
                                        <div className="p-2 bg-green-100 rounded-full flex-shrink-0">
                                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                                        </div>
                                    ) : suggestion.type === 'warning' ? (
                                        <div className="p-2 bg-orange-100 rounded-full flex-shrink-0">
                                            <AlertTriangle className="w-4 h-4 text-orange-600" />
                                        </div>
                                    ) : (
                                        <div className="p-2 bg-red-100 rounded-full flex-shrink-0">
                                            <XCircle className="w-4 h-4 text-red-600" />
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <p className="text-sm text-slate-700 leading-relaxed">{suggestion.text}</p>
                                        <span className="text-xs text-slate-400 mt-1 inline-block">
                                            {suggestion.category.charAt(0).toUpperCase() + suggestion.category.slice(1)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </TabsContent>

                        {/* Keywords Tab */}
                        <TabsContent value="keywords" className="space-y-4">
                            <div>
                                <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                    <Target className="w-4 h-4" />
                                    Top Keywords ({results.keywords.topKeywords.length})
                                </h4>
                                <div className="space-y-2">
                                    {results.keywords.topKeywords.map((item, i) => (
                                        <div key={i} className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
                                            <span className="text-sm font-medium text-blue-900">{item.keyword}</span>
                                            <span className="px-2 py-1 bg-blue-200 text-blue-700 rounded-full text-xs font-bold">
                                                {item.count}x
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-slate-700 mb-3">All Skills ({results.keywords.found.length})</h4>
                                <div className="flex flex-wrap gap-2">
                                    {results.keywords.found.map((skill, i) => (
                                        <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium border border-slate-200">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </TabsContent>

                        {/* Achievements Tab */}
                        <TabsContent value="achievements" className="space-y-4">
                            <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                                <div className="flex items-center gap-2 mb-3">
                                    <Zap className="w-5 h-5 text-green-600" />
                                    <h4 className="font-semibold text-green-900">Quantifiable Achievements</h4>
                                </div>
                                {results.quantifiableAchievements.count > 0 ? (
                                    <ul className="space-y-2">
                                        {results.quantifiableAchievements.examples.map((achievement, i) => (
                                            <li key={i} className="text-sm text-green-800 flex items-start gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                                                <span>{achievement}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-green-700">
                                        No quantifiable achievements found. Add metrics like "Increased sales by 30%" or "Managed team of 10+"
                                    </p>
                                )}
                            </div>
                        </TabsContent>

                        {/* Action Verbs Tab */}
                        <TabsContent value="verbs" className="space-y-4">
                            <div>
                                <h4 className="text-sm font-semibold text-slate-700 mb-3">Strong Action Verbs ({results.actionVerbs.strongVerbs.length})</h4>
                                <div className="flex flex-wrap gap-2">
                                    {results.actionVerbs.strongVerbs.map((verb, i) => (
                                        <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium border border-green-200">
                                            {verb}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {results.actionVerbs.weakPhrases.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-700 mb-3">Weak Phrases to Replace</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {results.actionVerbs.weakPhrases.map((phrase, i) => (
                                            <span key={i} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium border border-red-200">
                                                {phrase}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </TabsContent>

                        {/* Metrics Tab with Breakdown */}
                        <TabsContent value="metrics" className="space-y-4">
                            {/* Score Breakdown */}
                            <div className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200">
                                <h4 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                                    <BarChart3 className="w-4 h-4" />
                                    Score Breakdown (Total: {results.score}/100)
                                </h4>
                                <div className="space-y-3">
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-slate-600">Contact Info</span>
                                            <span className="font-bold text-slate-900">{results.breakdown.contactInfoScore}/15</span>
                                        </div>
                                        <Progress value={(results.breakdown.contactInfoScore / 15) * 100} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-slate-600">Content & Sections</span>
                                            <span className="font-bold text-slate-900">{results.breakdown.contentScore}/25</span>
                                        </div>
                                        <Progress value={(results.breakdown.contentScore / 25) * 100} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-slate-600">Keywords</span>
                                            <span className="font-bold text-slate-900">{results.breakdown.keywordsScore}/25</span>
                                        </div>
                                        <Progress value={(results.breakdown.keywordsScore / 25) * 100} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-slate-600">Formatting</span>
                                            <span className="font-bold text-slate-900">{results.breakdown.formattingScore}/20</span>
                                        </div>
                                        <Progress value={(results.breakdown.formattingScore / 20) * 100} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-slate-600">Impact & Achievements</span>
                                            <span className="font-bold text-slate-900">{results.breakdown.impactScore}/15</span>
                                        </div>
                                        <Progress value={(results.breakdown.impactScore / 15) * 100} className="h-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                                    <div className="text-2xl font-bold text-slate-900">{results.detailedMetrics.technicalSkillsCount}</div>
                                    <div className="text-xs text-slate-600">Technical Skills</div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                                    <div className="text-2xl font-bold text-slate-900">{results.detailedMetrics.softSkillsCount}</div>
                                    <div className="text-xs text-slate-600">Soft Skills</div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                                    <div className="text-2xl font-bold text-slate-900">{Math.round(results.detailedMetrics.industryRelevance)}%</div>
                                    <div className="text-xs text-slate-600">Industry Relevance</div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                                    <div className="text-2xl font-bold text-slate-900">{results.detailedMetrics.uniquenessScore}%</div>
                                    <div className="text-xs text-slate-600">Uniqueness Score</div>
                                </div>
                            </div>

                            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                                <h4 className="text-sm font-semibold text-blue-900 mb-2">Document Stats</h4>
                                <div className="space-y-1 text-sm text-blue-800">
                                    <p>• Page Count: ~{results.formatting.pageCountEstimate} page(s)</p>
                                    <p>• Word Count: {results.formatting.wordCount} words</p>
                                    <p>• Bullet Points: {results.formatting.bulletPoints ? 'Yes ✓' : 'No ✗'}</p>
                                    <p>• Avg Bullet Length: {results.formatting.avgBulletLength} words</p>
                                    <p>• Contains Metrics: {results.formatting.hasNumbers ? 'Yes ✓' : 'No ✗'}</p>
                                    <p>• Readability: {results.formatting.readabilityScore}%</p>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
};
