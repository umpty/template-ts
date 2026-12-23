.PHONY: check fmt lint test audit

check: lint test audit

fmt:
	npm run format

lint:
	npm run lint
	npm run typecheck

test:
	npm test

audit:
	npm audit
	npm audit signatures
