const vscode = require('vscode');

function activate(context) {

    const provider = vscode.languages.registerCompletionItemProvider('the', {

        provideCompletionItems(document, position) {

            const suggestions = [];

            // Keywords
            const keywords = [
                "if", "else", "try", "catch",
                "LoopTill", "LoopIn",
                "func", "function", "return",
                "next", "stop", "idle"
            ];

            keywords.forEach(keyword => {
                let item = new vscode.CompletionItem(keyword, vscode.CompletionItemKind.Keyword);
                suggestions.push(item);
            });

            // Functions
            const functions = ["give", "get", "throw", "raise"];

            functions.forEach(func => {
                let item = new vscode.CompletionItem(func, vscode.CompletionItemKind.Function);
                item.insertText = new vscode.SnippetString(`${func}($1)`);
                suggestions.push(item);
            });

            // Types
            const types = ["INT", "STR", "BOOL", "FLO", "CHAR", "BINT"];

            types.forEach(type => {
                let item = new vscode.CompletionItem(type, vscode.CompletionItemKind.TypeParameter);
                suggestions.push(item);
            });

            return suggestions;
        }
    });

    context.subscriptions.push(provider);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};