// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Video player functionality
let isFullscreen = false
let isPlaying = false

const videoPlayer = document.getElementById("videoPlayer")
const playPauseBtn = document.getElementById("playPauseBtn")
const fullscreenBtn = document.getElementById("fullscreenBtn")
const playButton = document.getElementById("playButton")

// Play/Pause functionality
function togglePlayPause() {
  isPlaying = !isPlaying

  if (isPlaying) {
    playPauseBtn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><rect x="6" y="4" width="2" height="12"/><rect x="12" y="4" width="2" height="12"/></svg>'
    if (playButton) playButton.style.display = "none"
  } else {
    playPauseBtn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M6 4L14 10L6 16V4Z"/></svg>'
    if (playButton) playButton.style.display = "flex"
  }
}

// Fullscreen functionality
function toggleFullscreen() {
  if (!isFullscreen) {
    if (videoPlayer.requestFullscreen) {
      videoPlayer.requestFullscreen()
    } else if (videoPlayer.webkitRequestFullscreen) {
      videoPlayer.webkitRequestFullscreen()
    } else if (videoPlayer.msRequestFullscreen) {
      videoPlayer.msRequestFullscreen()
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen()
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen()
    }
  }
}

// Update fullscreen button icon
function updateFullscreenButton() {
  if (isFullscreen) {
    fullscreenBtn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M7 3V5H5V7H3V3H7ZM13 3H17V7H15V5H13V3ZM17 13V17H13V15H15V13H17ZM7 17H3V13H5V15H7V17Z"/></svg>'
  } else {
    fullscreenBtn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M3 3H7V5H5V7H3V3ZM13 3H17V7H15V5H13V3ZM17 13V17H13V15H15V13H17ZM7 17H3V13H5V15H7V17Z"/></svg>'
  }
}

// Event listeners
if (playPauseBtn) {
  playPauseBtn.addEventListener("click", togglePlayPause)
}

if (fullscreenBtn) {
  fullscreenBtn.addEventListener("click", toggleFullscreen)
}

if (playButton) {
  playButton.addEventListener("click", togglePlayPause)
}

// Listen for fullscreen changes
document.addEventListener("fullscreenchange", () => {
  isFullscreen = !!document.fullscreenElement
  updateFullscreenButton()
})

document.addEventListener("webkitfullscreenchange", () => {
  isFullscreen = !!document.webkitFullscreenElement
  updateFullscreenButton()
})

document.addEventListener("msfullscreenchange", () => {
  isFullscreen = !!document.msFullscreenElement
  updateFullscreenButton()
})

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    } else {
      entry.target.style.opacity = "0"
      entry.target.style.transform = "translateY(30px)"
    }
  })
}, observerOptions)

// Observe all sections for scroll animations
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".energy-savings, .sectors, .about, .benefits")
  sections.forEach((section) => {
    observer.observe(section)
  })

  // Animate stats on hover
  const statItems = document.querySelectorAll(".stat-item")
  statItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px) scale(1.05)"
    })

    item.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
    })
  })
})

// Header background on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.style.background = "rgba(0, 43, 92, 0.98)"
  } else {
    header.style.background = "rgba(0, 43, 92, 0.95)"
  }
})
