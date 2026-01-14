document.addEventListener('DOMContentLoaded', () => {
    
    // ========== LIVE BADGE CONTROL ==========
    const hackathonStart = new Date('2026-01-14T08:00:00');
    const hackathonEnd = new Date('2026-01-15T23:59:59');
    
    function updateLiveBadge() {
        const now = new Date();
        const liveBadge = document.getElementById('live-badge');
        
        if (liveBadge) {
            if (now >= hackathonStart && now <= hackathonEnd) {
                // Hackathon en cours - afficher le badge
                liveBadge.style.display = 'flex';
            } else {
                // Avant ou après le hackathon - cacher le badge
                liveBadge.style.display = 'none';
            }
        }
    }
    
    // Vérifier au chargement et toutes les minutes
    updateLiveBadge();
    setInterval(updateLiveBadge, 60000);

    // ========== COUNTDOWN TIMER WITH FLIP ANIMATION ==========
    const deadline = new Date('2026-01-14T08:00:00'); 

    function updateTimer() {
        const currentTime = new Date();
        const diff = deadline - currentTime;

        if (diff <= 0) {
            document.getElementById('countdown').innerHTML = "<div style='font-size: 2rem; font-weight: 800; background: linear-gradient(135deg, #6366f1, #a855f7); -webkit-background-clip: text; background-clip: text; color: transparent;'>C'est parti ! 🚀</div>";
            return;
        }

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        updateTimeBox('hours', hours);
        updateTimeBox('minutes', minutes);
        updateTimeBox('seconds', seconds);
    }

    function updateTimeBox(id, newValue) {
        const element = document.getElementById(id);
        if (!element) return;
        
        const currentValue = parseInt(element.innerText) || 0;
        
        if (currentValue !== newValue) {
            element.style.transform = 'rotateX(90deg)';
            element.style.opacity = '0';
            
            setTimeout(() => {
                element.innerText = newValue < 10 ? '0' + newValue : newValue;
                element.style.transform = 'rotateX(0deg)';
                element.style.opacity = '1';
            }, 200);
        }
    }

    setInterval(updateTimer, 1000);
    updateTimer();

    // Add transition styles to time elements
    ['hours', 'minutes', 'seconds'].forEach(id => {
        const elem = document.getElementById(id);
        if (elem) {
            elem.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        }
    });

    // ========== SCROLL REVEAL ANIMATIONS ==========
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe cards and timeline items
    document.querySelectorAll('.card, .subject-card, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    // Add staggered animation delays
    document.querySelectorAll('.info-grid .card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    document.querySelectorAll('.subject-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
    });

    // Visible class styling
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(styleSheet);

    // ========== NAVBAR SCROLL EFFECT ==========
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ========== 3D TILT EFFECT ON SUBJECT CARDS ==========
    const subjectCards = document.querySelectorAll('.subject-card');

    subjectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
            
            // Spotlight effect
            const percentX = (x / rect.width) * 100;
            const percentY = (y / rect.height) * 100;
            card.style.setProperty('--mouse-x', `${percentX}%`);
            card.style.setProperty('--mouse-y', `${percentY}%`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ========== SMOOTH PARALLAX BACKGROUND ==========
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const background = document.querySelector('.background-globale');
        if (background) {
            background.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // ========== TECH TAGS ANIMATION ON HOVER ==========
    document.querySelectorAll('.tech-tags span').forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'tagPulse 0.6s ease';
            }, 10);
        });
    });

    // Add tag pulse animation
    const tagAnimation = document.createElement("style");
    tagAnimation.innerText = `
        @keyframes tagPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.15); }
        }
    `;
    document.head.appendChild(tagAnimation);

    // ========== TIMELINE PROGRESS INDICATOR ==========
    const timeline = document.querySelector('.timeline');
    if (timeline) {
        const progressLine = document.createElement('div');
        progressLine.style.cssText = `
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            width: 3px;
            height: 0;
            background: linear-gradient(180deg, #6366f1, #a855f7, #06b6d4);
            box-shadow: 0 0 20px rgba(99, 102, 241, 0.8);
            top: 0;
            transition: height 0.3s ease;
        `;
        timeline.appendChild(progressLine);

        const updateTimelineProgress = () => {
            const timelineRect = timeline.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            
            if (timelineRect.top < viewportHeight && timelineRect.bottom > 0) {
                const visibleHeight = Math.min(viewportHeight - timelineRect.top, timeline.offsetHeight);
                const percentage = Math.max(0, Math.min(100, (visibleHeight / timeline.offsetHeight) * 100));
                progressLine.style.height = `${percentage}%`;
            }
        };

        window.addEventListener('scroll', updateTimelineProgress);
        updateTimelineProgress();
    }

    // ========== FORM ENHANCEMENTS ==========
    const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateX(5px)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateX(0)';
        });
    });

    // ========== BUTTON RIPPLE EFFECT ==========
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                transform: scale(0);
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    const rippleStyle = document.createElement("style");
    rippleStyle.innerText = `
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // ========== GRADIENT TEXT ANIMATION ==========
    const gradientText = document.querySelector('.gradient-text');
    if (gradientText) {
        gradientText.setAttribute('data-text', gradientText.textContent);
    }

    // ========== PAGE LOAD ANIMATION ==========
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    // ========== ICON FLOAT ANIMATION ON HOVER ==========
    document.querySelectorAll('.subject-card .icon').forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'iconBounce 0.6s ease';
            }, 10);
        });
    });

    const iconBounce = document.createElement("style");
    iconBounce.innerText = `
        @keyframes iconBounce {
            0%, 100% { transform: translateY(0); }
            25% { transform: translateY(-15px); }
            50% { transform: translateY(-5px); }
            75% { transform: translateY(-10px); }
        }
    `;
    document.head.appendChild(iconBounce);

});

// ========== TEAM MEMBER MANAGEMENT ==========
let memberCountFormSubmit = 3;
const maxMembersFormSubmit = 6;

function addMemberFormSubmit() {
    if (memberCountFormSubmit >= maxMembersFormSubmit) {
        showNotification(`Vous ne pouvez pas ajouter plus de ${maxMembersFormSubmit} membres.`, 'warning');
        return;
    }

    memberCountFormSubmit++;
    const container = document.getElementById('members-container');
    
    const memberDiv = document.createElement('div');
    memberDiv.className = 'member-group';
    memberDiv.style.opacity = '0';
    memberDiv.style.transform = 'translateY(20px)';
    memberDiv.innerHTML = `
        <h4>Membre ${memberCountFormSubmit}</h4>
        <div class="form-row">
            <input type="text" name="Membre_${memberCountFormSubmit}_Prenom" placeholder="Prénom">
            <input type="text" name="Membre_${memberCountFormSubmit}_Nom" placeholder="Nom">
        </div>
        <input type="email" name="Membre_${memberCountFormSubmit}_Email" placeholder="Email">
    `;
    
    container.appendChild(memberDiv);
    
    // Animate in
    setTimeout(() => {
        memberDiv.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        memberDiv.style.opacity = '1';
        memberDiv.style.transform = 'translateY(0)';
    }, 10);
    
    // Show remove button
    document.getElementById('remove-member-btn').style.display = 'inline-block';
    
    // Hide add button if max reached
    if (memberCountFormSubmit >= maxMembersFormSubmit) {
        document.getElementById('add-member-btn').style.display = 'none';
    }
}

function removeMemberFormSubmit() {
    if (memberCountFormSubmit <= 3) {
        showNotification('Vous devez avoir au moins 2-3 membres dans l\'équipe.', 'warning');
        return;
    }

    const container = document.getElementById('members-container');
    const lastMember = container.lastChild;
    
    // Animate out
    lastMember.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    lastMember.style.opacity = '0';
    lastMember.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        container.removeChild(lastMember);
    }, 300);
    
    memberCountFormSubmit--;
    
    // Hide remove button if at minimum
    if (memberCountFormSubmit <= 3) {
        document.getElementById('remove-member-btn').style.display = 'none';
    }
    
    // Show add button again
    document.getElementById('add-member-btn').style.display = 'inline-block';
}

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'warning' ? 'linear-gradient(135deg, #f59e0b, #ef4444)' : 'linear-gradient(135deg, #6366f1, #a855f7)'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        transform: translateX(400px);
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}
