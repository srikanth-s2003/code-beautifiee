// src/formatters/python.ts
import { html_beautify } from 'js-beautify';

export async function formatPython(code: string, options?: any): Promise<string> {
    try {
        // Basic Python formatting using simple rules
        // For production, you might want to use a Python formatter via child_process
        const lines = code.split('\n');
        let indentLevel = 0;
        const indentSize = options?.indentSize || 4;
        const indentChar = options?.useTabs ? '\t' : ' '.repeat(indentSize);
        
        const formattedLines = lines.map((line, index) => {
            const trimmedLine = line.trim();
            
            if (!trimmedLine) {
                return '';
            }
            
            // Decrease indent for certain keywords
            if (trimmedLine.startsWith('except') || 
                trimmedLine.startsWith('elif') || 
                trimmedLine.startsWith('else:') ||
                trimmedLine.startsWith('finally:')) {
                indentLevel = Math.max(0, indentLevel - 1);
            }
            
            const currentIndent = indentChar.repeat(indentLevel);
            const formattedLine = currentIndent + trimmedLine;
            
            // Increase indent after certain keywords
            if (trimmedLine.endsWith(':') && 
                (trimmedLine.startsWith('def ') ||
                 trimmedLine.startsWith('class ') ||
                 trimmedLine.startsWith('if ') ||
                 trimmedLine.startsWith('elif ') ||
                 trimmedLine.startsWith('else:') ||
                 trimmedLine.startsWith('for ') ||
                 trimmedLine.startsWith('while ') ||
                 trimmedLine.startsWith('try:') ||
                 trimmedLine.startsWith('except') ||
                 trimmedLine.startsWith('finally:') ||
                 trimmedLine.startsWith('with '))) {
                indentLevel++;
            }
            
            return formattedLine;
        });
        
        return formattedLines.join('\n');
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`Python formatting failed: ${errorMessage}`);
    }
}