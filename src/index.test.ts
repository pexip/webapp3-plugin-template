import { beforeEach, describe, expect, it, vi } from 'vitest'
import { registerPlugin } from '@pexip/plugin-api'

const { showToast } = vi.hoisted(() => ({ showToast: vi.fn() }))

vi.mock('@pexip/plugin-api', () => ({
  registerPlugin: vi.fn().mockResolvedValue({ ui: { showToast } })
}))

describe('plugin', () => {
  beforeEach(async () => {
    vi.clearAllMocks()
    vi.resetModules()
    await import('./index')
  })

  it('registers the plugin', () => {
    expect(registerPlugin).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'plugin-template' })
    )
  })

  it('shows a welcome toast', () => {
    expect(showToast).toHaveBeenCalledWith({ message: 'Hello, world!' })
  })
})
