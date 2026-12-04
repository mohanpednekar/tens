import '@testing-library/jest-dom/vitest'

// Night owl (a secret achievement) reads the local hour: pin it to noon so no test earns it by the clock.
// A test that needs the night window overrides this spy.
beforeEach(() => { vi.spyOn(Date.prototype, 'getHours').mockReturnValue(12) })
afterEach(() => { vi.restoreAllMocks() })
