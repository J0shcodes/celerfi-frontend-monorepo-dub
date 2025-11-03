import "@testing-library/jest-dom"
import * as React from "react"
import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"

// Cleanup after each test
afterEach(() => {
  cleanup()
})

global.React = React

class ResizeObserver {
  callback: ResizeObserverCallback
  constructor(callback: ResizeObserverCallback) {
    this.callback = callback
  }
  observe() {
    // no-op
  }
  unobserve() {
    // no-op
  }
  disconnect() {
    // no-op
  }
}

;(global as any).ResizeObserver = ResizeObserver
