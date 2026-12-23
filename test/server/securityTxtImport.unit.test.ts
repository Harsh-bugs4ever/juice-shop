/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

void describe('express-security.txt import', () => {
  void it('should not carry a suppressive comment for express-security.txt', () => {
    const lines = fs.readFileSync(path.resolve(__dirname, '../../server.ts'), 'utf8').split(/\r?\n/)
    const importIndex = lines.findIndex((line) => line.includes("import securityTxt from 'express-security.txt'"))
    assert.notEqual(importIndex, -1)
    assert.equal(lines[importIndex - 1], '// @ts-expect-error due to non-existing type definitions for express-security.txt')
  })
})
