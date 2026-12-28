"""Fail closed when active build/test pins regress behind the security floor."""
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[2]
FILES = ['go.mod', 'Dockerfile.backend', 'deploy/rorschach/compose.yml',
         'tests/auth/acceptance.py', 'tests/quality/verify_lint_gate.py',
         'tests/storage/iam/go.mod', '.github/workflows/canonical-reconciliation.yml']
FLOOR = (1, 26, 12)


def version(text):
    return tuple(map(int, text.removeprefix('go').removeprefix('v').split('.')))


def check(files, compiler):
    declared = re.search(r'^go ([0-9.]+)$', files['go.mod'], re.M).group(1)
    assert version(declared) >= FLOOR, 'module permits an affected compiler'
    assert compiler == 'go' + declared, 'actual compiler differs from selected floor'
    selected = 'go' + declared
    for name in ['tests/auth/acceptance.py', 'tests/quality/verify_lint_gate.py']:
        pins = re.findall(r'GOTOOLCHAIN=[\'"]([^\'"]+)', files[name])
        assert pins and all(pin == selected for pin in pins), 'fixture compiler drift: ' + name
    assert 'go-version-file: go.mod' in files['.github/workflows/canonical-reconciliation.yml'], 'canonical compiler drift'
    assert 'ARG SFD_BUILD_BASE=golang:' + declared + '-alpine3.24' in files['Dockerfile.backend'], 'default build compiler drift'
    assert re.search(r'SFD_BUILD_BASE: golang:' + re.escape(declared) + r'-alpine3\.24@sha256:[a-f0-9]{64}(?:\s|$)', files['deploy/rorschach/compose.yml']), 'pinned runtime builder drift'
    for name in ['go.mod', 'tests/storage/iam/go.mod']:
        minimum = re.search(r'^go ([0-9.]+)$', files[name], re.M).group(1)
        network = re.search(r'golang.org/x/net v([0-9.]+)', files[name]).group(1)
        assert version(minimum) >= FLOOR, 'helper permits an affected compiler'
        assert version(network) >= (0, 64, 0), 'affected x/net graph: ' + name


def regressions(files, compiler):
    cases = [
        ('go.mod', 'go 1.26.12', 'go 1.26.0'),
        ('tests/auth/acceptance.py', "GOTOOLCHAIN='go1.26.12'", "GOTOOLCHAIN='go1.26.11'"),
        ('tests/quality/verify_lint_gate.py', "GOTOOLCHAIN='go1.26.12'", "GOTOOLCHAIN='go1.26.11'"),
        ('.github/workflows/canonical-reconciliation.yml', 'go-version-file: go.mod', "go-version: '1.26.11'"),
        ('Dockerfile.backend', 'golang:1.26.12', 'golang:1.26.11'),
        ('deploy/rorschach/compose.yml', '@sha256:', '@unpinned:'),
        ('go.mod', 'golang.org/x/net v0.64.0', 'golang.org/x/net v0.60.0'),
        ('tests/storage/iam/go.mod', 'golang.org/x/net v0.64.0', 'golang.org/x/net v0.61.0'),
    ]
    for name, before, after in cases:
        assert before in files[name], 'regression fixture no longer selects current contract'
        altered = dict(files)
        altered[name] = files[name].replace(before, after)
        try:
            check(altered, compiler)
        except AssertionError:
            continue
        raise AssertionError('unsafe pin accepted: ' + name)
    try:
        check(files, 'go1.26.11')
    except AssertionError:
        pass
    else:
        raise AssertionError('old actual compiler accepted')


if __name__ == '__main__':
    files = {name: (ROOT / name).read_text(encoding='utf-8') for name in FILES}
    compiler = subprocess.check_output(['go', 'env', 'GOVERSION'], text=True).strip()
    check(files, compiler)
    regressions(files, compiler)
    print('PASS: actual compiler, module security floors, container digest and fixture pins; nine drift regressions rejected')
