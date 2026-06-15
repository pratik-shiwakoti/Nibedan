// Creative Corner functionality
let creativeWorks = []
let filteredWorks = []
let currentCategory = "all"
let currentSort = "recent"

// Sample creative works data
const sampleCreativeWorks = [
  {
    id: 1,
    title: "Mountain Sunrise",
    author: "Raj Thapa",
    category: "photography",
    description:
      "Captured this breathtaking sunrise from Sarangkot, Pokhara. The golden light dancing on the Annapurna range was absolutely magical.",
    content: null,
    mediaUrl: "/mountain-sunrise-golden-hour-photography-nepal-him.png",
    mediaType: "image",
    likes: 45,
    comments: [
      {
        id: 1,
        author: "Maya Gurung",
        time: "2 hours ago",
        text: "Absolutely stunning! The colors are incredible. What camera did you use?",
      },
      {
        id: 2,
        author: "Priya Sharma",
        time: "1 day ago",
        text: "This makes me want to visit Pokhara again. Beautiful capture!",
      },
    ],
    views: 234,
    shares: 12,
    createdAt: "2024-12-10T06:30:00Z",
    featured: true,
    liked: false,
  },
  {
    id: 2,
    title: "Digital Nepal",
    author: "Maya Gurung",
    category: "poetry",
    description: "A poem about Nepal's journey into the digital age, blending tradition with technology.",
    content: `In valleys where ancient temples stand,
WiFi signals now cross the land.
From prayer wheels to mobile screens,
Nepal embraces digital dreams.

The mountains watch as fiber flows,
Through villages where tradition grows.
Old wisdom meets the modern way,
In this digital Nepal today.

Farmers check weather on their phone,
Students learn from home alone.
Yet still the festivals remain,
Technology and culture's gain.

From Kathmandu to rural hills,
Connection bridges, progress fills.
Nepal's heart beats strong and true,
In this world both old and new.`,
    mediaUrl: null,
    mediaType: "text",
    likes: 32,
    comments: [
      {
        id: 1,
        author: "Bikash Shrestha",
        time: "3 hours ago",
        text: "Beautiful verses! You've captured the essence of modern Nepal perfectly.",
      },
    ],
    views: 156,
    shares: 8,
    createdAt: "2024-12-09T14:20:00Z",
    featured: false,
    liked: true,
  },
  {
    id: 3,
    title: "Traditional Melody",
    author: "Suresh Maharjan",
    category: "music",
    description: "A fusion of traditional Nepali folk music with modern instruments. Recorded in my home studio.",
    content: null,
    mediaUrl: "/traditional-nepali-music-instruments-sarangi-tabla.png",
    mediaType: "audio",
    likes: 28,
    comments: [
      {
        id: 1,
        author: "Anita Karki",
        time: "5 hours ago",
        text: "This is so soothing! Love how you've blended traditional and modern elements.",
      },
    ],
    views: 89,
    shares: 15,
    createdAt: "2024-12-08T19:45:00Z",
    featured: false,
    liked: false,
  },
  {
    id: 4,
    title: "The Tea Seller's Dream",
    author: "Priya Sharma",
    category: "story",
    description: "A short story about an elderly tea seller in Thamel who dreams of traveling the world.",
    content: `Dil Bahadur had been selling tea at the same corner in Thamel for thirty-seven years. Every morning at 5 AM, he would set up his small wooden cart, light the kerosene stove, and begin brewing the first batch of milk tea that would sustain him through the day.

Tourists from around the world would stop by his cart. Germans with their precise questions about ingredients, Japanese travelers who bowed politely before ordering, Americans who always seemed in a hurry, and backpackers from Australia who would sit on the plastic stools and chat for hours.

Through these conversations, Dil Bahadur had learned fragments of languages, heard stories of distant lands, and collected postcards that customers sometimes left behind. His small room above the tea shop was decorated with these postcards – the Eiffel Tower, the Great Wall of China, the beaches of Thailand.

"One day," he would tell his regular customers, "I will close this cart and see these places myself." They would smile and nod, thinking it was just the dream of an old man.

But Dil Bahadur had been saving every rupee he could. In a small tin box under his bed, he had collected enough money for a plane ticket. At sixty-two, he was finally ready to see the world that had been coming to him, one cup of tea at a time.

The next morning, there was a sign on his cart: "Gone traveling. Back in six months. Keep dreaming." And for the first time in thirty-seven years, the corner in Thamel was quiet at 5 AM.`,
    mediaUrl: null,
    mediaType: "text",
    likes: 67,
    comments: [
      {
        id: 1,
        author: "Raj Thapa",
        time: "1 day ago",
        text: "This brought tears to my eyes. Such a beautiful story about following your dreams!",
      },
      {
        id: 2,
        author: "Maya Gurung",
        time: "2 days ago",
        text: "I think I know this tea seller! Is this based on a real person?",
      },
    ],
    views: 312,
    shares: 23,
    createdAt: "2024-12-07T11:15:00Z",
    featured: true,
    liked: false,
  },
  {
    id: 5,
    title: "Abstract Emotions",
    author: "Bikash Shrestha",
    category: "art",
    description: "An abstract painting exploring the complexity of human emotions through color and form.",
    content: null,
    mediaUrl: "/abstract-painting-colorful-emotions-art-canvas.png",
    mediaType: "image",
    likes: 19,
    comments: [],
    views: 78,
    shares: 4,
    createdAt: "2024-12-06T16:30:00Z",
    featured: false,
    liked: false,
  },
  {
    id: 6,
    title: "Monsoon Memories",
    author: "Anita Karki",
    category: "poetry",
    description: "Nostalgic verses about childhood memories during monsoon season in Nepal.",
    content: `The clouds gather dark and heavy,
Like grandmother's woolen shawl.
Rain drums on the tin roof,
A rhythm I recall.

Paper boats in muddy streams,
Children's laughter in the air.
Petrichor and momo steam,
Monsoon magic everywhere.

Lightning splits the purple sky,
Thunder rolls across the hills.
In this dance of earth and sky,
My childhood heart still thrills.

Puddles mirror cloudy dreams,
Frogs sing their ancient song.
In these monsoon memories,
I know where I belong.`,
    mediaUrl: null,
    mediaType: "text",
    likes: 41,
    comments: [
      {
        id: 1,
        author: "Suresh Maharjan",
        time: "6 hours ago",
        text: "This takes me back to my childhood in the village. Beautiful imagery!",
      },
    ],
    views: 167,
    shares: 9,
    createdAt: "2024-12-05T09:20:00Z",
    featured: false,
    liked: true,
  },
]

// Initialize creative corner
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("creative.html")) {
    initializeCreativePage()
  }
})

function initializeCreativePage() {
  creativeWorks = [...sampleCreativeWorks]
  filteredWorks = [...creativeWorks]

  setupCreativeEventListeners()
  renderCreativeWorks()

  // Initialize language and theme
  const initializeLanguage = () => {
    // Language initialization code here
  }

  const initializeTheme = () => {
    // Theme initialization code here
  }

  if (typeof initializeLanguage === "function") initializeLanguage()
  if (typeof initializeTheme === "function") initializeTheme()
}

function setupCreativeEventListeners() {
  // Category filter buttons
  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".category-btn").forEach((b) => b.classList.remove("active"))
      this.classList.add("active")
      currentCategory = this.getAttribute("data-category")
      applyFilters()
    })
  })

  // Sort filter
  document.getElementById("sort-filter").addEventListener("change", function () {
    currentSort = this.value
    applyFilters()
  })

  // Search
  document.getElementById("creative-search").addEventListener("input", () => {
    applyFilters()
  })

  // Upload modal
  document.getElementById("upload-creative-btn").addEventListener("click", openUploadModal)
  document.getElementById("close-upload-modal").addEventListener("click", closeUploadModal)
  document.getElementById("cancel-upload").addEventListener("click", closeUploadModal)
  document.getElementById("close-details-modal").addEventListener("click", closeDetailsModal)

  // Form submission
  document.getElementById("creative-form").addEventListener("submit", handleCreativeSubmission)

  // Category change in form
  document.getElementById("creative-category").addEventListener("change", handleCategoryChange)

  // File upload
  document.getElementById("creative-file").addEventListener("change", handleFileUpload)

  // Load more
  document.getElementById("load-more-creative").addEventListener("click", loadMoreCreative)

  // Close modals on overlay click
  document.getElementById("upload-creative-modal").addEventListener("click", (e) => {
    if (e.target.id === "upload-creative-modal") {
      closeUploadModal()
    }
  })

  document.getElementById("creative-details-modal").addEventListener("click", (e) => {
    if (e.target.id === "creative-details-modal") {
      closeDetailsModal()
    }
  })
}

function applyFilters() {
  const searchTerm = document.getElementById("creative-search").value.toLowerCase()

  filteredWorks = creativeWorks.filter((work) => {
    const categoryMatch = currentCategory === "all" || work.category === currentCategory
    const searchMatch =
      searchTerm === "" ||
      work.title.toLowerCase().includes(searchTerm) ||
      work.description.toLowerCase().includes(searchTerm) ||
      work.author.toLowerCase().includes(searchTerm)

    return categoryMatch && searchMatch
  })

  // Apply sorting
  filteredWorks.sort((a, b) => {
    switch (currentSort) {
      case "popular":
        return b.likes + b.views + b.shares - (a.likes + a.views + a.shares)
      case "liked":
        return b.likes - a.likes
      case "commented":
        return b.comments.length - a.comments.length
      case "recent":
      default:
        return new Date(b.createdAt) - new Date(a.createdAt)
    }
  })

  renderCreativeWorks()
}

function renderCreativeWorks() {
  const creativeGrid = document.getElementById("creative-grid")

  if (filteredWorks.length === 0) {
    creativeGrid.innerHTML = `
      <div class="no-creative-works">
        <i class="fas fa-palette"></i>
        <h3>No creative works found</h3>
        <p>Try adjusting your filters or be the first to share your creativity!</p>
      </div>
    `
    return
  }

  creativeGrid.innerHTML = filteredWorks.map((work) => createCreativeCard(work)).join("")

  // Add event listeners to cards
  document.querySelectorAll(".creative-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (!e.target.closest(".creative-actions")) {
        const workId = Number.parseInt(card.dataset.workId)
        openDetailsModal(workId)
      }
    })
  })

  // Add event listeners to action buttons
  document.querySelectorAll(".stat-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation()
      const workId = Number.parseInt(btn.dataset.workId)
      const action = btn.dataset.action

      if (action === "like") {
        toggleLike(workId)
      }
    })
  })

  document.querySelectorAll(".share-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation()
      const workId = Number.parseInt(btn.dataset.workId)
      shareCreativeWork(workId)
    })
  })
}

function createCreativeCard(work) {
  const timeAgo = getTimeAgo(work.createdAt)

  let mediaContent = ""
  if (work.mediaType === "image") {
    mediaContent = `<img src="${work.mediaUrl}" alt="${work.title}" onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\\'fas fa-image media-icon\\'></i>'">`
  } else if (work.mediaType === "audio") {
    mediaContent = `<audio controls><source src="${work.mediaUrl}" type="audio/mpeg">Your browser does not support the audio element.</audio>`
  } else if (work.mediaType === "text") {
    const preview = work.content.substring(0, 200) + (work.content.length > 200 ? "..." : "")
    mediaContent = `<div class="text-preview">${preview}</div>`
  }

  return `
    <div class="creative-card" data-work-id="${work.id}">
      <div class="creative-media">
        ${mediaContent}
        <div class="creative-category-badge">${work.category}</div>
      </div>
      
      <div class="creative-content">
        <h3 class="creative-title">${work.title}</h3>
        <div class="creative-author">by ${work.author}</div>
        <p class="creative-description">${work.description}</p>
        
        <div class="creative-meta">
          <div class="creative-meta-item">
            <i class="fas fa-eye"></i>
            <span>${work.views}</span>
          </div>
          <div class="creative-meta-item">
            <i class="fas fa-clock"></i>
            <span>${timeAgo}</span>
          </div>
          ${work.featured ? '<div class="creative-meta-item"><i class="fas fa-star" style="color: var(--secondary-orange);"></i><span>Featured</span></div>' : ""}
        </div>
        
        <div class="creative-actions">
          <div class="creative-stats">
            <button class="stat-btn ${work.liked ? "liked" : ""}" data-work-id="${work.id}" data-action="like">
              <i class="fas fa-heart"></i>
              <span>${work.likes}</span>
            </button>
            <button class="stat-btn" data-work-id="${work.id}" data-action="comment">
              <i class="fas fa-comment"></i>
              <span>${work.comments.length}</span>
            </button>
          </div>
          <button class="share-btn" data-work-id="${work.id}">
            <i class="fas fa-share"></i>
          </button>
        </div>
      </div>
    </div>
  `
}

function toggleLike(workId) {
  const work = creativeWorks.find((w) => w.id === workId)
  if (work) {
    work.liked = !work.liked
    if (work.liked) {
      work.likes++
    } else {
      work.likes--
    }

    // Update filtered works as well
    const filteredWork = filteredWorks.find((w) => w.id === workId)
    if (filteredWork) {
      filteredWork.liked = work.liked
      filteredWork.likes = work.likes
    }

    renderCreativeWorks()

    const message = work.liked ? "Added to favorites!" : "Removed from favorites"
    showNotification(message, work.liked ? "success" : "info")
  }
}

function shareCreativeWork(workId) {
  const work = creativeWorks.find((w) => w.id === workId)
  if (work) {
    work.shares++

    if (navigator.share) {
      navigator.share({
        title: work.title,
        text: work.description,
        url: window.location.href,
      })
    } else {
      const shareText = `Check out "${work.title}" by ${work.author}\n${work.description}\n${window.location.href}`
      navigator.clipboard.writeText(shareText).then(() => {
        showNotification("Link copied to clipboard!", "success")
      })
    }
  }
}

function openDetailsModal(workId) {
  const work = creativeWorks.find((w) => w.id === workId)
  if (!work) return

  // Increment view count
  work.views++

  const modal = document.getElementById("creative-details-modal")
  const modalTitle = document.getElementById("modal-creative-title")
  const modalContent = document.getElementById("creative-details-content")

  modalTitle.textContent = work.title
  modalContent.innerHTML = createDetailsContent(work)

  modal.classList.add("active")

  setupDetailsListeners(work)
}

function createDetailsContent(work) {
  const timeAgo = getTimeAgo(work.createdAt)

  let mediaContent = ""
  if (work.mediaType === "image") {
    mediaContent = `<img src="${work.mediaUrl}" alt="${work.title}" onerror="this.style.display='none'">`
  } else if (work.mediaType === "audio") {
    mediaContent = `<audio controls><source src="${work.mediaUrl}" type="audio/mpeg">Your browser does not support the audio element.</audio>`
  } else if (work.mediaType === "text") {
    mediaContent = `<i class="fas fa-feather-alt media-icon"></i>`
  }

  return `
    <div class="creative-details-header">
      <div class="creative-details-media">
        ${mediaContent}
      </div>
      <div class="creative-details-info">
        <h3>${work.title}</h3>
        <div class="creative-details-author">by ${work.author}</div>
        <div class="creative-details-meta">
          <div class="creative-meta-item">
            <i class="fas fa-tag"></i>
            <span>${work.category}</span>
          </div>
          <div class="creative-meta-item">
            <i class="fas fa-eye"></i>
            <span>${work.views} views</span>
          </div>
          <div class="creative-meta-item">
            <i class="fas fa-clock"></i>
            <span>${timeAgo}</span>
          </div>
          ${work.featured ? '<div class="creative-meta-item"><i class="fas fa-star" style="color: var(--secondary-orange);"></i><span>Featured Work</span></div>' : ""}
        </div>
      </div>
    </div>
    
    <div class="creative-details-description">
      <h4>About this work</h4>
      <p>${work.description}</p>
    </div>
    
    ${
      work.content
        ? `
      <div class="creative-text-content">
        ${work.content}
      </div>
    `
        : ""
    }
    
    <div class="creative-details-actions">
      <button class="btn ${work.liked ? "btn-secondary" : "btn-primary"}" id="modal-like-btn" data-work-id="${work.id}">
        <i class="fas fa-heart"></i>
        ${work.liked ? "Liked" : "Like"} (${work.likes})
      </button>
      <button class="btn btn-secondary" id="modal-share-btn" data-work-id="${work.id}">
        <i class="fas fa-share"></i>
        Share (${work.shares})
      </button>
    </div>
    
    <div class="comments-section">
      <h4>Comments (${work.comments.length})</h4>
      <div class="comment-form">
        <input type="text" id="comment-input" placeholder="Leave a comment...">
        <button type="button" id="add-comment-btn">Post</button>
      </div>
      <div class="comments-list" id="comments-list">
        ${work.comments.map((comment) => createCommentHTML(comment)).join("")}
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

function setupDetailsListeners(work) {
  // Like button
  const likeBtn = document.getElementById("modal-like-btn")
  if (likeBtn) {
    likeBtn.addEventListener("click", () => {
      toggleLike(work.id)
      setTimeout(() => openDetailsModal(work.id), 100)
    })
  }

  // Share button
  const shareBtn = document.getElementById("modal-share-btn")
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      shareCreativeWork(work.id)
    })
  }

  // Add comment
  const addCommentBtn = document.getElementById("add-comment-btn")
  const commentInput = document.getElementById("comment-input")
  if (addCommentBtn && commentInput) {
    addCommentBtn.addEventListener("click", () => {
      addComment(work.id, commentInput.value)
    })

    commentInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        addComment(work.id, commentInput.value)
      }
    })
  }
}

function addComment(workId, commentText) {
  if (!commentText.trim()) return

  const work = creativeWorks.find((w) => w.id === workId)
  if (work) {
    const newComment = {
      id: work.comments.length + 1,
      author: "You",
      time: "Just now",
      text: commentText.trim(),
    }

    work.comments.unshift(newComment)

    const commentsList = document.getElementById("comments-list")
    const commentInput = document.getElementById("comment-input")

    if (commentsList) {
      commentsList.innerHTML = work.comments.map((comment) => createCommentHTML(comment)).join("")
    }

    if (commentInput) {
      commentInput.value = ""
    }

    showNotification("Comment added successfully!", "success")
  }
}

function closeDetailsModal() {
  document.getElementById("creative-details-modal").classList.remove("active")
}

function openUploadModal() {
  document.getElementById("upload-creative-modal").classList.add("active")
}

function closeUploadModal() {
  document.getElementById("upload-creative-modal").classList.remove("active")
  document.getElementById("creative-form").reset()
  document.getElementById("file-preview").classList.remove("active")
  document.querySelectorAll(".content-section").forEach((section) => {
    section.classList.remove("active")
  })
}

function handleCategoryChange() {
  const category = document.getElementById("creative-category").value
  const textSection = document.getElementById("text-content-section")
  const fileSection = document.getElementById("file-content-section")

  // Hide all sections first
  document.querySelectorAll(".content-section").forEach((section) => {
    section.classList.remove("active")
  })

  // Show appropriate section based on category
  if (category === "poetry" || category === "story") {
    textSection.classList.add("active")
    document.getElementById("creative-text-content").required = true
    document.getElementById("creative-file").required = false
  } else if (category === "music" || category === "art" || category === "photography") {
    fileSection.classList.add("active")
    document.getElementById("creative-text-content").required = false
    document.getElementById("creative-file").required = true

    // Update file accept types based on category
    const fileInput = document.getElementById("creative-file")
    if (category === "music") {
      fileInput.accept = "audio/*"
    } else {
      fileInput.accept = "image/*"
    }
  }
}

function handleFileUpload(e) {
  const file = e.target.files[0]
  if (!file) return

  const preview = document.getElementById("file-preview")
  const isImage = file.type.startsWith("image/")
  const isAudio = file.type.startsWith("audio/")

  if (isImage) {
    const reader = new FileReader()
    reader.onload = (e) => {
      preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`
      preview.classList.add("active")
    }
    reader.readAsDataURL(file)
  } else if (isAudio) {
    const reader = new FileReader()
    reader.onload = (e) => {
      preview.innerHTML = `
        <div class="file-info">
          <i class="fas fa-music"></i>
          <div class="file-details">
            <h4>${file.name}</h4>
            <p>Size: ${(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        </div>
        <audio controls><source src="${e.target.result}" type="${file.type}"></audio>
      `
      preview.classList.add("active")
    }
    reader.readAsDataURL(file)
  }
}

function handleCreativeSubmission(e) {
  e.preventDefault()

  const category = document.getElementById("creative-category").value
  const title = document.getElementById("creative-title").value
  const description = document.getElementById("creative-description").value
  const textContent = document.getElementById("creative-text-content").value
  const file = document.getElementById("creative-file").files[0]
  const featured = document.getElementById("creative-featured").checked

  let mediaType = "text"
  let mediaUrl = null
  let content = null

  if (category === "poetry" || category === "story") {
    mediaType = "text"
    content = textContent
  } else if (file) {
    if (file.type.startsWith("image/")) {
      mediaType = "image"
      mediaUrl = URL.createObjectURL(file)
    } else if (file.type.startsWith("audio/")) {
      mediaType = "audio"
      mediaUrl = URL.createObjectURL(file)
    }
  }

  const newWork = {
    id: creativeWorks.length + 1,
    title,
    author: "You",
    category,
    description,
    content,
    mediaUrl,
    mediaType,
    likes: 0,
    comments: [],
    views: 0,
    shares: 0,
    createdAt: new Date().toISOString(),
    featured,
    liked: false,
  }

  creativeWorks.unshift(newWork)
  filteredWorks = [...creativeWorks]

  closeUploadModal()
  renderCreativeWorks()

  showNotification("Creative work shared successfully!", "success")
}

function loadMoreCreative() {
  showNotification("All creative works loaded!", "info")
}

function getTimeAgo(dateString) {
  const now = new Date()
  const date = new Date(dateString)
  const diffInSeconds = Math.floor((now - date) / 1000)

  if (diffInSeconds < 60) return "Just now"
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`
  if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} months ago`
  return `${Math.floor(diffInSeconds / 31536000)} years ago`
}

function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.textContent = message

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

  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification)
      }
    }, 300)
  }, 3000)
}
