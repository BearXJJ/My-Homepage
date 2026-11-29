import { nextTick, onBeforeUnmount, onMounted } from 'vue'
import ScrollReveal from 'scrollreveal'

const scrollReveal = ScrollReveal()
const revealConfig = {
  duration: 500,
  delay: 200,
  easing: 'ease-out',
  distance: '50px',
  reset: true,
}

export function useScrollReveal(rootRef, initialAnimations = []) {
  const revealedElements = new Set()

  // 在当前组件根节点内注册动画，避免选择器影响其他组件。
  const reveal = (animations = initialAnimations) => {
    const root = rootRef.value
    if (!root) return

    animations.forEach(({ selector, options = {} }) => {
      const elements = root.querySelectorAll(selector)
      if (!elements.length) return

      elements.forEach((element) => revealedElements.add(element))
      scrollReveal.reveal(elements, {
        ...revealConfig,
        ...options,
      })
    })
  }

  onMounted(async () => {
    await nextTick()
    reveal()
  })

  onBeforeUnmount(() => {
    if (!revealedElements.size) return

    scrollReveal.clean([...revealedElements])
    revealedElements.clear()
  })

  return { reveal }
}

export function useRevealLayoutRefresh(rootRef) {
  let resizeObserver
  let layoutRefreshFrame
  let previousHeight = 0

  // 页面高度变化后，通知 ScrollReveal 重新计算元素位置。
  const scheduleRefresh = (height) => {
    if (previousHeight === 0) {
      previousHeight = height
      return
    }

    if (height === previousHeight) return

    previousHeight = height
    cancelAnimationFrame(layoutRefreshFrame)
    layoutRefreshFrame = requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'))
    })
  }

  onMounted(() => {
    if (!rootRef.value || typeof ResizeObserver === 'undefined') return

    resizeObserver = new ResizeObserver(([entry]) => {
      scheduleRefresh(entry.contentRect.height)
    })
    resizeObserver.observe(rootRef.value)
  })

  onBeforeUnmount(() => {
    resizeObserver?.disconnect()
    cancelAnimationFrame(layoutRefreshFrame)
  })
}
