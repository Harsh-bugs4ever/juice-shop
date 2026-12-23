/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import path from 'path'
import fs from 'fs'

const script = fs.readFileSync(path.resolve(__dirname, '../../scripts/package.mjs'), 'utf8')

void describe('package script', () => {
  void it('should resolve the global npm root without relying on PATH', () => {
    assert.doesNotMatch(script, /execSync\(\s*['"`]npm\b/)
    assert.match(script, /execFileSync\(process\.execPath, \[npmCli, 'root', '-g'\]/)
    assert.match(script, /node_modules\/npm\/bin\/npm-cli\.js/)
  })
})
