PHONY:

install:#install dev dependencies
	npm ci
lint:
	npm run lint
lint-fix:
	npm run lint-fix