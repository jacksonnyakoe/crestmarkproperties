/* Crestmark Real Estate Website JavaScript */

console.log('Crestmark JS loaded');

// DOM Elements
const header = document.querySelector('.header');
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
const mobileOverlay = document.querySelector('.mobile-overlay');

// Header Scroll Effect
function handleScroll() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleScroll);
handleScroll(); // Check initial state

// Mobile Menu Toggle
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking overlay
mobileOverlay.addEventListener('click', () => {
    mobileToggle.classList.remove('active');
    navLinks.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .service-card, .property-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Property Search Functionality
const searchForm = document.querySelector('.search-form');
if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(searchForm);
        const searchParams = new URLSearchParams();
        
        for (const [key, value] of formData.entries()) {
            if (value) {
                searchParams.append(key, value);
            }
        }
        
        // In a real application, this would filter properties via API
        console.log('Search params:', Object.fromEntries(searchParams));
        
        // Show notification
        showNotification('Searching for properties...', 'success');
    });
}

// Contact Form Handling
const contactForm = document.querySelector('.contact-form, #contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());
        
        // Basic validation
        let isValid = true;
        const requiredFields = ['name', 'email', 'phone', 'message'];
        
        requiredFields.forEach(field => {
            const input = contactForm.querySelector(`[name="${field}"]`);
            if (!data[field] || !data[field].trim()) {
                isValid = false;
                input.style.borderColor = '#dc3545';
            } else {
                input.style.borderColor = '#dee2e6';
            }
        });
        
        // Email validation
        const emailInput = contactForm.querySelector('[name="email"]');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            isValid = false;
            emailInput.style.borderColor = '#dc3545';
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        if (isValid) {
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showNotification('Thank you! Your message has been sent successfully.', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }
    });
}

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        font-family: 'Segoe UI', sans-serif;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.25rem;
                cursor: pointer;
                padding: 0;
                line-height: 1;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Property Card Hover Effects
document.querySelectorAll('.property-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.querySelector('.property-image').style.transform = 'scale(1.05)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.querySelector('.property-image').style.transform = 'scale(1)';
    });
});

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Initialize stats animation when in view
const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    const target = parseInt(counter.textContent);
                    if (!isNaN(target)) {
                        animateCounter(counter, target);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// Tab Functionality for Services (if needed)
document.querySelectorAll('.services-tabs').forEach(tabsContainer => {
    const tabs = tabsContainer.querySelectorAll('.tab-btn');
    const contents = tabsContainer.querySelectorAll('.tab-content');
    
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            contents[index].classList.add('active');
        });
    });
});

// Image Lazy Loading
document.querySelectorAll('img[data-src]').forEach(img => {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    imageObserver.observe(img);
});

// Initialize AOS-like animations
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for entrance animations
    document.body.classList.add('loaded');
    
    // Stagger animation for grid items
    document.querySelectorAll('.features-grid, .services-grid, .properties-grid').forEach(grid => {
        const items = grid.children;
        Array.from(items).forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
        });
    });
});

// Newsletter Form (if present)
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            newsletterForm.reset();
        } else {
            showNotification('Please enter a valid email address', 'error');
        }
    });
}

// Print functionality for property pages
function printPage() {
    window.print();
}

// Export for use in other scripts
window.CrestmarkRE = {
    showNotification,
    printPage
};

// Request Property Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Modal elements
    const requestPropertyBtn = document.getElementById('requestPropertyBtn');
    const createListingBtn = document.getElementById('createListingBtn');
    const requestPropertyModal = document.getElementById('requestPropertyModal');
    const closeModalBtn = document.getElementById('closeModal');
    const form = document.getElementById('requestPropertyForm');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    
    // CTA section buttons (Can't Find What You're Looking For?)
    const requestPropertyBtnCta = document.getElementById('requestPropertyBtnCta');
    const createListingBtnCta = document.getElementById('createListingBtnCta');
    
    // Form state
    let currentStep = 1;
    const totalSteps = 10;
    let selectedLocations = [];
    
    // Open modal on button click
    if (requestPropertyBtn) {
        requestPropertyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            lastActiveElement = document.activeElement;
            requestPropertyModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            trapFocus(requestPropertyModal);
            resetForm();
        });
    }
    
    // Create Listing - Open Create Listing Modal
    if (createListingBtn) {
        createListingBtn.addEventListener('click', function(e) {
            e.preventDefault();
            lastActiveElement = document.activeElement;
            const createListingModal = document.getElementById('createListingModal');
            if (createListingModal) {
                createListingModal.classList.add('active');
                document.body.style.overflow = 'hidden';
                trapFocus(createListingModal);
                // Reset the form
                const createListingForm = document.getElementById('createListingForm');
                if (createListingForm) {
                    createListingForm.reset();
                }
                // Clear image previews
                const imagePreviewContainer = document.getElementById('imagePreviewContainer');
                if (imagePreviewContainer) {
                    imagePreviewContainer.innerHTML = '';
                }
                uploadedImages = [];
            }
        });
    }
    
    // CTA section buttons - Can't Find What You're Looking For?
    if (requestPropertyBtnCta) {
        requestPropertyBtnCta.addEventListener('click', function(e) {
            e.preventDefault();
            lastActiveElement = document.activeElement;
            requestPropertyModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            trapFocus(requestPropertyModal);
            resetForm();
        });
    }
    
    if (createListingBtnCta) {
        createListingBtnCta.addEventListener('click', function(e) {
            e.preventDefault();
            lastActiveElement = document.activeElement;
            const createListingModal = document.getElementById('createListingModal');
            if (createListingModal) {
                createListingModal.classList.add('active');
                document.body.style.overflow = 'hidden';
                trapFocus(createListingModal);
                // Reset the form
                const createListingForm = document.getElementById('createListingForm');
                if (createListingForm) {
                    createListingForm.reset();
                }
                // Clear image previews
                const imagePreviewContainer = document.getElementById('imagePreviewContainer');
                if (imagePreviewContainer) {
                    imagePreviewContainer.innerHTML = '';
                }
                uploadedImages = [];
            }
        });
    }
    
    // Close modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            requestPropertyModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close modal on overlay click
    if (requestPropertyModal) {
        requestPropertyModal.addEventListener('click', function(e) {
            if (e.target === requestPropertyModal) {
                requestPropertyModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Reset form
    function resetForm() {
        currentStep = 1;
        selectedLocations = [];
        updateStep();
        form.reset();
        document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
        document.querySelectorAll('.location-btn').forEach(btn => btn.classList.remove('selected'));
        document.getElementById('locations').value = '';
    }
    
    // Update step display
    function updateStep() {
        // Hide all steps
        document.querySelectorAll('.form-step').forEach(step => step.classList.remove('active'));
        
        // Show current step
        const currentStepEl = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        if (currentStepEl) {
            currentStepEl.classList.add('active');
        }
        
        // Update progress bar
        const progress = (currentStep / totalSteps) * 100;
        progressBar.style.width = progress + '%';
        
        // Update navigation buttons
        prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-block';
        
        if (currentStep === totalSteps) {
            nextBtn.style.display = 'none';
        } else {
            nextBtn.style.display = 'inline-block';
            nextBtn.textContent = 'Next';
        }
        
        // Update bedroom question based on property type
        if (currentStep === 6) {
            const propertyType = document.getElementById('propertyType').value;
            const houseType = document.getElementById('houseType').value;
            const bedroomsQuestion = document.getElementById('bedroomsQuestion');
            
            if (houseType && (houseType === 'Townhouse' || houseType === 'Villa')) {
                bedroomsQuestion.textContent = `How many Bedrooms should your ideal ${houseType} have?`;
            } else if (propertyType) {
                bedroomsQuestion.textContent = `How many Bedrooms should your ideal ${propertyType} have?`;
            } else {
                bedroomsQuestion.textContent = 'How many Bedrooms should your ideal property have?';
            }
        }
    }
    
    // Check if current step is valid
    function isStepValid() {
        const currentStepEl = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        const hiddenInput = currentStepEl ? currentStepEl.querySelector('input[type="hidden"]') : null;
        const textInput = currentStepEl ? currentStepEl.querySelector('input[type="text"], textarea') : null;
        
        if (currentStep === 4) {
            // Location step - check if text input or at least one location is selected
            const locationText = document.getElementById('locationInput').value;
            const locations = document.getElementById('locations').value;
            return locationText.trim() || locations;
        }
        
        if (currentStep === 8) {
            // Additional info - optional, always valid
            return true;
        }
        
        if (hiddenInput) {
            return hiddenInput.value && hiddenInput.value.trim();
        }
        
        if (textInput && textInput.required) {
            return textInput.value && textInput.value.trim();
        }
        
        return true;
    }
    
    // Next button click
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (!isStepValid()) {
                showNotification('Please select an option to continue', 'error');
                return;
            }
            
            // Handle conditional step (step 3 - House type)
            const propertyType = document.getElementById('propertyType').value;
            if (currentStep === 2 && propertyType !== 'House') {
                // Skip house type step
                currentStep = 4;
            } else {
                currentStep++;
            }
            
            if (currentStep > totalSteps) {
                currentStep = totalSteps;
            }
            
            updateStep();
        });
    }
    
    // Previous button click
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentStep--;
            if (currentStep < 1) {
                currentStep = 1;
            }
            
            // Handle conditional step (step 3 - House type)
            const propertyType = document.getElementById('propertyType').value;
            if (currentStep === 3 && propertyType !== 'House') {
                currentStep = 2;
            }
            
            updateStep();
        });
    }
    
    // Option button selection
    document.querySelectorAll('.form-step').forEach(step => {
        step.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                // Get the parent step
                const parentStep = this.closest('.form-step');
                const stepNum = parseInt(parentStep.dataset.step);
                
                // Clear other selections in this step
                parentStep.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                
                // Select this button
                this.classList.add('selected');
                
                // Find the hidden input and set its value
                const hiddenInput = parentStep.querySelector('input[type="hidden"]');
                if (hiddenInput) {
                    hiddenInput.value = this.dataset.value;
                }
            });
        });
    });
    
    // Location button selection (max 2)
    document.querySelectorAll('.location-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const value = this.dataset.value;
            
            if (this.classList.contains('selected')) {
                // Deselect
                this.classList.remove('selected');
                selectedLocations = selectedLocations.filter(loc => loc !== value);
            } else {
                // Select (max 2)
                if (selectedLocations.length < 2) {
                    this.classList.add('selected');
                    selectedLocations.push(value);
                } else {
                    showNotification('You can only select up to 2 locations', 'error');
                    return;
                }
            }
            
            document.getElementById('locations').value = selectedLocations.join(', ');
        });
    });
    
    // Budget input formatting
    const budgetInput = document.getElementById('budgetInput');
    if (budgetInput) {
        budgetInput.addEventListener('input', function(e) {
            // Remove non-numeric characters except commas
            let value = e.target.value.replace(/[^0-9]/g, '');
            
            // Add commas for thousands
            if (value) {
                value = parseInt(value).toLocaleString('en-US');
            }
            
            e.target.value = value;
        });
    }
    
    // Form submission - Send to WhatsApp
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate contact info
            const clientName = document.getElementById('clientName').value;
            const clientPhone = document.getElementById('clientPhone').value;
            
            if (!clientName.trim() || !clientPhone.trim()) {
                showNotification('Please provide your name and phone number', 'error');
                return;
            }
            
            // Build WhatsApp message
            const message = buildWhatsAppMessage();
            
            // WhatsApp number - using the site's phone number
            const whatsappNumber = '254786263780';
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(message);
            
            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
            
            // Close modal
            requestPropertyModal.classList.remove('active');
            document.body.style.overflow = '';
            
            showNotification('Request sent! Check WhatsApp to complete the submission.', 'success');
        });
    }
    
    // Build WhatsApp message
    function buildWhatsAppMessage() {
        const buyOrRent = document.getElementById('buyOrRent').value;
        const propertyType = document.getElementById('propertyType').value;
        const houseType = document.getElementById('houseType').value;
        const locationText = document.getElementById('locationInput').value;
        const locations = document.getElementById('locations').value;
        const budget = document.getElementById('budgetInput').value;
        const bedrooms = document.getElementById('bedrooms').value;
        const bathrooms = document.getElementById('bathrooms').value;
        const additionalInfo = document.getElementById('additionalInfo').value;
        const contactDuration = document.getElementById('contactDuration').value;
        const clientName = document.getElementById('clientName').value;
        const clientPhone = document.getElementById('clientPhone').value;
        
        let message = `*PROPERTY REQUEST*\n\n`;
        message += `👤 *Client Info:*\n`;
        message += `Name: ${clientName}\n`;
        message += `Phone: ${clientPhone}\n\n`;
        message += `🏠 *Requirements:*\n`;
        message += `Looking to: ${buyOrRent}\n`;
        message += `Property Type: ${propertyType}`;
        if (houseType) message += ` (${houseType})`;
        message += `\n`;
        
        if (locationText) {
            message += `Location: ${locationText}\n`;
        } else if (locations) {
            message += `Preferred Areas: ${locations}\n`;
        }
        
        if (budget) {
            message += `Budget: KSh ${budget}\n`;
        }
        
        if (bedrooms) {
            message += `Bedrooms: ${bedrooms}\n`;
        }
        
        if (bathrooms) {
            message += `Bathrooms: ${bathrooms}\n`;
        }
        
        if (additionalInfo && additionalInfo.trim()) {
            message += `\n📝 *Additional Info:*\n${additionalInfo}\n`;
        }
        
        message += `\n⏰ Agents can contact for: ${contactDuration}`;
        
        return message;
    }
    
    // Create Listing Modal Functionality
    const createListingModal = document.getElementById('createListingModal');
    const closeCreateListingModalBtn = document.getElementById('closeCreateListingModal');
    const createListingForm = document.getElementById('createListingForm');
    
    // Image upload handling
    const imageUploadTrigger = document.getElementById('imageUploadTrigger');
    const propertyImagesInput = document.getElementById('propertyImages');
    const imagePreviewContainer = document.getElementById('imagePreviewContainer');
    let uploadedImages = [];
    
    if (createListingModal && imageUploadTrigger && propertyImagesInput) {
        // Click to upload
        imageUploadTrigger.addEventListener('click', function() {
            propertyImagesInput.click();
        });
        
        // Drag and drop
        const imageUploadArea = imageUploadTrigger.closest('.image-upload-area');
        
        imageUploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });
        
        imageUploadArea.addEventListener('dragleave', function() {
            this.classList.remove('dragover');
        });
        
        imageUploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
            handleFiles(e.dataTransfer.files);
        });
        
        // File input change
        propertyImagesInput.addEventListener('change', function() {
            handleFiles(this.files);
        });
        
        function handleFiles(files) {
            try {
                const maxImages = 5;
                const remainingSlots = maxImages - uploadedImages.length;
                
                if (remainingSlots <= 0) {
                    showNotification(`You can only upload up to ${maxImages} images`, 'error');
                    return;
                }
                
                const filesToProcess = Array.from(files).slice(0, remainingSlots);
                
                filesToProcess.forEach(file => {
                    if (!file.type.startsWith('image/')) {
                        showNotification('Please upload image files only', 'error');
                        return;
                    }
                    
                    if (file.size > 5 * 1024 * 1024) {
                        showNotification('File size must be less than 5MB', 'error');
                        return;
                    }
                    
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        try {
                            uploadedImages.push({
                                name: file.name,
                                dataUrl: e.target.result
                            });
                            renderImagePreviews();
                        } catch (err) {
                            showNotification('Error processing image', 'error');
                            console.error('Image processing error:', err);
                        }
                    };
                    reader.onerror = function() {
                        showNotification('Error reading file', 'error');
                        console.error('FileReader error');
                    };
                    reader.readAsDataURL(file);
                });
            } catch (error) {
                showNotification('Error handling files', 'error');
                console.error('File handling error:', error);
            }
        }
        
        function renderImagePreviews() {
            imagePreviewContainer.innerHTML = '';
            
            uploadedImages.forEach((img, index) => {
                const previewDiv = document.createElement('div');
                previewDiv.className = 'image-preview';
                previewDiv.innerHTML = `
                    <img src="${img.dataUrl}" alt="Preview">
                    <button type="button" class="remove-image" data-index="${index}">&times;</button>
                `;
                imagePreviewContainer.appendChild(previewDiv);
            });
            
            // Add remove event listeners
            document.querySelectorAll('.remove-image').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = parseInt(this.dataset.index);
                    uploadedImages.splice(index, 1);
                    renderImagePreviews();
                });
            });
        }
    }
    
    // Close Create Listing Modal
    if (closeCreateListingModalBtn) {
        closeCreateListingModalBtn.addEventListener('click', function() {
            createListingModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close on overlay click
    if (createListingModal) {
        createListingModal.addEventListener('click', function(e) {
            if (e.target === createListingModal) {
                createListingModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Close all modals function
    function closeAllModals() {
        if (requestPropertyModal) {
            requestPropertyModal.classList.remove('active');
        }
        if (createListingModal) {
            createListingModal.classList.remove('active');
        }
        document.body.style.overflow = '';
    }
    
    // Store active element to return focus on close
    let lastActiveElement = null;
    
    // Focus management for accessibility
    function trapFocus(element) {
        const focusableElements = element.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstFocusableElement = focusableElements[0];
        const lastFocusableElement = focusableElements[focusableElements.length - 1];
        
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        e.preventDefault();
                        lastFocusableElement.focus();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        e.preventDefault();
                        firstFocusableElement.focus();
                    }
                }
            }
        });
        
        return firstFocusableElement;
    }
    
    // Keyboard support - Escape to close modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (requestPropertyModal && requestPropertyModal.classList.contains('active')) {
                closeAllModals();
                if (lastActiveElement) {
                    lastActiveElement.focus();
                }
            } else if (createListingModal && createListingModal.classList.contains('active')) {
                closeAllModals();
                if (lastActiveElement) {
                    lastActiveElement.focus();
                }
            }
        }
    });
    
    // Create Listing Form Submission
    if (createListingForm) {
        createListingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate required fields
            const listingTitle = document.getElementById('listingTitle').value;
            const listingType = document.getElementById('listingType').value;
            const listingStatus = document.getElementById('listingStatus').value;
            const listingLocation = document.getElementById('listingLocation').value;
            const listingPrice = document.getElementById('listingPrice').value;
            const listingDescription = document.getElementById('listingDescription').value;
            const listingName = document.getElementById('listingName').value;
            const listingPhone = document.getElementById('listingPhone').value;
            
            if (!listingTitle.trim() || !listingType || !listingStatus || !listingLocation.trim() || !listingPrice.trim() || !listingDescription.trim() || !listingName.trim() || !listingPhone.trim()) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            // Build WhatsApp message with all listing details
            const message = buildListingWhatsAppMessage();
            
            // WhatsApp number
            const whatsappNumber = '254786263780';
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(message);
            
            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
            
            // Close modal
            createListingModal.classList.remove('active');
            document.body.style.overflow = '';
            
            // Reset form
            createListingForm.reset();
            uploadedImages = [];
            if (imagePreviewContainer) {
                imagePreviewContainer.innerHTML = '';
            }
            
            showNotification('Listing submitted! Check WhatsApp to complete the submission.', 'success');
        });
    }
    
    function buildListingWhatsAppMessage() {
        const listingTitle = document.getElementById('listingTitle').value;
        const listingType = document.getElementById('listingType').value;
        const listingStatus = document.getElementById('listingStatus').value;
        const listingLocation = document.getElementById('listingLocation').value;
        const listingPrice = document.getElementById('listingPrice').value;
        const listingBedrooms = document.getElementById('listingBedrooms').value;
        const listingBathrooms = document.getElementById('listingBathrooms').value;
        const listingArea = document.getElementById('listingArea').value;
        const listingDescription = document.getElementById('listingDescription').value;
        const listingName = document.getElementById('listingName').value;
        const listingPhone = document.getElementById('listingPhone').value;
        const listingEmail = document.getElementById('listingEmail').value;
        
        let message = `*NEW PROPERTY LISTING*\n\n`;
        message += `🏠 *Property Details:*\n`;
        message += `Title: ${listingTitle}\n`;
        message += `Type: ${listingType}\n`;
        message += `Status: ${listingStatus}\n`;
        message += `Location: ${listingLocation}\n`;
        message += `Price: KSh ${listingPrice}\n`;
        
        if (listingBedrooms) {
            message += `Bedrooms: ${listingBedrooms}\n`;
        }
        if (listingBathrooms) {
            message += `Bathrooms: ${listingBathrooms}\n`;
        }
        if (listingArea) {
            message += `Area: ${listingArea} sqm\n`;
        }
        
        message += `\n📝 *Description:*\n${listingDescription}\n`;
        
        message += `\n👤 *Contact Info:*\n`;
        message += `Name: ${listingName}\n`;
        message += `Phone: ${listingPhone}\n`;
        if (listingEmail) {
            message += `Email: ${listingEmail}\n`;
        }
        
        message += `\n📷 *Images:*\n`;
        if (uploadedImages.length > 0) {
            message += `${uploadedImages.length} image(s) attached\n`;
            message += `(Note: Please share images directly on WhatsApp for better quality)`;
        } else {
            message += `No images uploaded - Please share images on WhatsApp`;
        }
        
        return message;
    }
});
