# Dio Brain — AI Architecture for Medi Connect

## Primary choice: Claude (Anthropic)
- Strongest medical-style reasoning and safety-aware completion behaviour.
- Best at expressing uncertainty and escalating rather than guessing.
- Good multi-language behaviour for English, French, Spanish, Arabic.
- Best for structured JSON triage output in `/api/dio/chat`.

## Fallback: OpenAI GPT-4o
- Fast, good at tool use, strong at conversational flows.
- Use when Claude is unavailable or for cost-sensitive high-volume sessions.

## Local/offline demo fallback
- Keep the current demo engine as a third fallback so Dio never breaks in demo or offline settings.

## Production rules
- All clinical outputs must be prefixed with a safety disclaimer.
- Red flags must trigger immediate emergency routing.
- No diagnostic claims; only triage, guidance, and escalation.
- Every session must be logged with case ID, timestamp, and triage level for audit.
- Future: provider-agnostic router behind an interface so the brain can be swapped without touching the UI.

## Route config
```bash
DIO_PRIMARY_PROVIDER=claude
ANTHROPIC_API_KEY=...
OPENAI_API_KEY=...
```

## Recommendation for Hub71 reviewers
Dio is designed as an auditable, safety-first AI layer, not a chatbot. The system prompt enforces medical disclaimers, red-flag escalation, and structured triage output.
