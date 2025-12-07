<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interior Design Portfolio</title>
    <style>
        :root {
            --color-primary: #2d8a8a;
            --color-primary-hover: #1d6a6a;
            --color-text: #1a1a1a;
            --color-text-light: #666;
            --color-bg: #f9f7f4;
            --color-surface: #ffffff;
            --color-accent: #d4a574;
            --space-16: 16px;
            --space-24: 24px;
            --space-32: 32px;
            --radius-8: 8px;
            --radius-12: 12px;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: var(--color-bg);
            color: var(--color-text);
            line-height: 1.6;
        }

        /* Header */
        header {
            background: var(--color-surface);
            padding: var(--space-16) var(--space-24);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .header-container {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 24px;
            font-weight: 600;
            color: var(--color-primary);
        }

        nav {
            display: flex;
            gap: var(--space-32);
            list-style: none;
        }

        nav a {
            text-decoration: none;
            color: var(--color-text);
            font-weight: 500;
            transition: color 0.3s;
            cursor: pointer;
        }

        nav a:hover {
            color: var(--color-primary);
        }

        /* Hero Section */
        .hero {
            background: linear-gradient(135deg, #2d8a8a 0%, #1d6a6a 100%);
            color: white;
            padding: 80px var(--space-24);
            text-align: center;
        }

        .hero h1 {
            font-size: 48px;
            margin-bottom: var(--space-24);
            line-height: 1.2;
        }

        .hero p {
            font-size: 18px;
            margin-bottom: var(--space-32);
            opacity: 0.9;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
        }

        .btn {
            display: inline-block;
            padding: 12px 32px;
            background: var(--color-accent);
            color: white;
            text-decoration: none;
            border-radius: var(--radius-8);
            font-weight: 600;
            transition: all 0.3s;
            border: none;
            cursor: pointer;
            font-size: 16px;
        }

        .btn:hover {
            background: #c9985f;
            transform: translateY(-2px);
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
        }

        .btn-secondary {
            background: transparent;
            border: 2px solid var(--color-accent);
            margin-left: var(--space-16);
        }

        .btn-secondary:hover {
            background: var(--color-accent);
        }

        /* Container */
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 var(--space-24);
        }

        /* Section */
        .section {
            padding: 80px var(--space-24);
        }

        .section-title {
            font-size: 36px;
            text-align: center;
            margin-bottom: var(--space-32);
            color: var(--color-text);
        }

        .section-subtitle {
            text-align: center;
            color: var(--color-text-light);
            margin-bottom: var(--space-32);
            font-size: 18px;
        }

        /* Portfolio Grid */
        .portfolio-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: var(--space-24);
            margin-bottom: var(--space-32);
        }

        .project-card {
            background: var(--color-surface);
            border-radius: var(--radius-12);
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
            transition: all 0.3s;
            cursor: pointer;
        }

        .project-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
        }

        .project-image {
            width: 100%;
            height: 250px;
            background: linear-gradient(135deg, #e0e0e0 0%, #f0f0f0 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            color: #999;
        }

        .project-content {
            padding: var(--space-24);
        }

        .project-title {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: var(--space-16);
            color: var(--color-text);
        }

        .project-description {
            color: var(--color-text-light);
            margin-bottom: var(--space-16);
            font-size: 14px;
        }

        .project-tags {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
        }

        .tag {
            background: var(--color-bg);
            color: var(--color-primary);
            padding: 4px 12px;
            border-radius: var(--radius-8);
            font-size: 12px;
            font-weight: 600;
        }

        /* Services Section */
        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: var(--space-32);
        }

        .service-card {
            text-align: center;
        }

        .service-icon {
            width: 60px;
            height: 60px;
            background: var(--color-primary);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 30px;
            margin: 0 auto var(--space-24);
        }

        .service-title {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: var(--space-16);
        }

        .service-description {
            color: var(--color-text-light);
            font-size: 14px;
            line-height: 1.6;
        }

        /* Contact Form */
        .contact-section {
            background: var(--color-surface);
        }

        .contact-container {
            max-width: 600px;
            margin: 0 auto;
        }

        .form-group {
            margin-bottom: var(--space-24);
        }

        .form-label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: var(--color-text);
        }

        .form-input,
        .form-textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: var(--radius-8);
            font-family: inherit;
            font-size: 14px;
            transition: border-color 0.3s;
        }

        .form-input:focus,
        .form-textarea:focus {
            outline: none;
            border-color: var(--color-primary);
            box-shadow: 0 0 0 3px rgba(45, 138, 138, 0.1);
        }

        .form-textarea {
            resize: vertical;
            min-height: 120px;
        }

        .form-submit {
            width: 100%;
        }

        /* Footer */
        footer {
            background: var(--color-text);
            color: white;
            padding: var(--space-32) var(--space-24);
            text-align: center;
        }

        .footer-content {
            max-width: 1200px;
            margin: 0 auto;
        }

        .footer-links {
            display: flex;
            justify-content: center;
            gap: var(--space-32);
            margin-bottom: var(--space-32);
            flex-wrap: wrap;
        }

        .footer-links a {
            color: white;
            text-decoration: none;
            transition: color 0.3s;
        }

        .footer-links a:hover {
            color: var(--color-accent);
        }

        .social-links {
            display: flex;
            justify-content: center;
            gap: var(--space-24);
            margin-bottom: var(--space-32);
        }

        .social-links a {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            text-decoration: none;
            transition: all 0.3s;
        }

        .social-links a:hover {
            background: var(--color-accent);
        }

        .footer-copy {
            color: rgba(255, 255, 255, 0.7);
            font-size: 14px;
        }

        /* Modal */
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            z-index: 1000;
            align-items: center;
            justify-content: center;
        }

        .modal.active {
            display: flex;
        }

        .modal-content {
            background: white;
            border-radius: var(--radius-12);
            padding: var(--space-32);
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
        }

        .modal-close {
            position: absolute;
            top: var(--space-16);
            right: var(--space-16);
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #999;
        }

        .modal-close:hover {
            color: var(--color-text);
        }

        .modal-title {
            font-size: 24px;
            margin-bottom: var(--space-24);
            color: var(--color-text);
        }

        /* Responsive */
        @media (max-width: 768px) {
            .hero h1 {
                font-size: 32px;
            }

            nav {
                gap: var(--space-16);
                font-size: 14px;
            }

            .portfolio-grid {
                grid-template-columns: 1fr;
            }

            .section {
                padding: 40px var(--space-16);
            }

            .hero {
                padding: 40px var(--space-16);
            }
        }

        /* Smooth Scroll */
        html {
            scroll-behavior: smooth;
        }

        /* Animation */
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .animate-fade-in {
            animation: fadeIn 0.6s ease-out;
        }

        .success-message {
            display: none;
            background: #d4edda;
            color: #155724;
            padding: var(--space-16);
            border-radius: var(--radius-8);
            margin-bottom: var(--space-24);
            border: 1px solid #c3e6cb;
        }

        .success-message.show {
            display: block;
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header>
        <div class="header-container">
            <div class="logo">INTERIORS</div>
            <nav>
                <a onclick="scrollToSection('home')">Home</a>
                <a onclick="scrollToSection('portfolio')">Portfolio</a>
                <a onclick="scrollToSection('services')">Services</a>
                <a onclick="scrollToSection('about')">About</a>
                <a onclick="scrollToSection('contact')">Contact</a>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero" id="home">
        <h1>Transform Your Space Into Luxury</h1>
        <p>Award-winning interior design that brings elegance and functionality to your home</p>
        <button class="btn" onclick="scrollToSection('contact')">Get Started</button>
        <button class="btn btn-secondary" onclick="scrollToSection('portfolio')">View Portfolio</button>
    </section>

    <!-- Portfolio Section -->
    <section class="section" id="portfolio">
        <div class="container">
            <h2 class="section-title">Our Latest Projects</h2>
            <p class="section-subtitle">Stunning interior design transformations that showcase our expertise</p>
            
            <div class="portfolio-grid">
                <div class="project-card" onclick="openProjectModal('Modern Living Room', 'Minimalist modern design with neutral tones and functional furniture. Features floor-to-ceiling windows and custom built-in storage.', 'Modern, Minimalist, Residential')">
                    <div class="project-image">Image 1</div>
                    <div class="project-content">
                        <h3 class="project-title">Modern Living Room</h3>
                        <p class="project-description">Luxurious minimalist design with premium finishes</p>
                        <div class="project-tags">
                            <span class="tag">Modern</span>
                            <span class="tag">Residential</span>
                        </div>
                    </div>
                </div>

                <div class="project-card" onclick="openProjectModal('Contemporary Kitchen', 'Open-concept kitchen with custom cabinetry, marble countertops, and premium appliances. Seamlessly flows into the dining area.', 'Contemporary, Kitchen, Luxury')">
                    <div class="project-image">Image 2</div>
                    <div class="project-content">
                        <h3 class="project-title">Contemporary Kitchen</h3>
                        <p class="project-description">Premium finishes and functional layout design</p>
                        <div class="project-tags">
                            <span class="tag">Contemporary</span>
                            <span class="tag">Kitchen</span>
                        </div>
                    </div>
                </div>

                <div class="project-card" onclick="openProjectModal('Master Bedroom Retreat', 'Serene bedroom with soft lighting, luxurious textures, and custom furniture. A perfect sanctuary for relaxation.', 'Bedroom, Luxury, Modern')">
                    <div class="project-image">Image 3</div>
                    <div class="project-content">
                        <h3 class="project-title">Master Bedroom Retreat</h3>
                        <p class="project-description">Serene sanctuary with luxurious textures</p>
                        <div class="project-tags">
                            <span class="tag">Bedroom</span>
                            <span class="tag">Luxury</span>
                        </div>
                    </div>
                </div>

                <div class="project-card" onclick="openProjectModal('Home Office Space', 'Professional home office designed for productivity with ergonomic furniture and smart storage solutions. Blends work and style.', 'Office, Modern, Professional')">
                    <div class="project-image">Image 4</div>
                    <div class="project-content">
                        <h3 class="project-title">Home Office Space</h3>
                        <p class="project-description">Productive workspace with professional aesthetics</p>
                        <div class="project-tags">
                            <span class="tag">Office</span>
                            <span class="tag">Professional</span>
                        </div>
                    </div>
                </div>

                <div class="project-card" onclick="openProjectModal('Elegant Bathroom', 'Spa-like bathroom with marble accents, ambient lighting, and premium fixtures. A haven for wellness and relaxation.', 'Bathroom, Spa, Luxury')">
                    <div class="project-image">Image 5</div>
                    <div class="project-content">
                        <h3 class="project-title">Elegant Bathroom</h3>
                        <p class="project-description">Spa-inspired design with premium finishes</p>
                        <div class="project-tags">
                            <span class="tag">Bathroom</span>
                            <span class="tag">Spa</span>
                        </div>
                    </div>
                </div>

                <div class="project-card" onclick="openProjectModal('Dining Entertainment', 'Sophisticated dining space designed for entertaining with custom lighting and elegant furnishings for the ultimate gathering space.', 'Dining, Entertainment, Luxury')">
                    <div class="project-image">Image 6</div>
                    <div class="project-content">
                        <h3 class="project-title">Dining Entertainment</h3>
                        <p class="project-description">Sophisticated entertaining space for memorable gatherings</p>
                        <div class="project-tags">
                            <span class="tag">Dining</span>
                            <span class="tag">Entertainment</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section class="section" style="background: var(--color-surface);" id="services">
        <div class="container">
            <h2 class="section-title">Our Services</h2>
            <p class="section-subtitle">Comprehensive interior design solutions for every need</p>
            
            <div class="services-grid">
                <div class="service-card">
                    <div class="service-icon">🎨</div>
                    <h3 class="service-title">Space Planning</h3>
                    <p class="service-description">Strategic layout and design optimization for maximum functionality and aesthetic appeal</p>
                </div>

                <div class="service-card">
                    <div class="service-icon">🛋️</div>
                    <h3 class="service-title">Furniture Selection</h3>
                    <p class="service-description">Curated furniture and decor selections that match your style and budget</p>
                </div>

                <div class="service-card">
                    <div class="service-icon">💡</div>
                    <h3 class="service-title">Lighting Design</h3>
                    <p class="service-description">Custom lighting solutions that create ambiance and enhance your space</p>
                </div>

                <div class="service-card">
                    <div class="service-icon">🎭</div>
                    <h3 class="service-title">Color Consultation</h3>
                    <p class="service-description">Expert color advice and palette selection for your interior spaces</p>
                </div>

                <div class="service-card">
                    <div class="service-icon">🏠</div>
                    <h3 class="service-title">3D Visualization</h3>
                    <p class="service-description">Photo-realistic 3D renders to visualize your design before implementation</p>
                </div>

                <div class="service-card">
                    <div class="service-icon">🔧</div>
                    <h3 class="service-title">Project Management</h3>
                    <p class="service-description">End-to-end project oversight ensuring timely and quality delivery</p>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section class="section" id="about">
        <div class="container">
            <h2 class="section-title">About Us</h2>
            <p class="section-subtitle">Bringing expertise, passion, and creativity to every project</p>
            
            <div style="max-width: 800px; margin: 0 auto;">
                <p style="margin-bottom: 20px; color: var(--color-text-light); line-height: 1.8;">
                    With over 10 years of experience in luxury interior design, our team has successfully completed over 200+ projects across residential and commercial spaces. We believe that great design is a perfect balance of aesthetics, functionality, and your personal vision.
                </p>
                <p style="margin-bottom: 20px; color: var(--color-text-light); line-height: 1.8;">
                    Our approach combines cutting-edge design trends with timeless elegance, ensuring your space remains beautiful for years to come. Every project is treated as unique, with careful attention to detail and client satisfaction.
                </p>
                <p style="color: var(--color-text-light); line-height: 1.8;">
                    Let's work together to transform your vision into reality. Contact us today for a consultation.
                </p>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section class="section contact-section" id="contact">
        <div class="container contact-container">
            <h2 class="section-title">Get In Touch</h2>
            <p class="section-subtitle">Ready to start your design project? Let's talk!</p>
            
            <div id="successMessage" class="success-message">
                Thank you! Your message has been sent. We'll get back to you soon.
            </div>

            <form onsubmit="handleSubmit(event)">
                <div class="form-group">
                    <label class="form-label" for="name">Full Name</label>
                    <input type="text" id="name" class="form-input" placeholder="Your name" required>
                </div>

                <div class="form-group">
                    <label class="form-label" for="email">Email Address</label>
                    <input type="email" id="email" class="form-input" placeholder="your.email@example.com" required>
                </div>

                <div class="form-group">
                    <label class="form-label" for="phone">Phone Number</label>
                    <input type="tel" id="phone" class="form-input" placeholder="+91 XXXXX XXXXX">
                </div>

                <div class="form-group">
                    <label class="form-label" for="service">Service Type</label>
                    <select class="form-input" id="service" required>
                        <option value="">Select a service</option>
                        <option value="space-planning">Space Planning</option>
                        <option value="furniture">Furniture Selection</option>
                        <option value="lighting">Lighting Design</option>
                        <option value="color">Color Consultation</option>
                        <option value="3d">3D Visualization</option>
                        <option value="project-management">Project Management</option>
                    </select>
                </div>

                <div class="form-group">
                    <label class="form-label" for="message">Project Details</label>
                    <textarea id="message" class="form-textarea" placeholder="Tell us about your project..." required></textarea>
                </div>

                <button type="submit" class="btn form-submit">Send Inquiry</button>
            </form>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="footer-content">
            <div class="footer-links">
                <a href="#home">Home</a>
                <a href="#portfolio">Portfolio</a>
                <a href="#services">Services</a>
                <a href="#contact">Contact</a>
            </div>

            <div class="social-links">
                <a href="https://instagram.com" title="Instagram">📷</a>
                <a href="https://facebook.com" title="Facebook">f</a>
                <a href="https://pinterest.com" title="Pinterest">📌</a>
                <a href="https://twitter.com" title="Twitter">𝕏</a>
            </div>

            <p class="footer-copy">&copy; 2025 Interior Design Studio. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
    </footer>

    <!-- Modal -->
    <div id="projectModal" class="modal">
        <div class="modal-content">
            <button class="modal-close" onclick="closeProjectModal()">×</button>
            <h2 class="modal-title" id="modalTitle"></h2>
            <p id="modalDescription" style="color: var(--color-text-light); margin-bottom: 20px; line-height: 1.6;"></p>
            <p style="color: var(--color-text-light); font-weight: 600; margin-bottom: 8px;">Project Tags:</p>
            <div id="modalTags" style="display: flex; gap: 8px; flex-wrap: wrap;"></div>
            <button class="btn" style="margin-top: 24px; width: 100%;" onclick="scrollToSection('contact')">Inquire About This Project</button>
        </div>
    </div>

    <script>
        function scrollToSection(sectionId) {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }

        function openProjectModal(title, description, tags) {
            const modal = document.getElementById('projectModal');
            document.getElementById('modalTitle').textContent = title;
            document.getElementById('modalDescription').textContent = description;
            
            const tagsArray = tags.split(', ');
            const tagsHTML = tagsArray.map(tag => `<span class="tag">${tag}</span>`).join('');
            document.getElementById('modalTags').innerHTML = tagsHTML;
            
            modal.classList.add('active');
        }

        function closeProjectModal() {
            document.getElementById('projectModal').classList.remove('active');
        }

        // Close modal when clicking outside
        document.getElementById('projectModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeProjectModal();
            }
        });

        function handleSubmit(event) {
            event.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;

            // Log form data (replace with actual API call later)
            console.log({
                name,
                email,
                phone,
                service,
                message,
                timestamp: new Date().toISOString()
            });

            // Show success message
            const successMsg = document.getElementById('successMessage');
            successMsg.classList.add('show');

            // Reset form
            event.target.reset();

            // Hide message after 5 seconds
            setTimeout(() => {
                successMsg.classList.remove('show');
            }, 5000);

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Add fade-in animation on page load
        document.addEventListener('DOMContentLoaded', function() {
            const sections = document.querySelectorAll('.section');
            sections.forEach(section => {
                section.classList.add('animate-fade-in');
            });
        });
    </script>
</body>
</html>
