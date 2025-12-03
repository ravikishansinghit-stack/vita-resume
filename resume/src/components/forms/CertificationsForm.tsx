import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, ArrowRight } from "lucide-react";

interface Certification {
    id: string;
    name: string;
    issuer: string;
    date: string;
    link: string;
}

interface CertificationsFormProps {
    data: any;
    onUpdate: (section: string, data: any) => void;
    onNext: () => void;
    onPrevious: () => void;
    isLastStep: boolean;
    isFirstStep: boolean;
    completedSteps?: Set<number>;
}

const CertificationsForm = ({ data, onUpdate, onNext, onPrevious }: CertificationsFormProps) => {
    const [certifications, setCertifications] = useState<Certification[]>(
        data.certifications?.length > 0 ? data.certifications : [
            {
                id: '1',
                name: '',
                issuer: '',
                date: '',
                link: ''
            }
        ]
    );

    useEffect(() => {
        onUpdate('certifications', certifications);
    }, [certifications]);

    const addCertification = () => {
        const newCertification: Certification = {
            id: Date.now().toString(),
            name: '',
            issuer: '',
            date: '',
            link: ''
        };
        setCertifications([...certifications, newCertification]);
    };

    const removeCertification = (id: string) => {
        if (certifications.length > 1) {
            setCertifications(certifications.filter(cert => cert.id !== id));
        }
    };

    const updateCertification = (id: string, field: string, value: string) => {
        setCertifications(certifications.map(cert =>
            cert.id === id ? { ...cert, [field]: value } : cert
        ));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (onNext && typeof onNext === 'function') {
            onNext();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800">
                    <strong>🏆 Boost Your Resume:</strong> Add professional certifications, licenses, or awards to stand out. This section is optional but highly recommended for technical roles.
                </p>
            </div>

            {certifications.map((cert, index) => (
                <Card key={cert.id} className="border-2 border-gray-100">
                    <CardHeader className="flex flex-row items-center justify-between pb-4">
                        <CardTitle className="text-lg">
                            Certification {index + 1}
                        </CardTitle>
                        {certifications.length > 1 && (
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => removeCertification(cert.id)}
                                className="text-red-600 border-red-200 hover:bg-red-50"
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        )}
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <Label className="text-sm font-medium text-gray-700">
                                    Certification Name *
                                </Label>
                                <Input
                                    value={cert.name}
                                    onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                                    placeholder="AWS Certified Solutions Architect"
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label className="text-sm font-medium text-gray-700">
                                    Issuing Organization *
                                </Label>
                                <Input
                                    value={cert.issuer}
                                    onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                                    placeholder="Amazon Web Services"
                                    className="mt-1"
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <Label className="text-sm font-medium text-gray-700">
                                    Date Issued
                                </Label>
                                <Input
                                    type="month"
                                    value={cert.date}
                                    onChange={(e) => updateCertification(cert.id, 'date', e.target.value)}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label className="text-sm font-medium text-gray-700">
                                    Credential Link (Optional)
                                </Label>
                                <Input
                                    value={cert.link}
                                    onChange={(e) => updateCertification(cert.id, 'link', e.target.value)}
                                    placeholder="https://..."
                                    className="mt-1"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}

            <Button
                type="button"
                variant="outline"
                onClick={addCertification}
                className="w-full border-dashed border-2 border-gray-300 hover:border-blue-400 hover:bg-blue-50"
            >
                <Plus className="w-4 h-4 mr-2" />
                Add Another Certification
            </Button>

            <div className="flex justify-between pt-6">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onPrevious}
                    className="flex items-center gap-2"
                >
                    ← Previous
                </Button>
                <Button
                    type="button"
                    variant="default"
                    onClick={onNext}
                    className="flex items-center gap-2"
                >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                </Button>
            </div>
        </form>
    );
};

export default CertificationsForm;
