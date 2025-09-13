// src/formatters/html.ts
import * as prettier from 'prettier';

export async function formatHTML(code: string, options?: any): Promise<string> {
    try {
        return await prettier.format(code, {
            parser: 'html',
            tabWidth: options?.indentSize || 2,
            useTabs: options?.useTabs || false,
            printWidth: 100,
            htmlWhitespaceSensitivity: 'css',
            bracketSameLine: false,
            singleAttributePerLine: false
        });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`HTML formatting failed: ${errorMessage}`);
    }
}