import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ATSScoreTab from "./ATSScoreTab";

interface ATSCheckStepProps {
    data: any;
    onNext: () => void;
    onPrevious: () => void;
    resumeId?: string | null;
    // other props are not needed for this step but might be passed
    [key: string]: any;
}

const ATSCheckStep = ({ data, onNext, onPrevious, resumeId }: ATSCheckStepProps) => {
    return (
        <div className="space-y-6">
            <ATSScoreTab data={data} resumeId={resumeId} />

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
        </div>
    );
};

export default ATSCheckStep;
