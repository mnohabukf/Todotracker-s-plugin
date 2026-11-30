import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    let disposable = vscode.commands.registerCommand('todotracker.scanTasks', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('Откройте файл!');
            return;
        }

        const text = editor.document.getText();
        const lines = text.split('\n');
        let foundTasks: string[] = [];

        for (let i = 0; i < lines.length; i++) {
            let currentLine = lines[i];
            if (currentLine.includes('TODO') || currentLine.includes('FIXME')) {
                let lineNumber = i + 1;
                foundTasks.push('Строка ' + lineNumber + ': ' + currentLine.trim());
            }
        }

        if (foundTasks.length === 0) {
            vscode.window.showInformationMessage('Задач не найдено! Всё чисто.');
        } else {
            let resultText = foundTasks.join(' | ');
            vscode.window.showInformationMessage('Найдено: ' + resultText);
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}
