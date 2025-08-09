function toggleFAQ(element) {
  const faqItem = element.parentElement
  const isActive = faqItem.classList.contains('active')

  document.querySelectorAll('.faq_item').forEach(item => {
    item.classList.remove('active')
  })

  if (!isActive) {
    faqItem.classList.add('active')
  }
}
