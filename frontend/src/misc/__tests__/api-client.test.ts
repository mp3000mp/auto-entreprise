import { afterEach, describe, expect, test, vi } from 'vitest'
import ApiClient, { HttpMethodEnum } from '@/misc/api-client'

function mockFetch(status: number, body: string, statusText = '') {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body, { status, statusText })))
}

describe('ApiClient.query', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    ApiClient.setOnUnauthorizedCallback(() => {})
  })

  test('returns parsed JSON on success', async () => {
    mockFetch(200, '{"id":1}')
    await expect(ApiClient.query(HttpMethodEnum.GET, '/x')).resolves.toEqual({ id: 1 })
  })

  test('throws JSON body on error response', async () => {
    mockFetch(400, '{"detail":"bad"}')
    await expect(ApiClient.query(HttpMethodEnum.GET, '/x')).rejects.toEqual({ detail: 'bad' })
  })

  test('throws readable message on non-JSON error response', async () => {
    mockFetch(502, '<html>Bad Gateway</html>', 'Bad Gateway')
    await expect(ApiClient.query(HttpMethodEnum.GET, '/x')).rejects.toEqual({
      message: 'HTTP 502 Bad Gateway'
    })
  })

  test('calls unauthorized callback on non-JSON 401', async () => {
    const callback = vi.fn()
    ApiClient.setOnUnauthorizedCallback(callback)
    mockFetch(401, '')
    await expect(ApiClient.query(HttpMethodEnum.GET, '/x')).rejects.toEqual({ message: 'HTTP 401' })
    expect(callback).toHaveBeenCalled()
  })
})
