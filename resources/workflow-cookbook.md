# Workflow cookbook

These recipes are starting points. Every workflow needs data classification, validation, monitoring, and a named owner.

## 1. Research brief

**Input:** question and approved sources  
**Flow:** search → collect metadata → deduplicate → extract claims → verify citations → synthesize → human review  
**Output:** facts, disagreement, inference, unknowns, recommendation  
**Gate:** every factual statement opens to a supporting primary source

## 2. Meeting follow-up

**Input:** consented transcript plus agenda  
**Flow:** redact unnecessary details → extract decisions/actions → compare against agenda → participant review → sync approved actions  
**Output:** decisions, owner, deadline, open question  
**Gate:** a person confirms ownership before tasks are assigned

## 3. Support draft

**Input:** ticket and approved knowledge base  
**Flow:** classify → retrieve authorized article → draft with citations → check account facts deterministically → agent review → send  
**Output:** helpful reply and internal classification  
**Gate:** refund, legal, safety, access, and low-confidence cases escalate

## 4. Content repurposing

**Input:** creator-owned long-form source  
**Flow:** extract claims → choose audience/channel → create variants → verify against source → brand/accessibility review → schedule  
**Output:** post, short script, newsletter summary, titles  
**Gate:** no invented quotes/numbers; public claims sourced

## 5. Bug triage

**Input:** issue, logs, reproduction, repository context  
**Flow:** remove secrets → reproduce → classify severity → form hypotheses → identify owner/component → propose next check  
**Output:** structured triage report  
**Gate:** AI cannot close incidents or change production without approval

## 6. Document intake

**Input:** approved PDFs/forms  
**Flow:** malware/type/size check → OCR/extract → schema mapping → field validation → confidence routing → reviewer correction → save  
**Output:** validated record plus source coordinates  
**Gate:** low confidence and high-impact fields require human verification

## 7. Personal knowledge base

**Input:** notes and saved pages you are allowed to store  
**Flow:** normalize metadata → split/index → retrieve → answer from excerpts → show sources → capture correction  
**Output:** answer with source note links  
**Gate:** no answer when evidence is absent; never invent a note

## 8. Model router

**Input:** task plus risk label  
**Flow:** exact rules first → small model → validation → escalate difficult case → human escalation for consequence  
**Output:** completed task with route metadata  
**Gate:** sensitive tasks use only approved routes; budgets are hard limits

## Reusable workflow record

```yaml
name: 
owner: 
purpose: 
trigger: 
input_classification: public|internal|confidential|restricted
steps: []
validation: []
approval_gate: 
outputs: []
failure_behavior: 
retry_policy: 
idempotency_key: 
prompt_version: 
model_policy: 
cost_limit: 
logs_and_retention: 
kill_switch: 
last_reviewed: 
```
