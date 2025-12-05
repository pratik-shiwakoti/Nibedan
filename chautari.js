// Chautari Page JavaScript

// Sample data for chautari groups
const sampleChautari = [
  {
    id: 1,
    name: "Tech Innovators Nepal",
    description:
      "A community for technology enthusiasts, developers, and innovators in Nepal. Share ideas, collaborate on projects, and stay updated with the latest tech trends.",
    category: "technology",
    privacy: "public",
    members: 42,
    posts: 156,
    owner: "Rajesh Sharma",
    avatar: "TI",
    image: "diverse-tech-team.png",
    guidelines: "Be respectful, share knowledge, no spam, help others learn.",
    isJoined: false,
    role: null,
    notices: [
      {
        title: "Weekly Tech Meetup",
        content: "Join us every Friday at 6 PM for our weekly tech discussion.",
        date: "2024-01-15",
      },
    ],
    events: [
      {
        title: "AI Workshop",
        description: "Learn about machine learning and AI applications.",
        date: "2024-01-20",
        time: "2:00 PM",
      },
    ],
  },
  {
    id: 2,
    name: "Himalayan Trekkers",
    description:
      "For adventure lovers and trekking enthusiasts. Share your trekking experiences, plan group treks, and discover hidden gems in the Himalayas.",
    category: "hobbies",
    privacy: "public",
    members: 38,
    posts: 89,
    owner: "Sita Gurung",
    avatar: "HT",
    image: "mountain-hiking.png",
    guidelines: "Share authentic experiences, respect nature, safety first.",
    isJoined: true,
    role: "member",
    notices: [
      {
        title: "Annapurna Trek Planning",
        content: "Planning a group trek to Annapurna Base Camp next month.",
        date: "2024-01-12",
      },
    ],
    events: [],
  },
  {
    id: 3,
    name: "Nepali Food Culture",
    description:
      "Celebrate and preserve Nepali culinary traditions. Share recipes, cooking tips, and stories about our rich food heritage.",
    category: "arts",
    privacy: "public",
    members: 29,
    posts: 67,
    owner: "Kamala Thapa",
    avatar: "NF",
    image: "/public/nepali-food.jpg",
    guidelines: "Share authentic recipes, respect cultural traditions, be helpful.",
    isJoined: false,
    role: null,
    notices: [],
    events: [
      {
        title: "Traditional Cooking Class",
        description: "Learn to make authentic Nepali dal bhat.",
        date: "2024-01-25",
        time: "11:00 AM",
      },
    ],
  },
  {
    id: 4,
    name: "Digital Artists Nepal",
    description:
      "A creative space for digital artists, designers, and visual creators. Share your artwork, get feedback, and collaborate on creative projects.",
    category: "arts",
    privacy: "private",
    members: 25,
    posts: 134,
    owner: "Arjun Rai",
    avatar: "DA",
    image: "abstract-digital-composition.png",
    guidelines: "Original work only, constructive feedback, respect intellectual property.",
    isJoined: true,
    role: "admin",
    notices: [
      {
        title: "Monthly Art Challenge",
        content: "This month's theme is 'Urban Nepal'. Submit your entries by month end.",
        date: "2024-01-10",
      },
    ],
    events: [],
  },
  {
    id: 5,
    name: "Startup Entrepreneurs",
    description:
      "Connect with fellow entrepreneurs, share business ideas, seek mentorship, and build the startup ecosystem in Nepal.",
    category: "business",
    privacy: "public",
    members: 47,
    posts: 203,
    owner: "Priya Shrestha",
    avatar: "SE",
    image: "/public/user-.jpg",
    guidelines: "No direct promotion, share valuable insights, help others grow.",
    isJoined: false,
    role: null,
    notices: [],
    events: [
      {
        title: "Pitch Night",
        description: "Present your startup ideas to potential investors.",
        date: "2024-01-30",
        time: "7:00 PM",
      },
    ],
  },
]

// Sample invitations data
const sampleInvitations = [
  {
    id: 1,
    chautariName: "Photography Enthusiasts",
    inviterName: "Bikash Tamang",
    description: "Join our photography community to share and learn together.",
    category: "hobbies",
    members: 23,
    date: "2024-01-14",
  },
  {
    id: 2,
    chautariName: "Local News Network",
    inviterName: "Sunita Karki",
    description: "Stay updated with local news and community issues.",
    category: "local",
    members: 156,
    date: "2024-01-13",
  },
  {
    id: 3,
    chautariName: "Meditation & Wellness",
    inviterName: "Ram Bahadur",
    description: "A peaceful space for mindfulness and wellness discussions.",
    category: "health",
    members: 34,
    date: "2024-01-12",
  },
]

// DOM elements
const tabBtns = document.querySelectorAll(".tab-btn")
const tabContents = document.querySelectorAll(".tab-content")
const createChautariBtn = document.getElementById("create-chautari-btn")
const browseChautariBtn = document.getElementById("browse-chautari-btn")
const chautariGrid = document.getElementById("chautari-grid")
const myChautariList = document.getElementById("my-chautari-list")
const invitationsList = document.getElementById("invitations-list")
const searchInput = document.getElementById("chautari-search")
const categoryFilter = document.getElementById("category-filter")
const privacyFilter = document.getElementById("privacy-filter")

// Modal elements
const createModal = document.getElementById("create-chautari-modal")
const detailsModal = document.getElementById("chautari-details-modal")
const manageModal = document.getElementById("manage-chautari-modal")

// Form elements
const chautariForm = document.getElementById("chautari-form")
const chautariImageInput = document.getElementById("chautari-image")
const imagePreview = document.getElementById("chautari-image-preview")

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  initializeTabs()
  loadChautariGrid()
  loadMyChautari()
  loadInvitations()
  setupEventListeners()
  setupImageUpload()
})

// Tab functionality
function initializeTabs() {
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabName = btn.dataset.tab
      switchTab(tabName)
    })
  })
}

function switchTab(tabName) {
  // Update tab buttons
  tabBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName)
  })

  // Update tab content
  tabContents.forEach((content) => {
    content.classList.toggle("active", content.id === `${tabName}-tab`)
  })
}

// Load chautari grid
function loadChautariGrid(filteredData = null) {
  const dataToShow = filteredData || sampleChautari
  chautariGrid.innerHTML = ""

  dataToShow.forEach((chautari) => {
    const chautariCard = createChautariCard(chautari)
    chautariGrid.appendChild(chautariCard)
  })
}

// Create chautari card
function createChautariCard(chautari) {
  const card = document.createElement("div")
  card.className = "chautari-card"
  card.dataset.chautariId = chautari.id

  card.innerHTML = `
        <div class="chautari-header">
            <div class="chautari-avatar">${chautari.avatar}</div>
            <div class="chautari-info">
                <h3>${chautari.name}</h3>
                <span class="chautari-category">${getCategoryName(chautari.category)}</span>
            </div>
        </div>
        <p class="chautari-description">${chautari.description}</p>
        <div class="chautari-stats">
            <div class="stat-group">
                <div class="stat-item">
                    <i class="fas fa-users"></i>
                    <span>${chautari.members} members</span>
                </div>
                <div class="stat-item">
                    <i class="fas fa-comments"></i>
                    <span>${chautari.posts} posts</span>
                </div>
            </div>
            <div class="privacy-badge ${chautari.privacy}">
                <i class="fas fa-${chautari.privacy === "private" ? "lock" : "globe"}"></i>
                <span>${chautari.privacy}</span>
            </div>
        </div>
        <div class="chautari-actions">
            ${
              chautari.isJoined
                ? `<button class="btn btn-secondary btn-small" onclick="leaveChautari(${chautari.id})">
                     <i class="fas fa-sign-out-alt"></i> Leave
                   </button>
                   <button class="btn btn-primary btn-small" onclick="viewChautari(${chautari.id})">
                     <i class="fas fa-eye"></i> View
                   </button>`
                : `<button class="btn btn-primary btn-small" onclick="joinChautari(${chautari.id})">
                     <i class="fas fa-plus"></i> Join
                   </button>
                   <button class="btn btn-secondary btn-small" onclick="viewChautari(${chautari.id})">
                     <i class="fas fa-eye"></i> View
                   </button>`
            }
        </div>
    `

  return card
}

// Load my chautari
function loadMyChautari() {
  const myChautari = sampleChautari.filter((c) => c.isJoined)
  myChautariList.innerHTML = ""

  myChautari.forEach((chautari) => {
    const card = createMyChautariCard(chautari)
    myChautariList.appendChild(card)
  })

  // Update stats
  const ownedCount = myChautari.filter((c) => c.role === "admin").length
  const joinedCount = myChautari.filter((c) => c.role === "member").length

  document.getElementById("owned-count").textContent = ownedCount
  document.getElementById("joined-count").textContent = joinedCount
}

// Create my chautari card
function createMyChautariCard(chautari) {
  const card = document.createElement("div")
  card.className = "my-chautari-card"

  card.innerHTML = `
        <div class="chautari-role ${chautari.role}">${chautari.role}</div>
        <div class="chautari-header">
            <div class="chautari-avatar">${chautari.avatar}</div>
            <div class="chautari-info">
                <h3>${chautari.name}</h3>
                <span class="chautari-category">${getCategoryName(chautari.category)}</span>
            </div>
        </div>
        <p class="chautari-description">${chautari.description}</p>
        <div class="chautari-stats">
            <div class="stat-group">
                <div class="stat-item">
                    <i class="fas fa-users"></i>
                    <span>${chautari.members} members</span>
                </div>
                <div class="stat-item">
                    <i class="fas fa-comments"></i>
                    <span>${chautari.posts} posts</span>
                </div>
            </div>
        </div>
        <div class="my-chautari-actions">
            <button class="btn btn-primary btn-small" onclick="viewChautari(${chautari.id})">
                <i class="fas fa-eye"></i> View
            </button>
            ${
              chautari.role === "admin"
                ? `<button class="btn btn-secondary btn-small" onclick="manageChautari(${chautari.id})">
                     <i class="fas fa-cog"></i> Manage
                   </button>`
                : ""
            }
            <button class="btn btn-outline btn-small" onclick="leaveChautari(${chautari.id})">
                <i class="fas fa-sign-out-alt"></i> Leave
            </button>
        </div>
    `

  return card
}

// Load invitations
function loadInvitations() {
  invitationsList.innerHTML = ""

  if (sampleInvitations.length === 0) {
    invitationsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>No Invitations</h3>
                <p>You don't have any pending chautari invitations.</p>
            </div>
        `
    return
  }

  sampleInvitations.forEach((invitation) => {
    const card = createInvitationCard(invitation)
    invitationsList.appendChild(card)
  })
}

// Create invitation card
function createInvitationCard(invitation) {
  const card = document.createElement("div")
  card.className = "invitation-card"

  card.innerHTML = `
        <div class="invitation-info">
            <h4>${invitation.chautariName}</h4>
            <div class="invitation-meta">
                Invited by ${invitation.inviterName} • ${invitation.members} members • ${formatDate(invitation.date)}
            </div>
            <p class="invitation-description">${invitation.description}</p>
        </div>
        <div class="invitation-actions">
            <button class="btn btn-secondary btn-small" onclick="declineInvitation(${invitation.id})">
                <i class="fas fa-times"></i> Decline
            </button>
            <button class="btn btn-primary btn-small" onclick="acceptInvitation(${invitation.id})">
                <i class="fas fa-check"></i> Accept
            </button>
        </div>
    `

  return card
}

// Setup event listeners
function setupEventListeners() {
  // Create chautari button
  createChautariBtn.addEventListener("click", () => {
    openModal(createModal)
  })

  browseChautariBtn.addEventListener("click", () => {
    switchTab("browse")
  })

  // Search and filters
  searchInput.addEventListener("input", filterChautari)
  categoryFilter.addEventListener("change", filterChautari)
  privacyFilter.addEventListener("change", filterChautari)

  // Form submission
  chautariForm.addEventListener("submit", handleCreateChautari)

  // Modal close buttons
  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const modal = e.target.closest(".modal-overlay")
      closeModal(modal)
    })
  })

  // Cancel buttons
  document.getElementById("cancel-create").addEventListener("click", () => {
    closeModal(createModal)
  })

  // Modal overlay clicks
  document.querySelectorAll(".modal-overlay").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal(modal)
      }
    })
  })
}

// Filter chautari
function filterChautari() {
  const searchTerm = searchInput.value.toLowerCase()
  const selectedCategory = categoryFilter.value
  const selectedPrivacy = privacyFilter.value

  const filtered = sampleChautari.filter((chautari) => {
    const matchesSearch =
      chautari.name.toLowerCase().includes(searchTerm) || chautari.description.toLowerCase().includes(searchTerm)
    const matchesCategory = selectedCategory === "all" || chautari.category === selectedCategory
    const matchesPrivacy = selectedPrivacy === "all" || chautari.privacy === selectedPrivacy

    return matchesSearch && matchesCategory && matchesPrivacy
  })

  loadChautariGrid(filtered)
}

// Setup image upload
function setupImageUpload() {
  chautariImageInput.addEventListener("change", (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        imagePreview.innerHTML = `
                    <img src="${e.target.result}" alt="Preview" style="max-width: 100%; height: auto; border-radius: 8px;">
                    <button type="button" class="remove-image" onclick="removeImage()">
                        <i class="fas fa-times"></i>
                    </button>
                `
        imagePreview.style.display = "block"
      }
      reader.readAsDataURL(file)
    }
  })
}

// Remove image
function removeImage() {
  chautariImageInput.value = ""
  imagePreview.innerHTML = ""
  imagePreview.style.display = "none"
}

// Handle create chautari form
function handleCreateChautari(e) {
  e.preventDefault()

  const formData = new FormData(chautariForm)
  const chautariData = {
    name: formData.get("chautari-name") || document.getElementById("chautari-name").value,
    description: formData.get("chautari-description") || document.getElementById("chautari-description").value,
    category: formData.get("chautari-category") || document.getElementById("chautari-category").value,
    privacy: formData.get("chautari-privacy") || document.getElementById("chautari-privacy").value,
    guidelines: formData.get("chautari-guidelines") || document.getElementById("chautari-guidelines").value,
  }

  // Validate required fields
  if (!chautariData.name || !chautariData.description || !chautariData.category || !chautariData.privacy) {
    alert("Please fill in all required fields.")
    return
  }

  // Create new chautari
  const newChautari = {
    id: Date.now(),
    name: chautariData.name,
    description: chautariData.description,
    category: chautariData.category,
    privacy: chautariData.privacy,
    members: 1,
    posts: 0,
    owner: "You",
    avatar: chautariData.name.substring(0, 2).toUpperCase(),
    guidelines: chautariData.guidelines || "Be respectful and follow community guidelines.",
    isJoined: true,
    role: "admin",
    notices: [],
    events: [],
  }

  // Add to sample data
  sampleChautari.unshift(newChautari)

  // Refresh displays
  loadChautariGrid()
  loadMyChautari()

  // Close modal and reset form
  closeModal(createModal)
  chautariForm.reset()
  removeImage()

  // Show success message
  showNotification("Chautari created successfully!", "success")

  // Switch to My Chautari tab
  switchTab("my-chautari")
}

// Chautari actions
function joinChautari(id) {
  const chautari = sampleChautari.find((c) => c.id === id)
  if (chautari) {
    chautari.isJoined = true
    chautari.role = "member"
    chautari.members++

    loadChautariGrid()
    loadMyChautari()
    showNotification(`Joined ${chautari.name} successfully!`, "success")
  }
}

function leaveChautari(id) {
  if (confirm("Are you sure you want to leave this chautari?")) {
    const chautari = sampleChautari.find((c) => c.id === id)
    if (chautari) {
      chautari.isJoined = false
      chautari.role = null
      chautari.members--

      loadChautariGrid()
      loadMyChautari()
      showNotification(`Left ${chautari.name}`, "info")
    }
  }
}

function viewChautari(id) {
  const chautari = sampleChautari.find((c) => c.id === id)
  if (chautari) {
    showChautariDetails(chautari)
  }
}

function manageChautari(id) {
  const chautari = sampleChautari.find((c) => c.id === id)
  if (chautari && chautari.role === "admin") {
    showManageInterface(chautari)
  }
}

// Show chautari details
function showChautariDetails(chautari) {
  document.getElementById("modal-chautari-title").textContent = chautari.name

  const content = document.getElementById("chautari-details-content")
  content.innerHTML = `
        <div class="chautari-details-header">
            <div class="chautari-details-avatar">${chautari.avatar}</div>
            <div class="chautari-details-info">
                <h3>${chautari.name}</h3>
                <div class="chautari-meta">
                    <div class="meta-item">
                        <i class="fas fa-tag"></i>
                        <span>${getCategoryName(chautari.category)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-users"></i>
                        <span>${chautari.members} members</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-comments"></i>
                        <span>${chautari.posts} posts</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-${chautari.privacy === "private" ? "lock" : "globe"}"></i>
                        <span>${chautari.privacy}</span>
                    </div>
                </div>
                <p class="chautari-description-full">${chautari.description}</p>
                ${
                  chautari.guidelines
                    ? `
                    <div class="chautari-guidelines">
                        <h4><i class="fas fa-list-ul"></i> Guidelines</h4>
                        <p>${chautari.guidelines}</p>
                    </div>
                `
                    : ""
                }
                <div class="chautari-actions">
                    ${
                      chautari.isJoined
                        ? `<button class="btn btn-secondary" onclick="leaveChautari(${chautari.id}); closeModal(detailsModal);">
                             <i class="fas fa-sign-out-alt"></i> Leave Chautari
                           </button>`
                        : `<button class="btn btn-primary" onclick="joinChautari(${chautari.id}); closeModal(detailsModal);">
                             <i class="fas fa-plus"></i> Join Chautari
                           </button>`
                    }
                    ${
                      chautari.role === "admin"
                        ? `<button class="btn btn-outline" onclick="closeModal(detailsModal); manageChautari(${chautari.id});">
                             <i class="fas fa-cog"></i> Manage
                           </button>`
                        : ""
                    }
                </div>
            </div>
        </div>
        
        <div class="chautari-tabs-detail">
            <div class="detail-tab-nav">
                <button class="detail-tab-btn active" data-detail-tab="discussions">
                    <i class="fas fa-comments"></i> Discussions
                </button>
                <button class="detail-tab-btn" data-detail-tab="members">
                    <i class="fas fa-users"></i> Members
                </button>
                <button class="detail-tab-btn" data-detail-tab="notices">
                    <i class="fas fa-bullhorn"></i> Notices
                </button>
                <button class="detail-tab-btn" data-detail-tab="events">
                    <i class="fas fa-calendar"></i> Events
                </button>
            </div>
            
            <div class="detail-tab-content active" id="discussions-content">
                <p>Recent discussions will appear here...</p>
            </div>
            
            <div class="detail-tab-content" id="members-content">
                <div class="members-grid">
                    ${generateMembersList(chautari.members)}
                </div>
            </div>
            
            <div class="detail-tab-content" id="notices-content">
                ${
                  chautari.notices.length > 0
                    ? chautari.notices
                        .map(
                          (notice) => `
                        <div class="notice-item">
                            <div class="notice-header">
                                <div class="notice-title">${notice.title}</div>
                                <div class="notice-date">${formatDate(notice.date)}</div>
                            </div>
                            <div class="notice-content">${notice.content}</div>
                        </div>
                    `,
                        )
                        .join("")
                    : "<p>No notices yet.</p>"
                }
            </div>
            
            <div class="detail-tab-content" id="events-content">
                ${
                  chautari.events.length > 0
                    ? chautari.events
                        .map(
                          (event) => `
                        <div class="event-item">
                            <div class="event-header">
                                <div class="event-title">${event.title}</div>
                                <div class="event-date">${formatDate(event.date)} at ${event.time}</div>
                            </div>
                            <div class="event-description">${event.description}</div>
                        </div>
                    `,
                        )
                        .join("")
                    : "<p>No upcoming events.</p>"
                }
            </div>
        </div>
    `

  // Setup detail tab functionality
  setupDetailTabs()

  openModal(detailsModal)
}

// Setup detail tabs
function setupDetailTabs() {
  const detailTabBtns = document.querySelectorAll(".detail-tab-btn")
  const detailTabContents = document.querySelectorAll(".detail-tab-content")

  detailTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabName = btn.dataset.detailTab

      detailTabBtns.forEach((b) => b.classList.remove("active"))
      detailTabContents.forEach((c) => c.classList.remove("active"))

      btn.classList.add("active")
      document.getElementById(`${tabName}-content`).classList.add("active")
    })
  })
}

// Generate members list
function generateMembersList(memberCount) {
  const members = []
  const sampleNames = ["Admin User", "John Doe", "Jane Smith", "Ram Sharma", "Sita Gurung", "Hari Thapa"]

  for (let i = 0; i < Math.min(memberCount, 12); i++) {
    const name = sampleNames[i % sampleNames.length]
    const role = i === 0 ? "Admin" : "Member"
    members.push(`
            <div class="member-card">
                <div class="member-avatar">${name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}</div>
                <div class="member-name">${name}</div>
                <div class="member-role">${role}</div>
            </div>
        `)
  }

  if (memberCount > 12) {
    members.push(`
            <div class="member-card">
                <div class="member-avatar">+</div>
                <div class="member-name">+${memberCount - 12} more</div>
                <div class="member-role">Members</div>
            </div>
        `)
  }

  return members.join("")
}

// Show manage interface
function showManageInterface(chautari) {
  document.getElementById("manage-chautari-title").textContent = `Manage ${chautari.name}`

  const content = document.getElementById("manage-chautari-content")
  content.innerHTML = `
        <div class="manage-tabs">
            <div class="detail-tab-nav">
                <button class="detail-tab-btn active" data-manage-tab="settings">
                    <i class="fas fa-cog"></i> Settings
                </button>
                <button class="detail-tab-btn" data-manage-tab="members">
                    <i class="fas fa-users"></i> Members
                </button>
                <button class="detail-tab-btn" data-manage-tab="notices">
                    <i class="fas fa-bullhorn"></i> Notices
                </button>
                <button class="detail-tab-btn" data-manage-tab="events">
                    <i class="fas fa-calendar"></i> Events
                </button>
            </div>
            
            <div class="manage-tab-content active" id="settings-manage">
                <h4>Chautari Settings</h4>
                <form class="manage-form">
                    <div class="form-group">
                        <label>Chautari Name</label>
                        <input type="text" value="${chautari.name}" class="form-control">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea class="form-control" rows="3">${chautari.description}</textarea>
                    </div>
                    <div class="form-group">
                        <label>Guidelines</label>
                        <textarea class="form-control" rows="3">${chautari.guidelines}</textarea>
                    </div>
                    <div class="form-group">
                        <label>Privacy</label>
                        <select class="form-control">
                            <option value="public" ${chautari.privacy === "public" ? "selected" : ""}>Public</option>
                            <option value="private" ${chautari.privacy === "private" ? "selected" : ""}>Private</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary">Save Changes</button>
                </form>
            </div>
            
            <div class="manage-tab-content" id="members-manage">
                <h4>Member Management</h4>
                <div class="member-actions">
                    <button class="btn btn-primary">
                        <i class="fas fa-user-plus"></i> Invite Members
                    </button>
                    <button class="btn btn-secondary">
                        <i class="fas fa-download"></i> Export List
                    </button>
                </div>
                <div class="members-list">
                    ${generateMembersList(chautari.members)}
                </div>
            </div>
            
            <div class="manage-tab-content" id="notices-manage">
                <h4>Manage Notices</h4>
                <button class="btn btn-primary mb-3">
                    <i class="fas fa-plus"></i> Add Notice
                </button>
                <div class="notices-list">
                    ${
                      chautari.notices
                        .map(
                          (notice) => `
                        <div class="notice-item">
                            <div class="notice-header">
                                <div class="notice-title">${notice.title}</div>
                                <div class="notice-actions">
                                    <button class="btn btn-small btn-secondary">Edit</button>
                                    <button class="btn btn-small btn-danger">Delete</button>
                                </div>
                            </div>
                            <div class="notice-content">${notice.content}</div>
                        </div>
                    `,
                        )
                        .join("") || "<p>No notices yet.</p>"
                    }
                </div>
            </div>
            
            <div class="manage-tab-content" id="events-manage">
                <h4>Manage Events</h4>
                <button class="btn btn-primary mb-3">
                    <i class="fas fa-plus"></i> Add Event
                </button>
                <div class="events-list">
                    ${
                      chautari.events
                        .map(
                          (event) => `
                        <div class="event-item">
                            <div class="event-header">
                                <div class="event-title">${event.title}</div>
                                <div class="event-actions">
                                    <button class="btn btn-small btn-secondary">Edit</button>
                                    <button class="btn btn-small btn-danger">Delete</button>
                                </div>
                            </div>
                            <div class="event-description">${event.description}</div>
                        </div>
                    `,
                        )
                        .join("") || "<p>No events yet.</p>"
                    }
                </div>
            </div>
        </div>
    `

  // Setup manage tabs
  setupManageTabs()

  openModal(manageModal)
}

// Setup manage tabs
function setupManageTabs() {
  const manageTabBtns = document.querySelectorAll("[data-manage-tab]")
  const manageTabContents = document.querySelectorAll(".manage-tab-content")

  manageTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabName = btn.dataset.manageTab

      manageTabBtns.forEach((b) => b.classList.remove("active"))
      manageTabContents.forEach((c) => c.classList.remove("active"))

      btn.classList.add("active")
      document.getElementById(`${tabName}-manage`).classList.add("active")
    })
  })
}

// Invitation actions
function acceptInvitation(id) {
  const invitationIndex = sampleInvitations.findIndex((inv) => inv.id === id)
  if (invitationIndex !== -1) {
    const invitation = sampleInvitations[invitationIndex]

    // Remove from invitations
    sampleInvitations.splice(invitationIndex, 1)

    // Add to user's chautari (simulate joining)
    const newChautari = {
      id: Date.now(),
      name: invitation.chautariName,
      description: invitation.description,
      category: invitation.category,
      privacy: "public",
      members: invitation.members + 1,
      posts: 0,
      owner: invitation.inviterName,
      avatar: invitation.chautariName.substring(0, 2).toUpperCase(),
      guidelines: "Follow community guidelines and be respectful.",
      isJoined: true,
      role: "member",
      notices: [],
      events: [],
    }

    sampleChautari.push(newChautari)

    // Refresh displays
    loadInvitations()
    loadMyChautari()
    loadChautariGrid()

    // Update invitation count
    updateInvitationCount()

    showNotification(`Joined ${invitation.chautariName} successfully!`, "success")
  }
}

function declineInvitation(id) {
  const invitationIndex = sampleInvitations.findIndex((inv) => inv.id === id)
  if (invitationIndex !== -1) {
    const invitation = sampleInvitations[invitationIndex]
    sampleInvitations.splice(invitationIndex, 1)

    loadInvitations()
    updateInvitationCount()

    showNotification(`Declined invitation to ${invitation.chautariName}`, "info")
  }
}

// Update invitation count
function updateInvitationCount() {
  const count = sampleInvitations.length
  const badge = document.getElementById("invitation-count")
  if (badge) {
    badge.textContent = count
    badge.style.display = count > 0 ? "inline-block" : "none"
  }
}

// Utility functions
function getCategoryName(category) {
  const categories = {
    technology: "Technology",
    arts: "Arts & Culture",
    business: "Business",
    education: "Education",
    health: "Health & Wellness",
    hobbies: "Hobbies",
    local: "Local Community",
  }
  return categories[category] || category
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

function openModal(modal) {
  modal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeModal(modal) {
  modal.classList.remove("active")
  document.body.style.overflow = ""
}

function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === "success" ? "check-circle" : type === "error" ? "exclamation-circle" : "info-circle"}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `

  // Add to page
  document.body.appendChild(notification)

  // Show notification
  setTimeout(() => notification.classList.add("show"), 100)

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.classList.remove("show")
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification)
      }
    }, 300)
  }, 5000)

  // Close button
  notification.querySelector(".notification-close").addEventListener("click", () => {
    notification.classList.remove("show")
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification)
      }
    }, 300)
  })
}

// Initialize invitation count on page load
updateInvitationCount()
