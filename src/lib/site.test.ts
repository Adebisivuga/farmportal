import { describe, expect, it } from 'vitest'

import { normalizeSiteUrl } from './site'

describe('normalizeSiteUrl', () => {
  it('strips a trailing newline pasted into an env var', () => {
    expect(normalizeSiteUrl('https://www.farefarms.com\n')).toBe('https://www.farefarms.com')
  })
  it('strips surrounding whitespace and trailing slashes', () => {
    expect(normalizeSiteUrl('  https://www.farefarms.com/ \r\n')).toBe('https://www.farefarms.com')
  })
  it('returns an empty string when unset', () => {
    expect(normalizeSiteUrl(undefined)).toBe('')
    expect(normalizeSiteUrl('')).toBe('')
  })
})
