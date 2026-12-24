COVERAGE ?= 90
SHELL := bash
recorded = jq --argjson recorded "$$(cat .github/licenses.json 2> /dev/null || echo '{}')" -f .github/recorded.jq
shipped = directory=$$(mktemp -d) && trap 'rm -rf "$$directory"' EXIT && mkdir "$$directory/template-ts" && cp package.json package-lock.json .npmrc "$$directory/template-ts" && (cd "$$directory/template-ts" && npm pkg delete devDependencies && npm install --package-lock-only --ignore-scripts --no-audit --no-fund > /dev/null && npm sbom --package-lock-only --sbom-format cyclonedx)

.PHONY: check setup fmt lint test audit lock build sbom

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
	! npm publish --dry-run --access public 2>&1 | grep -A 9 'errors corrected'

test:
	node --test --experimental-test-coverage --test-coverage-include-all --test-coverage-include="src/**" --test-coverage-lines=$(COVERAGE) --test-coverage-branches=$(COVERAGE) --test-coverage-functions=$(COVERAGE) "test/**/*.test.ts"

audit:
	npm audit
	npm audit signatures
	set -o pipefail; $(shipped) | $(recorded) | jq -f .github/licenses.jq

lock:
	npm install --package-lock-only
	npm ci

build:
	rm -rf dist
	npx --no -- tsc -p tsconfig.build.json

sbom:
	mkdir -p dist-package
	$(shipped) > dist-package/template-ts.cdx.json

-include project.mk
