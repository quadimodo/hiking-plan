PYTHON ?= python3
VERSION := $(shell tr -d '[:space:]' < VERSION)

.PHONY: build check serve clean

build:
	$(PYTHON) src/build.py --version "$(VERSION)"

check:
	$(PYTHON) -m py_compile src/build.py src/check.py
	$(PYTHON) src/build.py --version "$(VERSION)"
	$(PYTHON) src/check.py dist/index.html --version "$(VERSION)"

serve: build
	@echo "Preview: http://localhost:8000/"
	$(PYTHON) -m http.server 8000 --directory dist

clean:
	rm -rf dist release _site
