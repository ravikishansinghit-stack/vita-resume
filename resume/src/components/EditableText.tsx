import React, { useContext, useEffect, useRef, useState } from 'react';
import { EditorContext } from './editor/EditorContext';
import { cn } from '@/lib/utils';

interface EditableTextProps {
  value: string;
  onSave: (newValue: string) => void;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
  isEditing?: boolean;
}

const EditableText = ({
  value,
  onSave,
  multiline = false,
  className = "",
  placeholder = "Click to edit",
  isEditing = false
}: EditableTextProps) => {
  const editorContext = useContext(EditorContext);
  const { setActiveElement } = editorContext || {};
  const elementRef = useRef<HTMLElement>(null);

  // Update content when value changes externally
  useEffect(() => {
    if (elementRef.current && elementRef.current.innerHTML !== value) {
      // Only update if not focused to avoid cursor jumps, 
      // or if focused but value is significantly different (e.g. undo/redo)
      if (document.activeElement !== elementRef.current) {
        elementRef.current.innerHTML = value || '';
      }
    }
  }, [value]);

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    const newValue = e.currentTarget.innerHTML;
    if (newValue !== value) {
      onSave(newValue);
    }
    // Do not clear activeElement here, so we can apply formatting from toolbar
    // even if focus is lost temporarily.
  };

  const handleFocus = (e: React.FocusEvent<HTMLElement>) => {
    if (setActiveElement) setActiveElement(e.currentTarget);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      e.currentTarget.blur();
    }
  };

  const Tag = multiline ? 'div' : 'span';

  return (
    <Tag
      ref={elementRef as any}
      contentEditable={isEditing}
      suppressContentEditableWarning
      dangerouslySetInnerHTML={{ __html: value || '' }}
      onBlur={handleBlur}
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
      className={cn(
        "outline-none min-w-[10px] empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 empty:before:italic",
        isEditing && "hover:bg-blue-50/50 focus:bg-blue-50/50 transition-colors rounded px-1 -mx-1 border border-transparent focus:border-blue-200",
        className
      )}
      data-placeholder={placeholder}
      style={{
        display: multiline ? 'block' : 'inline-block',
        whiteSpace: multiline ? 'pre-wrap' : 'normal'
      }}
    />
  );
};

export default EditableText;
