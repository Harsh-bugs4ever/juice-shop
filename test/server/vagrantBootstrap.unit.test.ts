/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

void describe('vagrant bootstrap script', () => {
  void it('should enforce HTTPS when downloading the Docker GPG key', () => {
    const script = fs.readFileSync(path.resolve('vagrant/bootstrap.sh'), 'utf8')
    const curlLine = script.split('\n').find(line => line.includes('download.docker.com'))

    assert.ok(curlLine, 'Expected a curl command downloading the Docker GPG key')
    assert.match(curlLine, /--proto\s+'?=https'?/)
    assert.match(curlLine, /--tlsv1\.2/)
    assert.match(curlLine, /https:\/\/download\.docker\.com\//)
  })
})
