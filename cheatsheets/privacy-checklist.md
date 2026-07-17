# AI privacy checklist

## Before sharing data

- [ ] Is AI necessary for this task?
- [ ] Do I have permission to process this data?
- [ ] Can I remove fields, names, or details without hurting the outcome?
- [ ] Is this tool/plan approved for the data class?
- [ ] Did I check current retention, training, sharing, and deletion settings?
- [ ] Are outputs/projects private by default?
- [ ] Did I remove credentials, tokens, private keys, and session data?

## Before connecting tools

- [ ] each integration has the minimum read/write scope
- [ ] production and development credentials are separate
- [ ] untrusted content cannot reveal secrets or authorize actions
- [ ] external messages/posts/changes require preview and approval
- [ ] tokens expire/rotate and can be revoked
- [ ] logs redact sensitive values

## Before launch

- [ ] privacy notice matches actual behavior
- [ ] retention and deletion are implemented
- [ ] user access/export/correction path exists
- [ ] incident owner and kill switch exist
- [ ] backups are encrypted and follow retention policy
- [ ] vendors/subprocessors and data locations are understood

When stakes are legal, medical, financial, employment, education, minors, biometrics, or regulated data, use qualified privacy/security/legal guidance.
