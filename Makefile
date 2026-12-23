.PHONY: check setup fmt lint test audit lock build

check: lint test audit

setup:
	npm ci

fmt:
	npx --no -- biome check --write

lint:
	npx --no -- biome check --error-on-warnings
	npx --no -- tsc
	npx --no -- knip
	$(MAKE) build

test:
	node --test --experimental-test-coverage --test-coverage-include-all --test-coverage-include="src/**" --test-coverage-lines=90 --test-coverage-branches=90 --test-coverage-functions=90 "test/**/*.test.ts"

audit:
	npm audit
	npm audit signatures

lock:
	npm install --package-lock-only
	npm ci

build:
	rm -rf dist
	npx --no -- tsc -p tsconfig.build.json
