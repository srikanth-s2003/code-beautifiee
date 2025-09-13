// src/formatters/css.ts
import * as prettier from 'prettier';

export async function formatCSS(code: string, options?: any): Promise<string> {
    try {
        return await prettier.format(code, {
            parser: 'css',
            tabWidth: options?.indentSize || 2,
            useTabs: options?.useTabs || false,
            printWidth: 100,
            singleQuote: false
        });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`CSS formatting failed: ${errorMessage}`);
    }
}

export async function formatSCSS(code: string, options?: any): Promise<string> {
    try {
        return await prettier.format(code, {
            parser: 'scss',
            tabWidth: options?.indentSize || 2,
            useTabs: options?.useTabs || false,
            printWidth: 100,
            singleQuote: false
        });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`SCSS formatting failed: ${errorMessage}`);
    }
}