class StaticHousingDirectoryApp {
    constructor() {
        this.categories = [];
        this.organizations = [];
        this.links = [];
        this.currentView = 'categories';
        this.currentTab = 'organizations';
        this.init();
    }

    async init() {
        try {
            await this.loadData();
            this.renderCategories();
            this.setupEventListeners();
            this.populateCategoryFilter();
        } catch (error) {
            console.error('Erreur lors de l\'initialisation:', error);
            this.showError('Erreur lors du chargement des données');
        }
    }

    async loadData() {
        try {
            const [categoriesResponse, organizationsResponse, linksResponse] = await Promise.all([
                fetch('./data/categories.json'),
                fetch('./data/organizations.json'),
                fetch('./data/links.json')
            ]);

            this.categories = await categoriesResponse.json();
            this.organizations = await organizationsResponse.json();
            this.links = await linksResponse.json();
        } catch (error) {
            console.error('Erreur lors du chargement des données:', error);
            throw error;
        }
    }

    showError(message) {
        const container = document.querySelector('.container');
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; background: #fee2e2; border-radius: 8px; margin: 2rem 0;">
                <h3 style="color: #dc2626;">⚠️ ${message}</h3>
                <p style="color: #991b1b;">Veuillez rafraîchir la page ou réessayer plus tard.</p>
            </div>
        `;
    }

    renderCategories() {
        const grid = document.getElementById('categoriesGrid');
        grid.innerHTML = this.categories.map(category => `
            <div class="category-card" data-category-id="${category.id}">
                <span class="category-icon">${category.icon}</span>
                <h3>${category.name}</h3>
                <p>${category.description}</p>
            </div>
        `).join('');

        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const categoryId = parseInt(card.dataset.categoryId);
                this.showCategoryContent(categoryId);
            });
        });

        this.showSection('categories');
    }

    showCategoryContent(categoryId) {
        const category = this.categories.find(c => c.id === categoryId);
        if (!category) return;

        document.getElementById('categoryTitle').textContent = `${category.icon} ${category.name}`;
        
        // Filter organizations and links for this category
        const categoryOrganizations = this.organizations.filter(org => org.category_id === categoryId);
        const categoryLinks = this.links.filter(link => link.category_id === categoryId);
        
        this.renderOrganizations(categoryOrganizations, 'organizationsList');
        this.renderLinks(categoryLinks, 'linksList');
        this.showSection('category-results');
    }

    renderOrganizations(organizations, containerId) {
        const container = document.getElementById(containerId);
        
        if (organizations.length === 0) {
            container.innerHTML = '<p class="no-results">Aucun organisme dans cette catégorie.</p>';
            return;
        }

        container.innerHTML = organizations.map(org => this.createOrganizationCard(org)).join('');

        if (containerId === 'organizationsList') {
            const backBtn = document.createElement('button');
            backBtn.className = 'back-btn';
            backBtn.textContent = '← Retour aux catégories';
            backBtn.onclick = () => this.showSection('categories');
            container.parentElement.insertBefore(backBtn, container);
        }
    }

    createOrganizationCard(org) {
        const isEmergency = org.is_emergency ? 'emergency' : '';
        
        return `
            <div class="organization-card ${isEmergency}">
                <div class="org-header">
                    <div>
                        <h3 class="org-name">${org.name}</h3>
                        ${org.mission ? `<p class="org-mission">${org.mission}</p>` : ''}
                    </div>
                    ${org.category_name ? `<span class="category-badge">
                        ${org.category_icon} ${org.category_name}
                    </span>` : ''}
                </div>
                
                <div class="org-details">
                    ${this.createContactSection(org)}
                    ${this.createAddressSection(org)}
                    ${this.createInfoSection(org)}
                </div>
            </div>
        `;
    }

    createContactSection(org) {
        const contacts = [];
        
        if (org.phone_general) {
            const phoneClass = org.is_emergency ? 'phone-link emergency-phone' : 'phone-link';
            contacts.push(`
                <div class="contact-item">
                    <strong>Tél:</strong>
                    <a href="tel:${org.phone_general.replace(/\s/g, '')}" class="${phoneClass}">
                        ${org.phone_general}
                    </a>
                </div>
            `);
        }
        
        if (org.phone_specialized) {
            contacts.push(`
                <div class="contact-item">
                    <strong>Spéc:</strong>
                    <a href="tel:${org.phone_specialized.replace(/\s/g, '').replace(/\([^)]*\)/g, '')}" class="phone-link">
                        ${org.phone_specialized}
                    </a>
                </div>
            `);
        }
        
        if (org.email_general) {
            contacts.push(`
                <div class="contact-item">
                    <strong>Email:</strong>
                    <a href="mailto:${org.email_general}">${org.email_general}</a>
                </div>
            `);
        }
        
        if (org.website) {
            contacts.push(`
                <div class="contact-item">
                    <strong>Web:</strong>
                    <a href="${org.website}" target="_blank">Visiter le site</a>
                </div>
            `);
        }
        
        if (org.opening_hours) {
            contacts.push(`
                <div class="contact-item">
                    <strong>Horaires:</strong>
                    <span>${org.opening_hours}</span>
                </div>
            `);
        }

        return contacts.length > 0 ? `
            <div class="detail-section">
                <div class="detail-title">📞 Contact</div>
                <div class="contact-info">
                    ${contacts.join('')}
                </div>
            </div>
        ` : '';
    }

    createAddressSection(org) {
        if (!org.address && !org.city) return '';
        
        const addressParts = [];
        if (org.address) addressParts.push(org.address);
        if (org.postal_code && org.city) addressParts.push(`${org.postal_code} ${org.city}`);
        else if (org.city) addressParts.push(org.city);
        
        return `
            <div class="detail-section">
                <div class="detail-title">📍 Adresse</div>
                <div class="detail-content">
                    ${addressParts.join('<br>')}
                </div>
            </div>
        `;
    }

    createInfoSection(org) {
        const infos = [];
        
        if (org.access_criteria) {
            infos.push(`<strong>Critères:</strong> ${org.access_criteria}`);
        }
        
        if (org.procedures) {
            infos.push(`<strong>Procédures:</strong> ${org.procedures}`);
        }
        
        if (org.rates) {
            infos.push(`<strong>Tarifs:</strong> ${org.rates}`);
        }

        return infos.length > 0 ? `
            <div class="detail-section">
                <div class="detail-title">ℹ️ Informations</div>
                <div class="detail-content">
                    ${infos.join('<br>')}
                </div>
            </div>
        ` : '';
    }

    renderLinks(links, containerId) {
        const container = document.getElementById(containerId);
        
        if (links.length === 0) {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = `
            <h4 style="margin-bottom: 1rem; color: #1e293b;">🔗 Plateformes et Ressources</h4>
            ${links.map(link => `
                <div class="link-card">
                    <div class="link-header">
                        <a href="${link.url}" target="_blank" class="link-title">${link.name}</a>
                        ${link.category_name ? `<span class="category-badge">
                            ${link.category_icon} ${link.category_name}
                        </span>` : ''}
                    </div>
                    <p class="link-description">${link.description}</p>
                    <p class="link-url">${link.url}</p>
                    <button class="visit-btn" onclick="window.open('${link.url}', '_blank')">
                        🔗 Visiter le site
                    </button>
                </div>
            `).join('')}
        `;
    }

    performSearch() {
        const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
        const selectedCategory = document.getElementById('categoryFilter').value;

        if (!searchTerm && !selectedCategory) {
            this.showSection('categories');
            return;
        }

        if (this.currentTab === 'organizations') {
            this.searchOrganizations(searchTerm, selectedCategory);
        } else {
            this.searchLinks(searchTerm, selectedCategory);
        }
    }

    searchOrganizations(searchTerm, selectedCategory) {
        let results = this.organizations;
        
        if (selectedCategory) {
            results = results.filter(org => org.category_name === selectedCategory);
        }
        
        if (searchTerm) {
            results = results.filter(org => 
                (org.name && org.name.toLowerCase().includes(searchTerm)) ||
                (org.mission && org.mission.toLowerCase().includes(searchTerm)) ||
                (org.address && org.address.toLowerCase().includes(searchTerm)) ||
                (org.city && org.city.toLowerCase().includes(searchTerm))
            );
        }
        
        this.renderOrganizations(results, 'resultsList');
        this.showSection('search-results');
    }

    searchLinks(searchTerm, selectedCategory) {
        let results = this.links;
        
        if (selectedCategory) {
            results = results.filter(link => link.category_name === selectedCategory);
        }
        
        if (searchTerm) {
            results = results.filter(link => 
                (link.name && link.name.toLowerCase().includes(searchTerm)) ||
                (link.description && link.description.toLowerCase().includes(searchTerm))
            );
        }
        
        this.renderLinks(results, 'resultsList');
        this.showSection('search-results');
    }

    showEmergencyContacts() {
        const emergencyOrgs = this.organizations.filter(org => org.is_emergency);
        this.renderOrganizations(emergencyOrgs, 'resultsList');
        this.showSection('search-results');
        
        // Update title for emergency view
        document.querySelector('#searchResults h3').textContent = '🚨 Contacts d\'Urgence';
    }

    populateCategoryFilter() {
        const select = document.getElementById('categoryFilter');
        select.innerHTML = '<option value="">Toutes les catégories</option>' +
            this.categories.map(category => 
                `<option value="${category.name}">${category.icon} ${category.name}</option>`
            ).join('');
    }

    showSection(sectionName) {
        document.getElementById('categoriesGrid').parentElement.style.display = 
            sectionName === 'categories' ? 'block' : 'none';
        document.getElementById('searchResults').style.display = 
            sectionName === 'search-results' ? 'block' : 'none';
        document.getElementById('categoryResults').style.display = 
            sectionName === 'category-results' ? 'block' : 'none';

        // Remove existing back buttons
        document.querySelectorAll('.back-btn').forEach(btn => btn.remove());

        this.currentView = sectionName;
    }

    resetSearch() {
        document.getElementById('searchInput').value = '';
        document.getElementById('categoryFilter').value = '';
        this.showSection('categories');
        
        // Reset search results title
        document.querySelector('#searchResults h3').textContent = 'Résultats de recherche';
    }

    switchTab(tabName) {
        this.currentTab = tabName;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        
        // Update search placeholder
        const searchInput = document.getElementById('searchInput');
        if (tabName === 'organizations') {
            searchInput.placeholder = 'Rechercher par nom, mission, adresse...';
        } else {
            searchInput.placeholder = 'Rechercher par nom, description...';
        }
        
        // If there's an active search, re-run it with the new tab
        const searchTerm = searchInput.value.trim();
        const selectedCategory = document.getElementById('categoryFilter').value;
        
        if (searchTerm || selectedCategory) {
            this.performSearch();
        }
    }

    setupEventListeners() {
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.performSearch();
        });

        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch();
            }
        });

        document.getElementById('categoryFilter').addEventListener('change', () => {
            this.performSearch();
        });

        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetSearch();
        });

        document.getElementById('emergencyFilter').addEventListener('click', () => {
            this.showEmergencyContacts();
        });

        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.switchTab(btn.dataset.tab);
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new StaticHousingDirectoryApp();
});