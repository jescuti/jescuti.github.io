// Plays the header and footer water, and the portfolio videos, only while they're on screen.
// Videos marked preload="none" don't download until the visitor gets close to them.
const waterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // If the browser blocks autoplay, the still poster image stays up instead
            entry.target.play().catch(() => {})
        } else {
            entry.target.pause()
        }
    })
}, { rootMargin: "300px" })

document.querySelectorAll(".home-water, .footer-caustics video, .wrap video").forEach((video) => waterObserver.observe(video))
