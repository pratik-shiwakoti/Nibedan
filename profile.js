// Profile page functionality
let currentTab = "posts"

document.addEventListener("DOMContentLoaded", () => {
  loadUserProfile()
  loadTabContent("posts")
  setupProfileEventListeners()
})

function setupProfileEventListeners() {
  // Tab switching
  const tabButtons = document.querySelectorAll(".tab-btn")
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabName = btn.textContent.toLowerCase().replace(" ", "-")
      showTab(tabName)
    })
  })
}

function loadUserProfile() {
  // In a real app, this would fetch user data from an API
  const userData = {
    name: "Rajesh Sharma",
    username: "rajesh_sharma",
    bio: "Photography enthusiast | Tech lover | Mountain explorer | Sharing moments from beautiful Nepal 📸🏔️",
    avatar: "diverse-user-avatars.png",
    cover: "mountain-sunrise-golden-hour-photography-nepal-him.png",
    stats: {
      posts: 127,
      followers: 1200,
      following: 856,
      events: 23,
    },
    location: "Kathmandu, Nepal",
    joinDate: "March 2023",
    interests: ["Photography", "Hiking", "Technology", "Travel", "Music", "Art"],
  }

  // Update profile information
  document.querySelector(".profile-name").textContent = userData.name
  document.querySelector(".profile-username").textContent = `@${userData.username}`
  document.querySelector(".profile-bio").textContent = userData.bio

  // Update stats
  const stats = document.querySelectorAll(".stat-number")
  stats[0].textContent = userData.stats.posts
  stats[1].textContent =
    userData.stats.followers > 1000 ? `${(userData.stats.followers / 1000).toFixed(1)}K` : userData.stats.followers
  stats[2].textContent = userData.stats.following
  stats[3].textContent = userData.stats.events
}

function showTab(tabName) {
  // Hide all tabs
  const tabs = document.querySelectorAll(".tab-content")
  tabs.forEach((tab) => (tab.style.display = "none"))

  // Remove active class from all buttons
  const buttons = document.querySelectorAll(".tab-btn")
  buttons.forEach((btn) => btn.classList.remove("active"))

  // Show selected tab
  const selectedTab = document.getElementById(`${tabName}-tab`)
  if (selectedTab) {
    selectedTab.style.display = "block"
  }

  // Add active class to selected button
  const selectedButton = Array.from(buttons).find((btn) => btn.textContent.toLowerCase().replace(" ", "-") === tabName)
  if (selectedButton) {
    selectedButton.classList.add("active")
  }

  currentTab = tabName
  loadTabContent(tabName)
}

function loadTabContent(tabName) {
  switch (tabName) {
    case "posts":
      loadUserPosts()
      break
    case "creative":
      loadUserCreativeWorks()
      break
    case "events":
      loadUserEvents()
      break
    case "about":
      // About tab is static, no need to load content
      break
  }
}

function loadUserPosts() {
  const postsContainer = document.getElementById("userPosts")

  const samplePosts = [
    {
      id: 1,
      title: "Beautiful sunrise at Nagarkot",
      content: "Woke up at 4 AM to catch this amazing sunrise. The view of the Himalayas was absolutely breathtaking!",
      image: "mountain-sunrise-golden-hour-photography-nepal-him.png",
      likes: 45,
      comments: 12,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      id: 2,
      title: "New photography gear arrived!",
      content:
        "Finally got my hands on the new camera lens I've been wanting. Can't wait to test it out on my next hiking trip.",
      likes: 23,
      comments: 8,
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      id: 3,
      title: "Tech meetup was amazing",
      content:
        "Great discussions about AI and machine learning at today's tech meetup. Met some brilliant minds in the community.",
      likes: 31,
      comments: 15,
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
  ]

  postsContainer.innerHTML = samplePosts
    .map(
      (post) => `
        <div class="post-card">
            ${post.image ? `<img src="${post.image}" alt="${post.title}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">` : ""}
            <h4>${post.title}</h4>
            <p>${post.content}</p>
            <div class="post-meta">
                <span>${getTimeAgo(post.timestamp)}</span>
                <div>
                    <span><i class="fas fa-heart"></i> ${post.likes}</span>
                    <span><i class="fas fa-comment"></i> ${post.comments}</span>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function loadUserCreativeWorks() {
  const creativeContainer = document.getElementById("userCreative")

  const sampleWorks = [
    {
      id: 1,
      title: "Mountain Reflections",
      type: "Photography",
      description: "A serene lake reflecting the majestic Himalayas during golden hour.",
      image: "mountain-sunrise-golden-hour-photography-nepal-him.png",
      likes: 67,
      views: 234,
    },
    {
      id: 2,
      title: "Journey Through Nepal",
      type: "Poetry",
      description: "A collection of poems inspired by my travels across beautiful Nepal.",
      likes: 34,
      views: 156,
    },
    {
      id: 3,
      title: "Traditional Melodies",
      type: "Music",
      description: "Recording of traditional Nepali folk songs with modern arrangements.",
      likes: 45,
      views: 189,
    },
  ]

  creativeContainer.innerHTML = sampleWorks
    .map(
      (work) => `
        <div class="creative-card">
            ${work.image ? `<img src="${work.image}" alt="${work.title}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">` : ""}
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <h4>${work.title}</h4>
                <span style="background: #22c55e; color: white; padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.75rem;">${work.type}</span>
            </div>
            <p>${work.description}</p>
            <div class="creative-meta">
                <span><i class="fas fa-heart"></i> ${work.likes}</span>
                <span><i class="fas fa-eye"></i> ${work.views}</span>
            </div>
        </div>
    `,
    )
    .join("")
}

function loadUserEvents() {
  const eventsContainer = document.getElementById("userEvents")

  const sampleEvents = [
    {
      id: 1,
      title: "Photography Workshop: Landscape Techniques",
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      location: "Kathmandu Photography Center",
      status: "organizing",
    },
    {
      id: 2,
      title: "Hiking Trip to Langtang",
      date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      location: "Langtang National Park",
      status: "attending",
    },
    {
      id: 3,
      title: "Tech Meetup: AI in Photography",
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      location: "Innovation Hub Kathmandu",
      status: "attended",
    },
  ]

  eventsContainer.innerHTML = sampleEvents
    .map(
      (event) => `
        <div class="event-card">
            <div class="event-date">
                <div class="event-day">${event.date.getDate()}</div>
                <div class="event-month">${event.date.toLocaleDateString("en", { month: "short" })}</div>
            </div>
            <div class="event-details">
                <h4>${event.title}</h4>
                <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                <p><i class="fas fa-calendar"></i> ${event.date.toLocaleDateString()}</p>
                <span style="background: ${getEventStatusColor(event.status)}; color: white; padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.75rem; text-transform: capitalize;">${event.status}</span>
            </div>
        </div>
    `,
    )
    .join("")
}

function getEventStatusColor(status) {
  switch (status) {
    case "organizing":
      return "#3b82f6"
    case "attending":
      return "#22c55e"
    case "attended":
      return "#6b7280"
    default:
      return "#6b7280"
  }
}

function getTimeAgo(timestamp) {
  const now = new Date()
  const diff = now - new Date(timestamp)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return "Today"
  if (days === 1) return "Yesterday"
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`
  return `${Math.floor(days / 30)} months ago`
}

function editProfile() {
  const modal = document.getElementById("editProfileModal")
  modal.style.display = "block"
  document.body.style.overflow = "hidden"
}

function closeEditProfile() {
  const modal = document.getElementById("editProfileModal")
  modal.style.display = "none"
  document.body.style.overflow = "auto"
}

function editAvatar() {
  // In a real app, this would open a file picker
  alert("Avatar editing functionality would be implemented here")
}

function editCover() {
  // In a real app, this would open a file picker
  alert("Cover photo editing functionality would be implemented here")
}

function shareProfile() {
  // In a real app, this would open sharing options
  if (navigator.share) {
    navigator.share({
      title: "Rajesh Sharma - BhetGhat Profile",
      text: "Check out my profile on BhetGhat!",
      url: window.location.href,
    })
  } else {
    // Fallback for browsers that don't support Web Share API
    navigator.clipboard.writeText(window.location.href)
    showNotification("Profile link copied to clipboard!", "success")
  }
}

// Handle edit profile form submission
document.getElementById("editProfileForm")?.addEventListener("submit", (event) => {
  event.preventDefault()

  const formData = new FormData(event.target)
  const updatedData = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    username: formData.get("username"),
    bio: formData.get("bio"),
    location: formData.get("location"),
    interests: formData.get("interests"),
  }

  // In a real app, this would send the data to a server
  console.log("Profile update:", updatedData)

  // Update the profile display
  document.querySelector(".profile-name").textContent = `${updatedData.firstName} ${updatedData.lastName}`
  document.querySelector(".profile-username").textContent = `@${updatedData.username}`
  document.querySelector(".profile-bio").textContent = updatedData.bio

  closeEditProfile()
  showNotification("Profile updated successfully!", "success")
})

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
  }, 4000)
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
