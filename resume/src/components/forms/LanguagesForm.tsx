import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, ArrowRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Language {
    id: string;
    language: string;
    proficiency: string;
}

interface LanguagesFormProps {
    data: any;
    onUpdate: (section: string, data: any) => void;
    onNext: () => void;
    onPrevious: () => void;
    isLastStep: boolean;
    isFirstStep: boolean;
    completedSteps?: Set<number>;
}

const LanguagesForm = ({ data, onUpdate, onNext, onPrevious }: LanguagesFormProps) => {
    const [languages, setLanguages] = useState<Language[]>(
        data.languages?.length > 0 ? data.languages : [
            {
                id: '1',
                language: '',
                proficiency: ''
            }
        ]
    );

    useEffect(() => {
        onUpdate('languages', languages);
    }, [languages]);

    const addLanguage = () => {
        const newLanguage: Language = {
            id: Date.now().toString(),
            language: '',
            proficiency: ''
        };
        setLanguages([...languages, newLanguage]);
    };

    const removeLanguage = (id: string) => {
        if (languages.length > 1) {
            setLanguages(languages.filter(lang => lang.id !== id));
        }
    };

    const updateLanguage = (id: string, field: string, value: string) => {
        setLanguages(languages.map(lang =>
            lang.id === id ? { ...lang, [field]: value } : lang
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
            <div className="bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-green-800">
                    <strong>🌍 Global Skills:</strong> Showcase your language abilities. This is especially valuable for international roles or multicultural teams.
                </p>
            </div>

            {languages.map((lang, index) => (
                <Card key={lang.id} className="border-2 border-gray-100">
                    <CardHeader className="flex flex-row items-center justify-between pb-4">
                        <CardTitle className="text-lg">
                            Language {index + 1}
                        </CardTitle>
                        {languages.length > 1 && (
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => removeLanguage(lang.id)}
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
                                    Language *
                                </Label>
                                <Input
                                    value={lang.language}
                                    onChange={(e) => updateLanguage(lang.id, 'language', e.target.value)}
                                    placeholder="English, Spanish, French..."
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label className="text-sm font-medium text-gray-700">
                                    Proficiency *
                                </Label>
                                <Select
                                    value={lang.proficiency}
                                    onValueChange={(value) => updateLanguage(lang.id, 'proficiency', value)}
                                >
                                    <SelectTrigger className="mt-1">
                                        <SelectValue placeholder="Select proficiency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Native">Native/Bilingual</SelectItem>
                                        <SelectItem value="Fluent">Fluent</SelectItem>
                                        <SelectItem value="Professional">Professional Working</SelectItem>
                                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                                        <SelectItem value="Elementary">Elementary</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}

            <Button
                type="button"
                variant="outline"
                onClick={addLanguage}
                className="w-full border-dashed border-2 border-gray-300 hover:border-blue-400 hover:bg-blue-50"
            >
                <Plus className="w-4 h-4 mr-2" />
                Add Another Language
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
                    Continue to Preview
                    <ArrowRight className="w-4 h-4" />
                </Button>
            </div>
        </form>
    );
};

export default LanguagesForm;
