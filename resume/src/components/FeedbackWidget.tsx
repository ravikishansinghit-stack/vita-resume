import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Send, Clock } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/auth/AuthProvider";

export function FeedbackWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [feedback, setFeedback] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [cooldownRemaining, setCooldownRemaining] = useState(0);
    const { user } = useAuth();

    // Cooldown duration in seconds (1 minute for widget)
    const COOLDOWN_DURATION = 60;

    // Check for existing cooldown on mount and when dialog opens
    useEffect(() => {
        if (isOpen) {
            const storedTime = localStorage.getItem('lastFeedbackWidgetSubmission');
            if (storedTime) {
                const timePassed = Math.floor((Date.now() - parseInt(storedTime)) / 1000);
                if (timePassed < COOLDOWN_DURATION) {
                    setCooldownRemaining(COOLDOWN_DURATION - timePassed);
                }
            }
        }
    }, [isOpen]);

    // Countdown timer
    useEffect(() => {
        if (cooldownRemaining > 0) {
            const timer = setInterval(() => {
                setCooldownRemaining(prev => {
                    if (prev <= 1) return 0;
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [cooldownRemaining]);

    const handleSubmit = async () => {
        if (!feedback.trim()) {
            toast.error('Please enter your feedback');
            return;
        }

        if (feedback.trim().length < 5) {
            toast.error('Please provide more detailed feedback (at least 5 characters)');
            return;
        }

        if (isSubmitting) {
            toast.error('Please wait, sending your feedback...');
            return;
        }

        if (cooldownRemaining > 0) {
            toast.error(`Please wait ${cooldownRemaining} seconds before sending another feedback.`);
            return;
        }

        setIsSubmitting(true);

        try {
            const { error } = await supabase
                .from('feedback')
                .insert([
                    {
                        user_id: user?.id || null,
                        user_email: user?.email || null,
                        user_name: user?.user_metadata?.full_name || null,
                        type: 'widget',
                        message: feedback.trim(),
                        status: 'new'
                    }
                ]);

            if (error) throw error;

            // Set cooldown
            const currentTime = Date.now();
            localStorage.setItem('lastFeedbackWidgetSubmission', currentTime.toString());
            setCooldownRemaining(COOLDOWN_DURATION);

            toast.success("Thanks for your feedback!", {
                description: "We appreciate your input and will look into it."
            });

            setFeedback("");
            setIsOpen(false);
        } catch (error) {
            console.error('Error submitting feedback:', error);
            toast.error("Failed to submit feedback", {
                description: "Please try again later."
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button
                    className="fixed bottom-4 right-4 z-50 rounded-full shadow-lg h-12 w-12 p-0 bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-110"
                    size="icon"
                >
                    <MessageSquare className="h-6 w-6 text-white" />
                    <span className="sr-only">Send Feedback</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Send Feedback</DialogTitle>
                    <DialogDescription>
                        Found a bug? Have a feature request? Let us know!
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <Textarea
                        placeholder="Tell us what you think..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="min-h-[100px]"
                        disabled={isSubmitting || cooldownRemaining > 0}
                    />
                    {cooldownRemaining > 0 && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-center gap-2">
                            <Clock className="h-4 w-4 text-yellow-600" />
                            <p className="text-sm text-yellow-800">
                                Please wait <span className="font-semibold">{cooldownRemaining}s</span> before sending another feedback.
                            </p>
                        </div>
                    )}
                </div>
                <DialogFooter>
                    <Button
                        onClick={handleSubmit}
                        disabled={isSubmitting || !feedback.trim() || cooldownRemaining > 0}
                        className="w-full"
                    >
                        {isSubmitting ? (
                            <>
                                <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Sending...
                            </>
                        ) : cooldownRemaining > 0 ? (
                            <>
                                <Clock className="mr-2 h-4 w-4" />
                                Wait {cooldownRemaining}s
                            </>
                        ) : (
                            <>
                                <Send className="mr-2 h-4 w-4" />
                                Send Feedback
                            </>
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
