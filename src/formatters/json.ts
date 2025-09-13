// src/formatters/json.ts
import * as prettier from 'prettier';

export async function formatJSON(code: string, options?: any): Promise<string> {
    try {
        return await prettier.format(code, {
            parser: 'json',
            tabWidth: options?.indentSize || 2,
            useTabs: options?.useTabs || false,
            printWidth: 100
        });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`JSON formatting failed: ${errorMessage}`);
    }
}