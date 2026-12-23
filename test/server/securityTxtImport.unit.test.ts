/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

void describe('securityTxt import in server.ts', () => {
  void it('should not carry a TODO/FIXME suppression comment for express-security.txt', () => {
    const serverSource = fs.readFileSync(path.resolve('server.ts'), 'utf8')
    const lines = serverSource.split(/\r?\n/)
    const importIndex = lines.findIndex((line) => line.trim() === "import securityTxt from 'express-security.txt'")

    assert.ok(importIndex > 0)
    const suppression = lines[importIndex - 1]
    assert.match(suppression, /^\s*\/\/ @ts-expect-error/)
    assert.doesNotMatch(suppression, /\b(TODO|FIXME|XXX)\b/)
  })
})
