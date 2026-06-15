// Support page functionality
let currentFAQCategory = "general"
let currentSection = "faq"

document.addEventListener("DOMContentLoaded", () => {
  setupSupportEventListeners()
  loadFAQContent()

  // Check if we should show a specific section based on URL hash
  const hash = window.location.hash.substring(1)
  if (hash) {
    showSection(hash.replace("-section", ""))
  }
})

function setupSupportEventListeners() {
  // FAQ category buttons
  const faqCategoryBtns = document.querySelectorAll(".faq-category-btn")
  faqCategoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveFAQCategory(btn)
    })
  })

  // Contact form
  const contactForm = document.getElementById("contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactFormSubmit)
  }

  // Ticket form
  const ticketForm = document.getElementById("ticket-form")
  if (ticketForm) {
    ticketForm.addEventListener("submit", handleTicketFormSubmit)
  }

  // Support search
  const supportSearch = document.getElementById("support-search")
  if (supportSearch) {
    supportSearch.addEventListener("input", handleSupportSearch)
  }
}

function showSection(sectionName) {
  // Hide all sections
  const sections = document.querySelectorAll(".support-section")
  sections.forEach((section) => {
    section.style.display = "none"
  })

  // Show selected section
  const targetSection = document.getElementById(`${sectionName}-section`)
  if (targetSection) {
    targetSection.style.display = "block"
    currentSection = sectionName

    // Update URL hash
    window.history.pushState(null, null, `#${sectionName}-section`)

    // Scroll to section
    targetSection.scrollIntoView({ behavior: "smooth" })
  }
}

function setActiveFAQCategory(clickedBtn) {
  // Remove active class from all buttons
  const faqCategoryBtns = document.querySelectorAll(".faq-category-btn")
  faqCategoryBtns.forEach((btn) => btn.classList.remove("active"))

  // Add active class to clicked button
  clickedBtn.classList.add("active")

  // Update current category
  currentFAQCategory = clickedBtn.getAttribute("data-category")

  // Load FAQ content for selected category
  loadFAQContent()
}

function loadFAQContent() {
  const faqData = {
    general: [
      {
        question: "What is BhetGhat?",
        answer:
          "BhetGhat is a digital community platform (Digital Chautari) that connects people through events, creative sharing, and discussions. It's designed to bring communities together in the digital space.",
      },
      {
        question: "Is BhetGhat free to use?",
        answer:
          "Yes, BhetGhat is completely free to use. You can create an account, join events, share creative work, and participate in community discussions without any cost.",
      },
      {
        question: "What languages does BhetGhat support?",
        answer:
          "BhetGhat supports both English and Nepali languages. You can switch between languages using the language toggle in the navigation bar.",
      },
      {
        question: "How do I change between light and dark themes?",
        answer:
          "Click the moon/sun icon in the top navigation bar to toggle between light and dark themes. Your preference will be saved automatically.",
      },
    ],
    account: [
      {
        question: "How do I create an account?",
        answer:
          "Click the 'Sign Up' button in the top right corner, fill in your details including name, email, and password, then verify your email address to activate your account.",
      },
      {
        question: "I forgot my password. How can I reset it?",
        answer:
          "Go to the login page and click 'Forgot Password'. Enter your email address and we'll send you a reset link. Follow the instructions in the email to create a new password.",
      },
      {
        question: "How do I update my profile information?",
        answer:
          "Click on your profile avatar in the top right corner, then select 'Profile Settings'. You can update your name, bio, profile picture, and other personal information.",
      },
      {
        question: "Can I delete my account?",
        answer:
          "Yes, you can deactivate your account by going to Settings > Account > Deactivate Account. This action cannot be undone, so please consider carefully.",
      },
    ],
    events: [
      {
        question: "How do I create an event?",
        answer:
          "Go to the Events page and click 'Create Event'. Fill in the event details including title, description, date, time, and location. You can also upload a poster image.",
      },
      {
        question: "Can I edit an event after creating it?",
        answer:
          "Yes, you can edit events you've created by going to the event page and clicking the 'Edit' button. Attendees will be notified of any changes.",
      },
      {
        question: "How do I RSVP to an event?",
        answer:
          "On any event page, click the 'RSVP' or 'Interested' button. You'll receive email reminders before the event starts.",
      },
      {
        question: "Can I cancel my RSVP?",
        answer:
          "Yes, you can cancel your RSVP by going back to the event page and clicking 'Cancel RSVP'. The organizer will be notified of the change.",
      },
    ],
    creative: [
      {
        question: "What types of creative work can I share?",
        answer:
          "You can share poems, stories, artwork, photography, music, and other creative content. We support text, image, and audio file uploads.",
      },
      {
        question: "Are there any file size limits for uploads?",
        answer:
          "Yes, images should be under 10MB, audio files under 50MB, and text files under 5MB. We recommend optimizing your files for better loading times.",
      },
      {
        question: "Can I edit my creative work after posting?",
        answer:
          "Yes, you can edit the title, description, and category of your work. However, you cannot replace the actual file once uploaded.",
      },
      {
        question: "How do I report inappropriate content?",
        answer:
          "Click the three dots menu on any post and select 'Report'. Choose the reason for reporting and our moderation team will review it within 24 hours.",
      },
    ],
    technical: [
      {
        question: "The website is loading slowly. What should I do?",
        answer:
          "Try refreshing the page, clearing your browser cache, or switching to a different browser. If the problem persists, please create a support ticket.",
      },
      {
        question: "I'm getting an error when uploading files. How can I fix this?",
        answer:
          "Check that your file meets the size and format requirements. Try using a different browser or device. If the error continues, please report it with details about your device and browser.",
      },
      {
        question: "The mobile version isn't working properly. What should I do?",
        answer:
          "Make sure you're using an updated browser on your mobile device. Try clearing your mobile browser cache. If issues persist, please contact support with your device details.",
      },
      {
        question: "I can't receive email notifications. How do I fix this?",
        answer:
          "Check your spam/junk folder first. Then go to Settings > Notifications and ensure email notifications are enabled. Add support@bhetghat.com to your contacts.",
      },
    ],
  }

  const faqContent = document.getElementById("faq-content")
  const faqs = faqData[currentFAQCategory] || []

  faqContent.innerHTML = faqs
    .map(
      (faq) => `
        <div class="faq-item">
            <button class="faq-question" onclick="toggleFAQAnswer(this)">
                ${faq.question}
                <i class="fas fa-chevron-down"></i>
            </button>
            <div class="faq-answer">
                <p>${faq.answer}</p>
            </div>
        </div>
    `,
    )
    .join("")
}

function toggleFAQAnswer(questionBtn) {
  const answer = questionBtn.nextElementSibling
  const icon = questionBtn.querySelector("i")

  // Close all other FAQ answers
  const allAnswers = document.querySelectorAll(".faq-answer")
  const allQuestions = document.querySelectorAll(".faq-question")

  allAnswers.forEach((ans) => {
    if (ans !== answer) {
      ans.classList.remove("active")
    }
  })

  allQuestions.forEach((q) => {
    if (q !== questionBtn) {
      q.classList.remove("active")
    }
  })

  // Toggle current answer
  answer.classList.toggle("active")
  questionBtn.classList.toggle("active")
}

function handleContactFormSubmit(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const contactData = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  }

  // Show loading state
  const submitBtn = event.target.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.disabled = true
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'

  // Simulate API call
  setTimeout(() => {
    console.log("Contact form submitted:", contactData)

    // Reset form
    event.target.reset()

    // Restore button
    submitBtn.disabled = false
    submitBtn.textContent = originalText

    // Show success message
    showNotification("Message sent successfully! We'll get back to you within 24 hours.", "success")
  }, 2000)
}

function handleTicketFormSubmit(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const ticketData = {
    name: formData.get("name"),
    email: formData.get("email"),
    priority: formData.get("priority"),
    category: formData.get("category"),
    subject: formData.get("subject"),
    description: formData.get("description"),
    attachment: formData.get("attachment"),
  }

  // Show loading state
  const submitBtn = event.target.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.disabled = true
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Ticket...'

  // Simulate API call
  setTimeout(() => {
    console.log("Support ticket created:", ticketData)

    // Generate ticket ID
    const ticketId = "BGT-" + Math.random().toString(36).substr(2, 9).toUpperCase()

    // Reset form
    event.target.reset()

    // Restore button
    submitBtn.disabled = false
    submitBtn.textContent = originalText

    // Show success message with ticket ID
    showNotification(
      `Support ticket created successfully! Your ticket ID is: ${ticketId}. We'll respond within 24 hours.`,
      "success",
    )
  }, 2500)
}

function handleSupportSearch(event) {
  const query = event.target.value.toLowerCase()

  if (query.length < 2) return

  // Simple search implementation - in a real app, this would query a search API
  const searchResults = [
    { title: "How to create an account", section: "account", type: "FAQ" },
    { title: "Creating events guide", section: "guides", type: "Guide" },
    { title: "Uploading creative work", section: "creative", type: "FAQ" },
    { title: "Contact support team", section: "contact", type: "Contact" },
  ]

  const filteredResults = searchResults.filter((result) => result.title.toLowerCase().includes(query))

  // In a real implementation, you would show these results in a dropdown
  console.log("Search results for:", query, filteredResults)
}

function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification ${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `

  // Add notification styles if not already present
  if (!document.querySelector(".notification-styles")) {
    const styles = document.createElement("style")
    styles.className = "notification-styles"
    styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                max-width: 400px;
            }
            .notification.show {
                transform: translateX(0);
            }
            .notification.success {
                background: #22c55e;
            }
            .notification.error {
                background: #ef4444;
            }
            .notification.info {
                background: #3b82f6;
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
        `
    document.head.appendChild(styles)
  }

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.classList.add("show")
  }, 100)

  setTimeout(() => {
    notification.classList.remove("show")
    setTimeout(() => {
      if (notification.parentNode) {
        document.body.removeChild(notification)
      }
    }, 300)
  }, 5000)
}

function getNotificationIcon(type) {
  switch (type) {
    case "success":
      return "fa-check-circle"
    case "error":
      return "fa-exclamation-circle"
    case "info":
      return "fa-info-circle"
    default:
      return "fa-info-circle"
  }
}
