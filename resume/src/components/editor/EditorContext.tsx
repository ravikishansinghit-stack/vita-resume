import React, { createContext, useContext, useState, useCallback } from 'react';

interface EditorContextType {
    activeElement: HTMLElement | null;
    setActiveElement: (element: HTMLElement | null) => void;
    executeCommand: (command: string, value?: string) => void;
}

export const EditorContext = createContext<EditorContextType | undefined>(undefined);

export const useEditor = () => {
    const context = useContext(EditorContext);
    if (!context) {
        throw new Error('useEditor must be used within an EditorProvider');
    }
    return context;
};

export const EditorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [activeElement, setActiveElement] = useState<HTMLElement | null>(null);

    const executeCommand = useCallback((command: string, value?: string) => {
        if (!activeElement) return;

        // Restore selection if possible (simplified)
        activeElement.focus();

        document.execCommand(command, false, value);

        // Trigger input event to save changes
        const event = new Event('input', { bubbles: true });
        activeElement.dispatchEvent(event);
    }, [activeElement]);

    return (
        <EditorContext.Provider value={{ activeElement, setActiveElement, executeCommand }}>
            {children}
        </EditorContext.Provider>
    );
};
