# Intégrations

Ces fichiers permettent de lancer Blindage avec une simple phrase dans d'autres outils. Ils supposent que le kit est copié dans `.blindage/` à la racine de ton projet (voir le README principal).

| Outil | Fichier | Où le copier | Comment lancer |
|---|---|---|---|
| Cursor | `cursor/blindage.mdc` | `.cursor/rules/blindage.mdc` | « Blinde mon projet » dans le chat Agent |
| GitHub Copilot (VS Code) | `copilot/blindage.prompt.md` | `.github/prompts/blindage.prompt.md` | taper `/blindage` dans Copilot Chat (mode Agent) |
| Codex, Gemini CLI, Jules, Cursor… | `AGENTS.md` | ajouter le bloc au `AGENTS.md` de ton projet | « Blinde mon projet » |
| Claude Code | — | rien à copier : installe le plugin | `/blindage` |
