// Events page specific functionality
let eventsData = []
let filteredEvents = []
let currentFilters = {
  category: "all",
  date: "all",
  location: "all",
}

// Sample events data
const sampleEvents = [
  {
    id: 1,
    title: "Web Development Workshop",
    organizer: "Tech Community Nepal",
    category: "workshop",
    type: "offline",
    date: "2024-12-15",
    time: "14:00",
    location: "Kathmandu Tech Hub, Thamel",
    description:
      "Learn modern web development techniques including HTML5, CSS3, JavaScript, and popular frameworks. Perfect for beginners and intermediate developers looking to enhance their skills.",
    image: "web-development-workshop-coding.png",
    attendees: 45,
    maxAttendees: 60,
    rsvpStatus: false,
    comments: [
      {
        id: 1,
        author: "Priya Sharma",
        time: "2 hours ago",
        text: "Looking forward to this workshop! Will there be hands-on coding sessions?",
      },
      {
        id: 2,
        author: "Raj Thapa",
        time: "1 day ago",
        text: "Great initiative! Can't wait to learn new web technologies.",
      },
    ],
  },
  {
    id: 2,
    title: "Poetry Reading Session",
    organizer: "Creative Writers Circle",
    category: "cultural",
    type: "offline",
    date: "2024-12-18",
    time: "18:00",
    location: "Patan Museum, Lalitpur",
    description:
      "Join us for an evening of beautiful poetry readings by local and emerging poets. Share your own work or simply enjoy the artistic expressions of our community.",
    image: "poetry-reading-session-books-literature.png",
    attendees: 28,
    maxAttendees: 40,
    rsvpStatus: true,
    comments: [
      {
        id: 1,
        author: "Maya Gurung",
        time: "3 hours ago",
        text: "Can I bring my own poems to share? This sounds amazing!",
      },
    ],
  },
  {
    id: 3,
    title: "Digital Marketing Seminar",
    organizer: "Business Growth Hub",
    category: "seminar",
    type: "online",
    date: "2024-12-20",
    time: "15:30",
    location: "Zoom Meeting (Link will be shared)",
    description:
      "Discover the latest digital marketing strategies, social media trends, and tools to grow your business online. Suitable for entrepreneurs and marketing professionals.",
    image: "digital-marketing-seminar-business-growth.png",
    attendees: 67,
    maxAttendees: 100,
    rsvpStatus: false,
    comments: [],
  },
  {
    id: 4,
    title: "Photography Walk",
    organizer: "Kathmandu Photography Club",
    category: "creative",
    type: "offline",
    date: "2024-12-22",
    time: "07:00",
    location: "Swayambhunath Temple",
    description:
      "Early morning photography walk around the historic Swayambhunath temple. Capture the golden hour light and learn composition techniques from experienced photographers.",
    image: "photography-walk-temple-sunrise-golden-hour.png",
    attendees: 15,
    maxAttendees: 20,
    rsvpStatus: false,
    comments: [
      {
        id: 1,
        author: "Bikash Shrestha",
        time: "5 hours ago",
        text: "Should I bring my own camera or will equipment be provided?",
      },
    ],
  },
  {
    id: 5,
    title: "AI and Machine Learning Webinar",
    organizer: "Future Tech Institute",
    category: "tech",
    type: "online",
    date: "2024-12-25",
    time: "16:00",
    location: "Google Meet (Registration required)",
    description:
      "Explore the fundamentals of artificial intelligence and machine learning. Learn about current applications, future trends, and how to get started in this exciting field.",
    image: "ai-machine-learning-technology-webinar.png",
    attendees: 89,
    maxAttendees: 150,
    rsvpStatus: true,
    comments: [
      {
        id: 1,
        author: "Anita Karki",
        time: "1 day ago",
        text: "Will there be practical examples and demos during the session?",
      },
      {
        id: 2,
        author: "Suresh Maharjan",
        time: "2 days ago",
        text: "Perfect timing! I've been wanting to learn about AI applications.",
      },
    ],
  },
  {
    id: 6,
    title: "Traditional Music Workshop",
    organizer: "Nepal Cultural Society",
    category: "cultural",
    type: "offline",
    date: "2024-12-28",
    time: "10:00",
    location: "Nepal Academy, Kamaladi",
    description:
      "Learn to play traditional Nepali instruments including tabla, flute, and sarangi. Open to all skill levels with instruments provided for beginners.",
    image: "traditional-nepali-music-instruments-tabla-flute.png",
    attendees: 22,
    maxAttendees: 30,
    rsvpStatus: false,
    comments: [],
  },
]

// Declare initializeLanguage and initializeTheme functions
function initializeLanguage() {
  // Language initialization code here
}

function initializeTheme() {
  // Theme initialization code here
}

// Initialize events page
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("events.html")) {
    initializeEventsPage()
  }
})

function initializeEventsPage() {
  eventsData = [...sampleEvents]
  filteredEvents = [...eventsData]

  setupEventsEventListeners()
  renderEvents()

  // Initialize language and theme from main.js
  initializeLanguage()
  initializeTheme()
}

function setupEventsEventListeners() {
  // Filter event listeners
  document.getElementById("category-filter").addEventListener("change", handleFilterChange)
  document.getElementById("date-filter").addEventListener("change", handleFilterChange)
  document.getElementById("location-filter").addEventListener("change", handleFilterChange)
  document.getElementById("clear-filters").addEventListener("click", clearAllFilters)

  // Modal event listeners
  document.getElementById("create-event-btn").addEventListener("click", openCreateEventModal)
  document.getElementById("close-create-modal").addEventListener("click", closeCreateEventModal)
  document.getElementById("cancel-event").addEventListener("click", closeCreateEventModal)
  document.getElementById("close-details-modal").addEventListener("click", closeEventDetailsModal)

  // Form submission
  document.getElementById("event-form").addEventListener("submit", handleEventSubmission)

  // Load more events
  document.getElementById("load-more-btn").addEventListener("click", loadMoreEvents)

  // Close modals when clicking overlay
  document.getElementById("create-event-modal").addEventListener("click", (e) => {
    if (e.target.id === "create-event-modal") {
      closeCreateEventModal()
    }
  })

  document.getElementById("event-details-modal").addEventListener("click", (e) => {
    if (e.target.id === "event-details-modal") {
      closeEventDetailsModal()
    }
  })
}

function handleFilterChange(e) {
  const filterType = e.target.id.replace("-filter", "")
  currentFilters[filterType] = e.target.value
  applyFilters()
}

function applyFilters() {
  filteredEvents = eventsData.filter((event) => {
    const categoryMatch = currentFilters.category === "all" || event.category === currentFilters.category
    const locationMatch =
      currentFilters.location === "all" ||
      (currentFilters.location === "online" && event.type === "online") ||
      (currentFilters.location !== "online" && event.location.toLowerCase().includes(currentFilters.location))

    // Date filtering logic would be more complex in a real application
    const dateMatch = currentFilters.date === "all" || checkDateFilter(event.date, currentFilters.date)

    return categoryMatch && locationMatch && dateMatch
  })

  renderEvents()
}

function checkDateFilter(eventDate, filter) {
  const today = new Date()
  const eventDateObj = new Date(eventDate)

  switch (filter) {
    case "today":
      return eventDateObj.toDateString() === today.toDateString()
    case "tomorrow":
      const tomorrow = new Date(today)
      tomorrow.setDate(today.getDate() + 1)
      return eventDateObj.toDateString() === tomorrow.toDateString()
    case "this-week":
      const weekFromNow = new Date(today)
      weekFromNow.setDate(today.getDate() + 7)
      return eventDateObj >= today && eventDateObj <= weekFromNow
    case "next-week":
      const nextWeekStart = new Date(today)
      nextWeekStart.setDate(today.getDate() + 7)
      const nextWeekEnd = new Date(today)
      nextWeekEnd.setDate(today.getDate() + 14)
      return eventDateObj >= nextWeekStart && eventDateObj <= nextWeekEnd
    case "this-month":
      return eventDateObj.getMonth() === today.getMonth() && eventDateObj.getFullYear() === today.getFullYear()
    default:
      return true
  }
}

function clearAllFilters() {
  currentFilters = {
    category: "all",
    date: "all",
    location: "all",
  }

  document.getElementById("category-filter").value = "all"
  document.getElementById("date-filter").value = "all"
  document.getElementById("location-filter").value = "all"

  filteredEvents = [...eventsData]
  renderEvents()
}

function renderEvents() {
  const eventsGrid = document.getElementById("events-grid")

  if (filteredEvents.length === 0) {
    eventsGrid.innerHTML = `
      <div class="no-events">
        <i class="fas fa-calendar-times"></i>
        <h3>No events found</h3>
        <p>Try adjusting your filters or check back later for new events.</p>
      </div>
    `
    return
  }

  eventsGrid.innerHTML = filteredEvents.map((event) => createEventCard(event)).join("")

  // Add event listeners to event cards
  document.querySelectorAll(".event-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (!e.target.closest(".rsvp-btn")) {
        const eventId = Number.parseInt(card.dataset.eventId)
        openEventDetailsModal(eventId)
      }
    })
  })

  // Add event listeners to RSVP buttons
  document.querySelectorAll(".rsvp-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation()
      const eventId = Number.parseInt(btn.dataset.eventId)
      toggleRSVP(eventId)
    })
  })
}

function createEventCard(event) {
  const eventDate = new Date(event.date)
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  const formattedTime = new Date(`2000-01-01T${event.time}`).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })

  return `
    <div class="event-card" data-event-id="${event.id}">
      <div class="event-image">
        <img src="${event.image}" alt="${event.title}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\\'fas fa-calendar-alt\\'></i>'">
        <div class="event-category">${event.category}</div>
      </div>
      
      <div class="event-content">
        <h3 class="event-title">${event.title}</h3>
        <div class="event-organizer">by ${event.organizer}</div>
        
        <div class="event-meta">
          <div class="event-meta-item">
            <i class="fas fa-calendar"></i>
            <span>${formattedDate}</span>
          </div>
          <div class="event-meta-item">
            <i class="fas fa-clock"></i>
            <span>${formattedTime}</span>
          </div>
          <div class="event-meta-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>${event.location}</span>
          </div>
          <div class="event-meta-item">
            <i class="fas fa-users"></i>
            <span>${event.attendees}/${event.maxAttendees} attending</span>
          </div>
        </div>
        
        <p class="event-description">${event.description}</p>
        
        <div class="event-actions">
          <div class="event-attendees">
            <i class="fas fa-users"></i>
            <span>${event.attendees} attending</span>
          </div>
          <button class="rsvp-btn ${event.rsvpStatus ? "interested" : "not-interested"}" data-event-id="${event.id}">
            ${event.rsvpStatus ? "Going" : "RSVP"}
          </button>
        </div>
      </div>
    </div>
  `
}

function toggleRSVP(eventId) {
  const event = eventsData.find((e) => e.id === eventId)
  if (event) {
    event.rsvpStatus = !event.rsvpStatus
    if (event.rsvpStatus) {
      event.attendees++
    } else {
      event.attendees--
    }

    // Update filtered events as well
    const filteredEvent = filteredEvents.find((e) => e.id === eventId)
    if (filteredEvent) {
      filteredEvent.rsvpStatus = event.rsvpStatus
      filteredEvent.attendees = event.attendees
    }

    renderEvents()

    // Show confirmation message
    const message = event.rsvpStatus ? "You're now attending this event!" : "RSVP cancelled"
    showNotification(message, event.rsvpStatus ? "success" : "info")
  }
}

function openEventDetailsModal(eventId) {
  const event = eventsData.find((e) => e.id === eventId)
  if (!event) return

  const modal = document.getElementById("event-details-modal")
  const modalTitle = document.getElementById("modal-event-title")
  const modalContent = document.getElementById("event-details-content")

  modalTitle.textContent = event.title
  modalContent.innerHTML = createEventDetailsContent(event)

  modal.classList.add("active")

  // Add event listeners for modal interactions
  setupEventDetailsListeners(event)
}

function createEventDetailsContent(event) {
  const eventDate = new Date(event.date)
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const formattedTime = new Date(`2000-01-01T${event.time}`).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })

  return `
    <div class="event-details-header">
      <div class="event-details-image">
        <img src="${event.image}" alt="${event.title}" onerror="this.style.display='none'">
      </div>
      <div class="event-details-info">
        <h3>${event.title}</h3>
        <div class="event-details-organizer">by ${event.organizer}</div>
        <div class="event-details-meta">
          <div class="event-meta-item">
            <i class="fas fa-calendar"></i>
            <span>${formattedDate}</span>
          </div>
          <div class="event-meta-item">
            <i class="fas fa-clock"></i>
            <span>${formattedTime}</span>
          </div>
          <div class="event-meta-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>${event.location}</span>
          </div>
          <div class="event-meta-item">
            <i class="fas fa-users"></i>
            <span>${event.attendees}/${event.maxAttendees} attending</span>
          </div>
          <div class="event-meta-item">
            <i class="fas fa-tag"></i>
            <span>${event.category}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="event-details-description">
      <h4>About this event</h4>
      <p>${event.description}</p>
    </div>
    
    <div class="event-details-actions">
      <button class="btn ${event.rsvpStatus ? "btn-secondary" : "btn-primary"}" id="modal-rsvp-btn" data-event-id="${event.id}">
        ${event.rsvpStatus ? "Cancel RSVP" : "RSVP Now"}
      </button>
      <button class="btn btn-secondary" id="share-event-btn">
        <i class="fas fa-share"></i>
        Share Event
      </button>
    </div>
    
    <div class="comments-section">
      <h4>Questions & Comments</h4>
      <div class="comment-form">
        <input type="text" id="comment-input" placeholder="Ask a question or leave a comment...">
        <button type="button" id="add-comment-btn">Post</button>
      </div>
      <div class="comments-list" id="comments-list">
        ${event.comments.map((comment) => createCommentHTML(comment)).join("")}
      </div>
    </div>
  `
}

function createCommentHTML(comment) {
  return `
    <div class="comment">
      <div class="comment-author">${comment.author}</div>
      <div class="comment-time">${comment.time}</div>
      <div class="comment-text">${comment.text}</div>
    </div>
  `
}

function setupEventDetailsListeners(event) {
  // RSVP button in modal
  const modalRsvpBtn = document.getElementById("modal-rsvp-btn")
  if (modalRsvpBtn) {
    modalRsvpBtn.addEventListener("click", () => {
      toggleRSVP(event.id)
      // Update the modal content
      setTimeout(() => {
        openEventDetailsModal(event.id)
      }, 100)
    })
  }

  // Share button
  const shareBtn = document.getElementById("share-event-btn")
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      shareEvent(event)
    })
  }

  // Add comment
  const addCommentBtn = document.getElementById("add-comment-btn")
  const commentInput = document.getElementById("comment-input")
  if (addCommentBtn && commentInput) {
    addCommentBtn.addEventListener("click", () => {
      addComment(event.id, commentInput.value)
    })

    commentInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        addComment(event.id, commentInput.value)
      }
    })
  }
}

function addComment(eventId, commentText) {
  if (!commentText.trim()) return

  const event = eventsData.find((e) => e.id === eventId)
  if (event) {
    const newComment = {
      id: event.comments.length + 1,
      author: "You", // In a real app, this would be the logged-in user
      time: "Just now",
      text: commentText.trim(),
    }

    event.comments.unshift(newComment)

    // Update the comments list
    const commentsList = document.getElementById("comments-list")
    const commentInput = document.getElementById("comment-input")

    if (commentsList) {
      commentsList.innerHTML = event.comments.map((comment) => createCommentHTML(comment)).join("")
    }

    if (commentInput) {
      commentInput.value = ""
    }

    showNotification("Comment added successfully!", "success")
  }
}

function shareEvent(event) {
  if (navigator.share) {
    navigator.share({
      title: event.title,
      text: event.description,
      url: window.location.href,
    })
  } else {
    // Fallback: copy to clipboard
    const shareText = `Check out this event: ${event.title}\n${event.description}\n${window.location.href}`
    navigator.clipboard.writeText(shareText).then(() => {
      showNotification("Event link copied to clipboard!", "success")
    })
  }
}

function closeEventDetailsModal() {
  document.getElementById("event-details-modal").classList.remove("active")
}

function openCreateEventModal() {
  document.getElementById("create-event-modal").classList.add("active")
}

function closeCreateEventModal() {
  document.getElementById("create-event-modal").classList.remove("active")
  document.getElementById("event-form").reset()
}

function handleEventSubmission(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const eventData = {
    id: eventsData.length + 1,
    title: document.getElementById("event-title").value,
    organizer: "You", // In a real app, this would be the logged-in user
    category: document.getElementById("event-category").value,
    type: document.getElementById("event-type").value,
    date: document.getElementById("event-date").value,
    time: document.getElementById("event-time").value,
    location: document.getElementById("event-location").value,
    description: document.getElementById("event-description").value,
    image: "new-event.png",
    attendees: 1, // Creator is automatically attending
    maxAttendees: 50, // Default max
    rsvpStatus: true,
    comments: [],
  }

  // Add to events data
  eventsData.unshift(eventData)
  filteredEvents = [...eventsData]

  // Close modal and refresh events
  closeCreateEventModal()
  renderEvents()

  showNotification("Event created successfully!", "success")
}

function loadMoreEvents() {
  // In a real application, this would load more events from the server
  showNotification("All events loaded!", "info")
}

function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.textContent = message

  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background-color: ${type === "success" ? "var(--primary-green)" : type === "error" ? "#ef4444" : "var(--accent-blue)"};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    z-index: 3000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
  `

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// Additional CSS for no events state
const noEventsStyles = `
.no-events {
  grid-column: 1 / -1;
  text-align: center;
  padding: 4rem 2rem;
  color: var(--text-secondary);
}

.no-events i {
  font-size: 4rem;
  margin-bottom: 1rem;
  color: var(--neutral-gray-400);
}

.no-events h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}
`

// Add the styles to the page
const styleSheet = document.createElement("style")
styleSheet.textContent = noEventsStyles
document.head.appendChild(styleSheet)
