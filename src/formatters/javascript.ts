// src/formatters/javascript.ts
import * as prettier from 'prettier';

export async function formatJavaScript(code: string, options?: any): Promise<string> {
    try {
        return await prettier.format(code, {
            parser: 'babel',
            semi: true,
            singleQuote: true,
            tabWidth: options?.indentSize || 2,
            useTabs: options?.useTabs || false,
            printWidth: 100,
            trailingComma: 'es5',
            bracketSpacing: true,
            arrowParens: 'always'
        });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`JavaScript formatting failed: ${errorMessage}`);
    }
}

export async function formatTypeScript(code: string, options?: any): Promise<string> {
    try {
        return await prettier.format(code, {
            parser: 'typescript',
            semi: true,
            singleQuote: true,
            tabWidth: options?.indentSize || 2,
            useTabs: options?.useTabs || false,
            printWidth: 100,
            trailingComma: 'es5',
            bracketSpacing: true,
            arrowParens: 'always'
        });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(`TypeScript formatting failed: ${errorMessage}`);
    }
}