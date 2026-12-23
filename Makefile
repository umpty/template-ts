.PHONY: check setup fmt lint test audit lock

check: lint test audit

setup:
	npm ci

fmt:
	npm run format

lint:
	npm run lint
	npm run typecheck
	npm run build

test:
	npm test

audit:
	npm audit
	npm audit signatures

lock:
	npm install --package-lock-only
	npm ci
