import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { JobApplication } from '@/pages/JobTracker';
import { DollarSign, MapPin, Briefcase, TrendingUp, Award } from 'lucide-react';

interface OfferComparisonProps {
    offers: JobApplication[];
}

export function OfferComparison({ offers }: OfferComparisonProps) {
    if (offers.length === 0) {
        return (
            <Card className="border-dashed border-2 border-slate-200 bg-white/50">
                <CardContent className="flex flex-col items-center justify-center py-16">
                    <Award className="w-16 h-16 text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No Offers Yet</h3>
                    <p className="text-slate-500 text-center max-w-md">
                        When you receive job offers, they'll appear here for easy comparison
                    </p>
                </CardContent>
            </Card>
        );
    }

    const sortedOffers = [...offers].sort((a, b) => {
        const amountA = a.offer_amount || 0;
        const amountB = b.offer_amount || 0;
        return amountB - amountA;
    });

    const highestOffer = sortedOffers[0];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Offer Comparison</h2>
                    <p className="text-slate-600 mt-1">Compare your job offers side by side</p>
                </div>
                <Badge className="bg-green-100 text-green-800 text-sm px-3 py-1">
                    {offers.length} Offer{offers.length > 1 ? 's' : ''}
                </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedOffers.map((offer, index) => (
                    <Card
                        key={offer.id}
                        className={`relative overflow-hidden transition-all duration-300 ${offer.id === highestOffer.id
                                ? 'border-2 border-green-500 shadow-xl'
                                : 'border-slate-200 shadow-md hover:shadow-lg'
                            }`}
                    >
                        {offer.id === highestOffer.id && (
                            <div className="absolute top-0 right-0 bg-green-500 text-white px-3 py-1 text-xs font-bold rounded-bl-lg">
                                HIGHEST OFFER
                            </div>
                        )}

                        <CardHeader className="bg-gradient-to-br from-slate-50 to-blue-50 border-b border-slate-100">
                            <div className="space-y-2">
                                <CardTitle className="text-xl font-bold text-slate-900">
                                    {offer.company_name}
                                </CardTitle>
                                <p className="text-sm text-slate-600 font-medium">{offer.job_title}</p>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-4 pt-6">
                            {/* Offer Amount */}
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <DollarSign className="w-5 h-5 text-green-600" />
                                        <span className="text-sm font-medium text-green-900">Salary</span>
                                    </div>
                                    <span className="text-2xl font-bold text-green-700">
                                        {offer.offer_amount
                                            ? `$${offer.offer_amount.toLocaleString()}`
                                            : 'Not specified'
                                        }
                                    </span>
                                </div>
                            </div>

                            {/* Location */}
                            {offer.location && (
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <MapPin className="w-4 h-4 text-slate-400" />
                                    <span>{offer.location}</span>
                                </div>
                            )}

                            {/* Salary Range (if different from offer) */}
                            {offer.salary_range && (
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <TrendingUp className="w-4 h-4 text-slate-400" />
                                    <span>Range: {offer.salary_range}</span>
                                </div>
                            )}

                            {/* Offer Details */}
                            {offer.offer_details && typeof offer.offer_details === 'object' && (
                                <div className="space-y-2 pt-2 border-t border-slate-100">
                                    <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                                        Additional Details
                                    </h4>
                                    {Object.entries(offer.offer_details).map(([key, value]) => (
                                        <div key={key} className="flex justify-between text-sm">
                                            <span className="text-slate-600 capitalize">{key.replace(/_/g, ' ')}</span>
                                            <span className="text-slate-900 font-medium">{String(value)}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Notes */}
                            {offer.notes && (
                                <div className="pt-2 border-t border-slate-100">
                                    <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                                        Notes
                                    </h4>
                                    <p className="text-sm text-slate-600 line-clamp-3">{offer.notes}</p>
                                </div>
                            )}

                            {/* Ranking Badge */}
                            <div className="flex items-center justify-center pt-2">
                                <Badge variant="outline" className="text-xs">
                                    #{index + 1} of {offers.length}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Summary Stats */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-slate-200">
                <CardHeader>
                    <CardTitle className="text-lg">Offer Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-blue-600">
                                ${Math.max(...offers.map(o => o.offer_amount || 0)).toLocaleString()}
                            </div>
                            <p className="text-sm text-slate-600 mt-1">Highest Offer</p>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-purple-600">
                                ${Math.round(
                                    offers.reduce((sum, o) => sum + (o.offer_amount || 0), 0) / offers.length
                                ).toLocaleString()}
                            </div>
                            <p className="text-sm text-slate-600 mt-1">Average Offer</p>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-green-600">
                                ${(
                                    Math.max(...offers.map(o => o.offer_amount || 0)) -
                                    Math.min(...offers.filter(o => o.offer_amount).map(o => o.offer_amount || 0))
                                ).toLocaleString()}
                            </div>
                            <p className="text-sm text-slate-600 mt-1">Offer Range</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
