 // GSAP Animations
        gsap.registerPlugin(ScrollTrigger);

        // Hero section animations
        gsap.to(".hero-content h1", {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 0.5
        });

        gsap.to(".hero-content h2", {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 0.8
        });

        gsap.to(".typing-container", {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 1.1
        });

        gsap.to(".btn", {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 1.4
        });

        gsap.to(".profile-image", {
            opacity: 1,
            scale: 1,
            duration: 1,
            delay: 0.8
        });

        // About section animation
        gsap.to(".about-content", {
            scrollTrigger: {
                trigger: ".about-content",
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            duration: 1
        });

        // Skills section animations
        gsap.utils.toArray(".skill-card").forEach(card => {
            gsap.to(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                },
                opacity: 1,
                y: 0,
                duration: 0.8
            });
        });

        // Projects section animations
        gsap.utils.toArray(".project-card").forEach(card => {
            gsap.to(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                },
                opacity: 1,
                y: 0,
                duration: 0.8
            });
        });

        // Contact section animations
        gsap.to(".contact-info", {
            scrollTrigger: {
                trigger: ".contact-info",
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            x: 0,
            duration: 1
        });

        gsap.to(".contact-form", {
            scrollTrigger: {
                trigger: ".contact-form",
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            x: 0,
            duration: 1
        });

        // Animate skill bars
        gsap.utils.toArray(".skill-progress").forEach(progress => {
            const width = progress.getAttribute("data-width");
            gsap.to(progress, {
                scrollTrigger: {
                    trigger: progress,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                },
                width: `${width}%`,
                duration: 1.5,
                ease: "power2.out"
            });
        });

        // Typing effect
        const typingText = document.querySelector(".typing-text");
        const phrases = [
            "React.js Developer",
            "Node.js Developer",
            "Express.js Developer",
            "MongoDB Expert",
            "Full Stack Developer"
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isEnd = false;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typingText.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentPhrase.length) {
                isEnd = true;
                isDeleting = true;
                setTimeout(type, 1500);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(type, 500);
            } else {
                const typeSpeed = isDeleting ? 50 : 100;
                setTimeout(type, typeSpeed);
            }
        }

        // Start typing effect after initial animations
        setTimeout(type, 2000);

        // Theme toggle
        const themeToggle = document.getElementById("themeToggle");
        const themeIcon = themeToggle.querySelector("i");
        
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");
            
            if (document.body.classList.contains("light-mode")) {
                themeIcon.classList.remove("fa-moon");
                themeIcon.classList.add("fa-sun");
            } else {
                themeIcon.classList.remove("fa-sun");
                themeIcon.classList.add("fa-moon");
            }
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            });
        });

        // Mobile menu toggle
        const mobileMenu = document.querySelector(".mobile-menu");
        const navLinks = document.querySelector(".nav-links");
        
        mobileMenu.addEventListener("click", () => {
            navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
        });

        // Replace the placeholder image with your actual photo
        // To use your own image, replace the src attribute in the img tag with the path to your image
        // For example: <img src="images/my-photo.jpg" alt="Shafqat Ullah" class="profile-pic">