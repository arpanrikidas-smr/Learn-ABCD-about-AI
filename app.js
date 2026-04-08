/**
 * ABCD OF AI - APPLICATION LOGIC
 * 
 * Handles:
 * - Top navigation (Home, Learning, News, About)
 * - Nested sidebar navigation (Learning section only)
 * - Section switching
 * - Content rendering
 * - Mobile responsiveness
 */

// ===================================
// STATE MANAGEMENT
// ===================================
const AppState = {
    currentSection: 'home', // home, learning, news, about
    currentLearningContent: null, // Current learning topic ID
    expandedCategories: [], // Track expanded sidebar categories
    isSidebarOpen: false,
    isMobileNavOpen: false,
    isMobile: window.innerWidth <= 768
};

// ===================================
// DOM ELEMENTS
// ===================================
const DOM = {
    // Top Navigation
    topNav: document.getElementById('topNav'),
    topNavMenu: document.getElementById('topNavMenu'),
    topNavLinks: null, // Will be set after init
    mobileNavToggle: document.getElementById('mobileNavToggle'),
    
    // Sidebar
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    sidebarClose: document.getElementById('sidebarClose'),
    navList: document.getElementById('navList'),
    
    // Content
    mainContent: document.querySelector('.main-content'),
    contentHeader: document.getElementById('contentHeader'),
    contentBody: document.getElementById('contentBody'),
    breadcrumb: document.getElementById('breadcrumb'),
    hamburgerMenu: document.getElementById('hamburgerMenu')
};

// ===================================
// INITIALIZATION
// ===================================
function init() {
    DOM.topNavLinks = document.querySelectorAll('.top-nav-link');
    setupEventListeners();
    handleResize();
    
    // Load initial section from URL hash or default to home
    const hash = window.location.hash.slice(1);
    if (hash && ['home', 'learning', 'news', 'about'].includes(hash)) {
        loadSection(hash);
    } else {
        loadSection('home');
    }
}

// ===================================
// EVENT LISTENERS
// ===================================
function setupEventListeners() {
    // Top navigation links
    DOM.topNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            loadSection(section);
            if (AppState.isMobile) {
                closeMobileNav();
            }
        });
    });
    
    // Mobile nav toggle
    DOM.mobileNavToggle.addEventListener('click', toggleMobileNav);
    
    // Sidebar controls
    DOM.hamburgerMenu.addEventListener('click', toggleSidebar);
    DOM.sidebarClose.addEventListener('click', closeSidebar);
    DOM.sidebarOverlay.addEventListener('click', closeSidebar);
    
    // Window events
    window.addEventListener('resize', handleResize);
    window.addEventListener('hashchange', handleHashChange);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboard);
}

// ===================================
// SECTION LOADING
// ===================================
function loadSection(section) {
    AppState.currentSection = section;
    
    // Update URL hash
    window.location.hash = section;
    
    // Update active nav link
    updateActiveTopNav(section);
    
    // Show/hide sidebar and header based on section
    if (section === 'learning') {
        DOM.sidebar.classList.add('visible');
        DOM.contentHeader.classList.add('visible');
        if (!AppState.isMobile) {
            DOM.mainContent.classList.add('with-sidebar');
        }
        
        // Render learning sidebar if not already rendered
        if (DOM.navList.children.length === 0) {
            renderLearningSidebar();
        }
        
        // Load overview by default if no specific content selected
        if (!AppState.currentLearningContent) {
            loadLearningContent('overview');
        }
    } else {
        DOM.sidebar.classList.remove('visible');
        DOM.contentHeader.classList.remove('visible');
        DOM.mainContent.classList.remove('with-sidebar');
        closeSidebar();
        
        // Load section content
        loadSectionContent(section);
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadSectionContent(section) {
    const content = siteContent[section];
    if (content) {
        DOM.contentBody.innerHTML = content.content;
        updateBreadcrumb(content.title);
    }
}

// ===================================
// LEARNING SIDEBAR NAVIGATION
// ===================================
function renderLearningSidebar() {
    DOM.navList.innerHTML = '';
    
    // Add overview
    addNavItem(learningContent.overview, DOM.navList);
    
    // Add LLM section with children
    addNavItem(learningContent.llm, DOM.navList);
    
    // TODO: Add RAG, Agentic, Advanced sections
}

function addNavItem(item, parentElement) {
    const li = document.createElement('li');
    li.className = 'nav-item';
    
    const link = document.createElement('a');
    link.className = 'nav-link';
    link.setAttribute('role', 'button');
    link.setAttribute('tabindex', '0');
    link.setAttribute('data-content-id', item.id);
    
    if (item.hasChildren) {
        link.innerHTML = `
            <div class="nav-link-content">
                <span class="nav-icon">${item.icon}</span>
                <span class="nav-text">${item.title}</span>
            </div>
            <span class="nav-expand-icon">▶</span>
        `;
        
        // Add click handler for expansion
        link.addEventListener('click', (e) => {
            e.preventDefault();
            toggleCategory(item.id, link);
        });
    } else {
        link.innerHTML = `
            <div class="nav-link-content">
                <span class="nav-icon">${item.icon}</span>
                <span class="nav-text">${item.title}</span>
            </div>
        `;
        
        // Add click handler for content loading
        link.addEventListener('click', (e) => {
            e.preventDefault();
            loadLearningContent(item.id);
            if (AppState.isMobile) {
                closeSidebar();
            }
        });
    }
    
    li.appendChild(link);
    
    // Add children if they exist
    if (item.hasChildren && item.children) {
        const sublist = document.createElement('ul');
        sublist.className = 'nav-sublist';
        sublist.setAttribute('data-parent', item.id);
        
        item.children.forEach(child => {
            const subli = document.createElement('li');
            subli.className = 'nav-subitem';
            
            const sublink = document.createElement('a');
            sublink.className = 'nav-sublink';
            sublink.setAttribute('role', 'button');
            sublink.setAttribute('tabindex', '0');
            sublink.setAttribute('data-content-id', child.id);
            sublink.innerHTML = `<span class="nav-text">${child.title}</span>`;
            
            sublink.addEventListener('click', (e) => {
                e.preventDefault();
                loadLearningContent(child.id);
                if (AppState.isMobile) {
                    closeSidebar();
                }
            });
            
            subli.appendChild(sublink);
            sublist.appendChild(subli);
        });
        
        li.appendChild(sublist);
    }
    
    parentElement.appendChild(li);
}

function toggleCategory(categoryId, linkElement) {
    const isExpanded = AppState.expandedCategories.includes(categoryId);
    
    if (isExpanded) {
        // Collapse
        AppState.expandedCategories = AppState.expandedCategories.filter(id => id !== categoryId);
        linkElement.classList.remove('expanded');
        const sublist = document.querySelector(`.nav-sublist[data-parent="${categoryId}"]`);
        if (sublist) {
            sublist.classList.remove('expanded');
        }
    } else {
        // Expand
        AppState.expandedCategories.push(categoryId);
        linkElement.classList.add('expanded');
        const sublist = document.querySelector(`.nav-sublist[data-parent="${categoryId}"]`);
        if (sublist) {
            sublist.classList.add('expanded');
        }
    }
}

function loadLearningContent(contentId) {
    AppState.currentLearningContent = contentId;
    
    // Find content
    let content = null;
    
    // Check if it's overview
    if (contentId === 'overview') {
        content = learningContent.overview.content;
    } else {
        // Check in LLM children
        const llmChild = learningContent.llm.children?.find(c => c.id === contentId);
        if (llmChild) {
            content = llmChild.content;
        }
        // TODO: Check in RAG, Agentic, Advanced sections
    }
    
    if (content) {
        renderLearningContent(content);
        updateActiveNavItem(contentId);
        updateBreadcrumb(content.title);
    }
}

function renderLearningContent(content) {
    let html = `
        <h1 class="content-title">${content.title}</h1>
        <p class="content-description">${content.description}</p>
    `;
    
    content.sections.forEach(section => {
        html += `<div class="content-section">`;
        html += `<h2 class="section-title">${section.title}</h2>`;
        
        switch (section.type) {
            case 'list':
                html += renderList(section.items);
                break;
            case 'text':
                html += section.content;
                break;
            case 'info':
                html += renderInfoBox(section.content);
                break;
            case 'code':
                html += renderCode(section.content, section.language);
                break;
            default:
                html += `<p>${section.content}</p>`;
        }
        
        html += `</div>`;
    });
    
    DOM.contentBody.innerHTML = html;
}

function renderList(items) {
    let html = '<ul class="content-list">';
    items.forEach(item => {
        html += `<li>${item}</li>`;
    });
    html += '</ul>';
    return html;
}

function renderInfoBox(content) {
    return `
        <div class="info-box">
            <p>${content}</p>
        </div>
    `;
}

function renderCode(code, language = 'javascript') {
    const escapedCode = escapeHtml(code);
    return `
        <div class="code-block">
            <pre><code class="language-${language}">${escapedCode}</code></pre>
        </div>
    `;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ===================================
// UI UPDATES
// ===================================
function updateActiveTopNav(section) {
    DOM.topNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === section) {
            link.classList.add('active');
        }
    });
}

function updateActiveNavItem(contentId) {
    // Remove active from all nav links
    document.querySelectorAll('.nav-link, .nav-sublink').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active to current link
    const activeLink = document.querySelector(`[data-content-id="${contentId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
        
        // If it's a sublink, expand its parent
        if (activeLink.classList.contains('nav-sublink')) {
            const sublist = activeLink.closest('.nav-sublist');
            if (sublist) {
                const parentId = sublist.getAttribute('data-parent');
                const parentLink = document.querySelector(`[data-content-id="${parentId}"]`);
                if (parentLink && !AppState.expandedCategories.includes(parentId)) {
                    toggleCategory(parentId, parentLink);
                }
            }
        }
    }
}

function updateBreadcrumb(title) {
    if (AppState.currentSection === 'learning') {
        DOM.breadcrumb.innerHTML = `
            <span>Learning</span>
            <span> / </span>
            <span>${title}</span>
        `;
    } else {
        DOM.breadcrumb.innerHTML = `<span>${title}</span>`;
    }
}

// ===================================
// SIDEBAR CONTROLS
// ===================================
function toggleSidebar() {
    if (AppState.isSidebarOpen) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

function openSidebar() {
    AppState.isSidebarOpen = true;
    DOM.sidebar.classList.add('active');
    DOM.sidebarOverlay.classList.add('active');
    DOM.hamburgerMenu.setAttribute('aria-expanded', 'true');
    
    if (AppState.isMobile) {
        document.body.style.overflow = 'hidden';
    }
}

function closeSidebar() {
    AppState.isSidebarOpen = false;
    DOM.sidebar.classList.remove('active');
    DOM.sidebarOverlay.classList.remove('active');
    DOM.hamburgerMenu.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

// ===================================
// MOBILE NAVIGATION
// ===================================
function toggleMobileNav() {
    AppState.isMobileNavOpen = !AppState.isMobileNavOpen;
    DOM.topNavMenu.classList.toggle('active');
}

function closeMobileNav() {
    AppState.isMobileNavOpen = false;
    DOM.topNavMenu.classList.remove('active');
}

// ===================================
// RESPONSIVE HANDLING
// ===================================
function handleResize() {
    const wasMobile = AppState.isMobile;
    AppState.isMobile = window.innerWidth <= 768;
    
    // If switching from mobile to desktop
    if (wasMobile && !AppState.isMobile) {
        closeSidebar();
        closeMobileNav();
    }
}

function handleHashChange() {
    const hash = window.location.hash.slice(1);
    if (hash && hash !== AppState.currentSection) {
        loadSection(hash);
    }
}

function handleKeyboard(e) {
    // ESC key closes sidebar and mobile nav
    if (e.key === 'Escape') {
        if (AppState.isSidebarOpen) {
            closeSidebar();
        }
        if (AppState.isMobileNavOpen) {
            closeMobileNav();
        }
    }
}

// ===================================
// INITIALIZE APP
// ===================================
document.addEventListener('DOMContentLoaded', init);

// Export for external use (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadSection,
        loadLearningContent
    };
}