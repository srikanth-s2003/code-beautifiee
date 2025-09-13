// src/extension.ts
import * as vscode from 'vscode';
import { formatJavaScript, formatTypeScript } from './formatters/javascript';
import { formatHTML } from './formatters/html';
import { formatCSS, formatSCSS } from './formatters/css';
import { formatJSON } from './formatters/json';
import { formatPython } from './formatters/python';

export function activate(context: vscode.ExtensionContext) {
    console.log('Code Beautifier extension is now active!');

    // Register the main format command
    const formatCodeCommand = vscode.commands.registerCommand('code-beautifier.formatCode', async () => {
        await formatActiveDocument();
    });

    // Register the format active file command
    const formatActiveFileCommand = vscode.commands.registerCommand('code-beautifier.formatActiveFile', async () => {
        await formatActiveDocument();
    });

    // Add commands to subscriptions
    context.subscriptions.push(formatCodeCommand, formatActiveFileCommand);

    // Optional: Register format on save if enabled in settings
    const onSaveFormatter = vscode.workspace.onDidSaveTextDocument(async (document) => {
        const config = vscode.workspace.getConfiguration('codeBeautifier');
        const enableAutoFormat = config.get<boolean>('enableAutoFormat', false);
        
        if (enableAutoFormat && isSupportedLanguage(document.languageId)) {
            await formatDocument(document);
        }
    });

    context.subscriptions.push(onSaveFormatter);
}

async function formatActiveDocument(): Promise<void> {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
        vscode.window.showErrorMessage('No active editor found. Please open a file to format.');
        return;
    }

    const document = editor.document;
    await formatDocument(document, editor);
}

async function formatDocument(document: vscode.TextDocument, editor?: vscode.TextEditor): Promise<void> {
    const languageId = document.languageId;
    
    if (!isSupportedLanguage(languageId)) {
        vscode.window.showWarningMessage(`Formatting not supported for ${languageId}. Supported languages: JavaScript, TypeScript, HTML, CSS, SCSS, JSON, Python`);
        return;
    }

    const text = document.getText();
    if (!text.trim()) {
        vscode.window.showInformationMessage('Document is empty, nothing to format.');
        return;
    }

    try {
        // Show progress indicator
        await vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: "Formatting code...",
            cancellable: false
        }, async (progress) => {
            progress.report({ increment: 0, message: `Formatting ${languageId} code...` });
            
            const formattedText = await getFormattedText(text, languageId);
            
            progress.report({ increment: 50, message: "Applying formatting..." });
            
            // Apply formatting to the document
            if (editor) {
                await applyFormatting(editor, text, formattedText);
            } else {
                // If no editor provided, try to find it
                const activeEditor = vscode.window.activeTextEditor;
                if (activeEditor && activeEditor.document === document) {
                    await applyFormatting(activeEditor, text, formattedText);
                }
            }
            
            progress.report({ increment: 100, message: "Formatting complete!" });
        });

        vscode.window.showInformationMessage('Code formatted successfully!');
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        vscode.window.showErrorMessage(`Formatting failed: ${errorMessage}`);
        console.error('Formatting error:', error);
    }
}

async function getFormattedText(text: string, languageId: string): Promise<string> {
    const config = vscode.workspace.getConfiguration('codeBeautifier');
    const options = {
        indentSize: config.get<number>('indentSize', 2),
        useTabs: config.get<boolean>('useTabs', false)
    };

    switch (languageId) {
        case 'javascript':
            return await formatJavaScript(text, options);
        
        case 'typescript':
            return await formatTypeScript(text, options);
        
        case 'html':
            return await formatHTML(text, options);
        
        case 'css':
            return await formatCSS(text, options);
        
        case 'scss':
            return await formatSCSS(text, options);
        
        case 'json':
            return await formatJSON(text, options);
        
        case 'python':
            return await formatPython(text, options);
        
        default:
            throw new Error(`Unsupported language: ${languageId}`);
    }
}

async function applyFormatting(editor: vscode.TextEditor, originalText: string, formattedText: string): Promise<void> {
    if (originalText === formattedText) {
        vscode.window.showInformationMessage('Code is already formatted correctly.');
        return;
    }

    const document = editor.document;
    const fullRange = new vscode.Range(
        document.positionAt(0),
        document.positionAt(originalText.length)
    );

    // Create and apply the edit
    const edit = new vscode.WorkspaceEdit();
    edit.replace(document.uri, fullRange, formattedText);
    
    const success = await vscode.workspace.applyEdit(edit);
    
    if (!success) {
        throw new Error('Failed to apply formatting changes');
    }
}

function isSupportedLanguage(languageId: string): boolean {
    const config = vscode.workspace.getConfiguration('codeBeautifier');
    const supportedLanguages = config.get<string[]>('supportedLanguages', [
        'javascript',
        'typescript',
        'html',
        'css',
        'scss',
        'json',
        'python'
    ]);
    
    return supportedLanguages.includes(languageId);
}

// This method is called when your extension is deactivated
export function deactivate() {
    console.log('Code Beautifier extension is now deactivated.');
}