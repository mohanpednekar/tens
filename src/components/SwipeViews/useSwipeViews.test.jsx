import { act, cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { adjacentSwipeView, useSwipeViews } from 'components/SwipeViews/useSwipeViews'

const VIEWS = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
// Comfortably above/below the hook's thresholds, so retuning them slightly keeps these valid.
const FAR = 140
const SHORT = 30
const START_X = 500
const START_Y = 300

const Harness = ({ views = VIEWS, active = 'b', onChange, blocked, onHook }) => {
  const swipe = useSwipeViews(views, active, onChange, { blocked })
  onHook?.(swipe)
  return (
    <div ref={swipe.ref} data-swipe-views data-testid="surface">
      <span data-testid="plain">plain</span>
      <button data-testid="button">button</button>
      <div data-no-view-swipe><span data-testid="optout">opt out</span></div>
    </div>
  )
}

const touch = (x, y) => ({ clientX: x, clientY: y, identifier: 0 })
const fire = (target, type, points, timeStamp) => {
  const event = new Event(type, { bubbles: true, cancelable: true })
  Object.defineProperty(event, 'touches', { value: type === 'touchend' ? [] : points })
  Object.defineProperty(event, 'changedTouches', { value: points })
  Object.defineProperty(event, 'timeStamp', { value: timeStamp })
  act(() => { target.dispatchEvent(event) })
}

const swipe = (target, { dx, dy = 0, x = START_X, duration = 100 }) => {
  fire(target, 'touchstart', [touch(x, START_Y)], 0)
  fire(target, 'touchmove', [touch(x + dx, START_Y + dy)], duration)
  fire(target, 'touchend', [touch(x + dx, START_Y + dy)], duration)
}

const setup = (props = {}, targetId = 'plain') => {
  const onChange = vi.fn()
  const view = render(<Harness onChange={onChange} {...props} />)
  return { onChange, target: view.getByTestId(targetId), view }
}

afterEach(() => {
  cleanup()
  document.body.innerHTML = ''
})

describe('adjacentSwipeView', () => {
  test.each([
    ['b', 1, 'c'], ['b', -1, 'a'], ['a', -1, undefined], ['c', 1, undefined], ['zzz', 1, undefined],
  ])('from %s direction %i gives %s', (id, direction, expected) => {
    expect(adjacentSwipeView(VIEWS, id, direction)?.id).toBe(expected)
  })
  test('tolerates a missing view list', () => {
    expect(adjacentSwipeView(undefined, 'a', 1)).toBeUndefined()
  })
})

describe('useSwipeViews eligibility', () => {
  test.each([
    ['a single view', { views: [{ id: 'b' }] }, false],
    ['an unknown active view', { active: 'zzz' }, false],
    ['blocked', { blocked: true }, false],
    ['several views with a known active view', {}, true],
  ])('enabled for %s is %s', (_name, props, expected) => {
    let hook
    render(<Harness onChange={vi.fn()} onHook={value => { hook = value }} {...props} />)
    expect(hook.enabled).toBe(expected)
  })
  test('disabled without an onChange handler', () => {
    let hook
    render(<Harness onHook={value => { hook = value }} />)
    expect(hook.enabled).toBe(false)
  })
})

describe('useSwipeViews touch gestures', () => {
  test.each([
    ['left swipe goes to the next view', { active: 'b' }, { dx: -FAR }, 'c'],
    ['right swipe goes to the previous view', { active: 'b' }, { dx: FAR }, 'a'],
    ['right swipe on the first view has no neighbour', { active: 'a' }, { dx: FAR }, null],
    ['left swipe on the last view has no neighbour', { active: 'c' }, { dx: -FAR }, null],
    ['vertical-dominant move is ignored', {}, { dx: -FAR, dy: FAR * 2 }, null],
    ['short move is ignored', {}, { dx: -SHORT }, null],
    ['slow move is ignored', {}, { dx: -FAR, duration: 5000 }, null],
    ['gesture starting at the left screen edge is ignored', {}, { dx: -FAR, x: 4 }, null],
    ['gesture starting at the right screen edge is ignored', {}, { dx: -FAR, x: window.innerWidth - 4 }, null],
    ['blocked is ignored', { blocked: true }, { dx: -FAR }, null],
    ['a single view is ignored', { views: [{ id: 'b' }] }, { dx: -FAR }, null],
    ['an unknown active view is ignored', { active: 'zzz' }, { dx: -FAR }, null],
  ])('%s', (_name, props, gesture, expected) => {
    const { onChange, target } = setup(props)
    swipe(target, gesture)
    if (expected) expect(onChange).toHaveBeenCalledExactlyOnceWith(expected)
    else expect(onChange).not.toHaveBeenCalled()
  })

  test.each([['button'], ['optout']])('ignores a swipe that starts on an interactive target (%s)', id => {
    const { onChange, target } = setup({}, id)
    swipe(target, { dx: -FAR })
    expect(onChange).not.toHaveBeenCalled()
  })

  test('ignores a swipe while a modal is open', () => {
    const { onChange, target } = setup()
    const modal = document.createElement('div')
    modal.setAttribute('aria-modal', 'true')
    document.body.appendChild(modal)
    swipe(target, { dx: -FAR })
    expect(onChange).not.toHaveBeenCalled()
  })

  test('a multi-touch start never begins a gesture', () => {
    const { onChange, target } = setup()
    fire(target, 'touchstart', [touch(START_X, START_Y), touch(START_X + 50, START_Y)], 0)
    fire(target, 'touchmove', [touch(START_X - FAR, START_Y)], 100)
    fire(target, 'touchend', [touch(START_X - FAR, START_Y)], 100)
    expect(onChange).not.toHaveBeenCalled()
  })

  test('touchcancel abandons the gesture', () => {
    const { onChange, target } = setup()
    fire(target, 'touchstart', [touch(START_X, START_Y)], 0)
    fire(target, 'touchmove', [touch(START_X - FAR, START_Y)], 100)
    fire(target, 'touchcancel', [touch(START_X - FAR, START_Y)], 100)
    fire(target, 'touchend', [touch(START_X - FAR, START_Y)], 100)
    expect(onChange).not.toHaveBeenCalled()
  })

  test('mouse drags never switch views', () => {
    const { onChange, target } = setup()
    for (const type of ['mousedown', 'mousemove', 'mouseup', 'pointerdown', 'pointermove', 'pointerup']) {
      act(() => { target.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX: START_X - FAR, clientY: START_Y })) })
    }
    expect(onChange).not.toHaveBeenCalled()
  })

  test('the innermost surface owns the gesture', () => {
    const outer = vi.fn()
    const inner = vi.fn()
    const Nested = () => {
      const o = useSwipeViews(VIEWS, 'b', outer)
      const i = useSwipeViews(VIEWS, 'b', inner, { inner: true })
      return (
        <div ref={o.ref} data-swipe-views>
          <div ref={i.ref} data-swipe-views><span data-testid="deep">deep</span></div>
        </div>
      )
    }
    const view = render(<Nested />)
    swipe(view.getByTestId('deep'), { dx: -FAR })
    expect(inner).toHaveBeenCalledExactlyOnceWith('c')
    expect(outer).not.toHaveBeenCalled()
  })
})
