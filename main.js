// TODO video
// TODO slider

highlightSteps()
toggleAccordion()
openStrategyModal()
closeStrategyModal()

function highlightSteps() {
  const stepsContainer = document.querySelector('.strategy-steps')
  const steps = document.querySelectorAll('.strategy-steps__item')

  if (!stepsContainer || !steps.length) return

  function updateProgressOnScroll() {
    let activeIndex = -1
    const viewportHeight = window.innerHeight / 2
    const scrollY = window.scrollY
    
    steps.forEach((step, index) => {
      const rect = step.getBoundingClientRect()
      const stepTop = rect.top + scrollY
      const stepBottom = rect.bottom + scrollY
      const scrollBottom = scrollY + viewportHeight
      
      if (stepTop < scrollBottom && stepBottom > scrollY) {
        activeIndex = index
      }

      step.classList.toggle('active', index <= activeIndex)      
    })

    if (activeIndex >= 0 && steps.length > 0) {
      const firstStep = steps[0]      
      const firstStepTop = firstStep.getBoundingClientRect().top + scrollY
      const activeStep = steps[activeIndex]
      const activeStepBottom = activeStep.getBoundingClientRect().bottom + scrollY
      const progressHeight = activeStepBottom - firstStepTop

      stepsContainer.style.setProperty('--progress-height', `${progressHeight}px`)
    } else {
      stepsContainer.style.setProperty('--progress-height', '0px')
    }
  }

  stepsContainer.style.setProperty('--progress-height', '0px')

  window.addEventListener('scroll', updateProgressOnScroll)
  window.addEventListener('resize', updateProgressOnScroll)

  updateProgressOnScroll()
}

function toggleAccordion() {
  const accordionItems = document.querySelectorAll('.accordeon-item')

  if (!accordionItems.length) return

  accordionItems.forEach(item => {
    item.querySelector('.accordeon-title')?.addEventListener('click', () => {
      item.classList.toggle('opened')
    })
  })
}

function openStrategyModal() {
  const openBtns = document.querySelectorAll('[data-target="open-strategy-modal"]')

  if (!openBtns.length) return

  openBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.strategy-modal')?.classList.add('active')
      document.body.classList.add('overflow-hidden')
    })
  })
}

function closeStrategyModal() {
  const closeBtns = document.querySelectorAll('[data-close-modal="strategy-modal"]')

  if (!closeBtns.length) return

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.strategy-modal')?.classList.remove('active')
      document.body.classList.remove('overflow-hidden')
    })
  })
}
