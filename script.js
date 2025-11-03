// App Data
const appData = {
    startDate: new Date(2025, 5, 10, 0, 1, 0), // June 10, 2025 00:01
    birthdayMessage: "Every year you become more precious to me. Wishing you a birthday filled with joy and love. Thank you for being part of my life.",
    media: [],
    notes: [],
    voiceNotes: [],
    music: [],
    timeline: [],
    secrets: [],
    reasons: [],
    wishes: [],
    currentSecretId: null
};

// Cloudinary Configuration
const CLOUDINARY_CONFIG = {
    cloudName: 'dmgxe41cl',
    uploadPreset: 'soulmates_upload'
};

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    // Password check
    document.getElementById('password-submit').addEventListener('click', checkPassword);
    document.getElementById('password-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkPassword();
    });

    // Load data
    loadData();

    // Initialize components
    initMenu();
    initCounter();
    initFAB();
    initModals();
    initForms();

    // Render data
    renderData();
});

// Password Check
function checkPassword() {
    const password = document.getElementById('password-input').value;
    const errorElement = document.getElementById('password-error');
    
    if (password === "بونزول") {
        document.getElementById('password-screen').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
    } else {
        errorElement.style.display = 'block';
        document.getElementById('password-input').value = '';
    }
}

// Load/Save Data
function loadData() {
    const savedData = localStorage.getItem('soulmatesData');
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        Object.assign(appData, parsedData);
    }
}

function saveData() {
    localStorage.setItem('soulmatesData', JSON.stringify(appData));
}

// Menu System
function initMenu() {
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const closeMenu = document.querySelector('.close-menu');
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    // Toggle menu
    menuBtn.addEventListener('click', () => navMenu.classList.add('active'));
    closeMenu.addEventListener('click', () => navMenu.classList.remove('active'));

    // Page navigation with transitions
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            
            // Add transition effects
            const currentPage = document.querySelector('.page.active');
            if (currentPage) {
                currentPage.classList.add('page-leave');
                setTimeout(() => {
                    currentPage.classList.remove('active', 'page-leave');
                    showPage(pageId);
                }, 300);
            } else {
                showPage(pageId);
            }
            
            navMenu.classList.remove('active');
        });
    });
}

function showPage(pageId) {
    const page = document.getElementById(pageId);
    page.classList.add('active', 'page-enter');
    setTimeout(() => page.classList.remove('page-enter'), 600);
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === pageId) {
            item.classList.add('active');
        }
    });
}

// Counter System
function initCounter() {
    function updateCounter() {
        const now = new Date();
        const startDate = new Date(2025, 5, 10, 0, 1, 0);
        const diff = now - startDate;
        
        if (diff < 0) {
            resetCounter();
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        animateCounter('days', days);
        animateCounter('hours', hours);
        animateCounter('minutes', minutes);
        animateCounter('seconds', seconds);
    }
    
    function animateCounter(elementId, newValue) {
        const element = document.getElementById(elementId);
        const currentValue = parseInt(element.textContent) || 0;
        
        if (currentValue !== newValue) {
            element.style.transform = 'scale(1.2)';
            setTimeout(() => {
                element.textContent = newValue;
                element.style.transform = 'scale(1)';
            }, 150);
        }
    }
    
    function resetCounter() {
        ['days', 'hours', 'minutes', 'seconds'].forEach(id => {
            document.getElementById(id).textContent = '0';
        });
    }
    
    updateCounter();
    setInterval(updateCounter, 1000);
}

// Floating Action Button - NOW WORKS ON ALL PAGES!
function initFAB() {
    const fab = document.getElementById('fab');
    
    // Show FAB on all pages except home
    fab.style.display = 'flex';
    
    fab.addEventListener('click', function() {
        const currentPage = document.querySelector('.page.active').id;
        
        switch(currentPage) {
            case 'media':
                showAddMediaModal();
                break;
            case 'notes':
                showAddNoteModal();
                break;
            case 'voice':
                showAddVoiceModal();
                break;
            case 'music':
                showAddMusicModal();
                break;
            case 'timeline':
                showAddTimelineModal();
                break;
            case 'secrets':
                showAddSecretModal();
                break;
            case 'reasons':
                showAddReasonModal();
                break;
            case 'wishes':
                showAddWishModal();
                break;
            default:
                // Hide FAB on home page
                fab.style.display = 'none';
        }
    });

    // Hide FAB on home page, show on others
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const currentPage = document.querySelector('.page.active').id;
                if (currentPage === 'home') {
                    fab.style.display = 'none';
                } else {
                    fab.style.display = 'flex';
                }
            }
        });
    });
    
    const pagesContainer = document.querySelector('.pages-container');
    observer.observe(pagesContainer, {
        attributes: true,
        subtree: true,
        attributeFilter: ['class']
    });
}

// Modals System
function initModals() {
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                hideModal(this);
            }
        });
    });

    // Close buttons
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            hideModal(this.closest('.modal'));
        });
    });

    // Cancel buttons
    document.getElementById('cancel-media').addEventListener('click', () => hideModal(document.getElementById('add-media-modal')));
    document.getElementById('cancel-note').addEventListener('click', () => hideModal(document.getElementById('add-note-modal')));
    document.getElementById('cancel-voice').addEventListener('click', () => hideModal(document.getElementById('add-voice-modal')));
    document.getElementById('cancel-music').addEventListener('click', () => hideModal(document.getElementById('add-music-modal')));
    document.getElementById('cancel-timeline').addEventListener('click', () => hideModal(document.getElementById('add-timeline-modal')));
    document.getElementById('cancel-secret').addEventListener('click', () => hideModal(document.getElementById('add-secret-modal')));
    document.getElementById('cancel-reason').addEventListener('click', () => hideModal(document.getElementById('add-reason-modal')));
    document.getElementById('cancel-wish').addEventListener('click', () => hideModal(document.getElementById('add-wish-modal')));

    // Secret message modal
    const secretModal = document.getElementById('secret-modal');
    document.getElementById('secret-password-submit').addEventListener('click', checkSecretPassword);
    document.getElementById('secret-password-cancel').addEventListener('click', () => hideModal(secretModal));

    // Upload modal
    document.getElementById('upload-cancel').addEventListener('click', cancelUpload);
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function hideModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Forms Initialization
function initForms() {
    // Birthday message edit
    document.getElementById('edit-birthday').addEventListener('click', function() {
        const currentText = document.getElementById('birthday-text').textContent;
        const newText = prompt('Edit birthday message:', currentText);
        if (newText !== null) {
            document.getElementById('birthday-text').textContent = newText;
            appData.birthdayMessage = newText;
            saveData();
        }
    });

    // Media upload form
    document.getElementById('add-media').addEventListener('click', handleMediaUpload);
    
    // Note form
    document.getElementById('save-note').addEventListener('click', handleAddNote);
    
    // Voice message form
    document.getElementById('save-voice').addEventListener('click', handleAddVoice);
    
    // Music form
    document.getElementById('save-music').addEventListener('click', handleAddMusic);
    
    // Timeline form
    document.getElementById('save-timeline').addEventListener('click', handleAddTimeline);
    
    // Secret message form
    document.getElementById('save-secret').addEventListener('click', handleAddSecret);
    
    // Reason form
    document.getElementById('save-reason').addEventListener('click', handleAddReason);
    
    // Wish form
    document.getElementById('save-wish').addEventListener('click', handleAddWish);
}

// Modal Show Functions
function showAddMediaModal() {
    showModal('add-media-modal');
}

function showAddNoteModal() {
    showModal('add-note-modal');
}

function showAddVoiceModal() {
    showModal('add-voice-modal');
}

function showAddMusicModal() {
    showModal('add-music-modal');
}

function showAddTimelineModal() {
    showModal('add-timeline-modal');
}

function showAddSecretModal() {
    showModal('add-secret-modal');
}

function showAddReasonModal() {
    showModal('add-reason-modal');
}

function showAddWishModal() {
    showModal('add-wish-modal');
}

// Form Handlers
function handleMediaUpload() {
    const title = document.getElementById('media-title').value;
    const description = document.getElementById('media-description').value;
    const mediaDate = document.getElementById('media-date').value;
    const fileInput = document.getElementById('media-file');
    const file = fileInput.files[0];
    
    if (!file) {
        showNotification('Please select a file first', 'error');
        return;
    }
    
    if (!title) {
        showNotification('Please enter a title', 'error');
        return;
    }
    
    const type = document.getElementById('media-type').value;
    uploadToCloudinary(file, title, description, mediaDate, type, 'media');
    hideModal(document.getElementById('add-media-modal'));
}

function handleAddNote() {
    const title = document.getElementById('note-title').value;
    const content = document.getElementById('note-content').value;
    const noteDate = document.getElementById('note-date').value;
    
    if (!title || !content) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const newNote = {
        id: Date.now(),
        title,
        content,
        date: noteDate || new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString()
    };
    
    appData.notes.push(newNote);
    saveData();
    renderNotes();
    hideModal(document.getElementById('add-note-modal'));
    showNotification('Love note added successfully!', 'success');
    resetForm('add-note-modal');
}

function handleAddVoice() {
    const title = document.getElementById('voice-title').value;
    const description = document.getElementById('voice-description').value;
    const voiceDate = document.getElementById('voice-date').value;
    const fileInput = document.getElementById('voice-file');
    const file = fileInput.files[0];
    
    if (!file) {
        showNotification('Please select an audio file', 'error');
        return;
    }
    
    if (!title) {
        showNotification('Please enter a title', 'error');
        return;
    }
    
    uploadToCloudinary(file, title, description, voiceDate, 'audio', 'voiceNotes');
    hideModal(document.getElementById('add-voice-modal'));
}

function handleAddMusic() {
    const title = document.getElementById('music-title').value;
    const artist = document.getElementById('music-artist').value;
    const memory = document.getElementById('music-memory').value;
    const musicDate = document.getElementById('music-date').value;
    const fileInput = document.getElementById('music-file');
    const file = fileInput.files[0];
    
    if (!file) {
        showNotification('Please select an audio file', 'error');
        return;
    }
    
    if (!title || !artist) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const description = `${artist} - ${memory}`;
    uploadToCloudinary(file, title, description, musicDate, 'audio', 'music');
    hideModal(document.getElementById('add-music-modal'));
}

function handleAddTimeline() {
    const date = document.getElementById('timeline-date').value;
    const title = document.getElementById('timeline-title').value;
    const description = document.getElementById('timeline-description').value;
    
    if (!date || !title || !description) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const newTimeline = {
        id: Date.now(),
        date,
        title,
        description,
        createdAt: new Date().toISOString()
    };
    
    appData.timeline.push(newTimeline);
    saveData();
    renderTimeline();
    hideModal(document.getElementById('add-timeline-modal'));
    showNotification('Timeline event added successfully!', 'success');
    resetForm('add-timeline-modal');
}

function handleAddSecret() {
    const title = document.getElementById('secret-title').value;
    const content = document.getElementById('secret-content').value;
    
    if (!title || !content) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const newSecret = {
        id: Date.now(),
        title,
        content,
        unlocked: false,
        createdAt: new Date().toISOString()
    };
    
    appData.secrets.push(newSecret);
    saveData();
    renderSecrets();
    hideModal(document.getElementById('add-secret-modal'));
    showNotification('Secret message added successfully!', 'success');
    resetForm('add-secret-modal');
}

function handleAddReason() {
    const content = document.getElementById('reason-content').value;
    
    if (!content) {
        showNotification('Please enter a reason', 'error');
        return;
    }
    
    const newReason = {
        id: Date.now(),
        content,
        createdAt: new Date().toISOString()
    };
    
    appData.reasons.push(newReason);
    saveData();
    renderReasons();
    hideModal(document.getElementById('add-reason-modal'));
    showNotification('Reason added successfully!', 'success');
    resetForm('add-reason-modal');
}

function handleAddWish() {
    const title = document.getElementById('wish-title').value;
    const description = document.getElementById('wish-description').value;
    const priority = document.getElementById('wish-priority').value;
    
    if (!title || !description) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    const newWish = {
        id: Date.now(),
        title,
        description,
        priority,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    appData.wishes.push(newWish);
    saveData();
    renderWishes();
    hideModal(document.getElementById('add-wish-modal'));
    showNotification('Wish added successfully!', 'success');
    resetForm('add-wish-modal');
}

// Cloudinary Upload
function uploadToCloudinary(file, title, description, itemDate, type, category) {
    const uploadModal = document.getElementById('upload-modal');
    const progressBar = document.querySelector('.progress');
    const uploadStatus = document.getElementById('upload-status');
    
    showModal('upload-modal');
    progressBar.style.width = '0%';
    uploadStatus.textContent = 'Starting upload...';
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
    formData.append('cloud_name', CLOUDINARY_CONFIG.cloudName);
    
    const xhr = new XMLHttpRequest();
    
    xhr.upload.addEventListener('progress', function(e) {
        if (e.lengthComputable) {
            const percentComplete = (e.loaded / e.total) * 100;
            progressBar.style.width = percentComplete + '%';
            uploadStatus.textContent = `Uploading... ${Math.round(percentComplete)}%`;
        }
    });
    
    xhr.addEventListener('load', function() {
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            
            const newItem = {
                id: Date.now(),
                type: type,
                url: response.secure_url,
                title: title,
                description: description,
                date: itemDate || new Date().toISOString().split('T')[0],
                publicId: response.public_id
            };
            
            // Add to appropriate category
            switch(category) {
                case 'media':
                    appData.media.push(newItem);
                    saveData();
                    renderMedia();
                    break;
                case 'voiceNotes':
                    appData.voiceNotes.push(newItem);
                    saveData();
                    renderVoiceNotes();
                    break;
                case 'music':
                    appData.music.push(newItem);
                    saveData();
                    renderMusic();
                    break;
            }
            
            uploadStatus.textContent = '✅ Upload completed!';
            setTimeout(() => {
                hideModal(uploadModal);
                showNotification(`${category} uploaded successfully!`, 'success');
                resetMediaForm();
            }, 1000);
            
        } else {
            uploadStatus.textContent = '❌ Upload failed, please try again';
            setTimeout(() => {
                hideModal(uploadModal);
                showNotification('Upload failed', 'error');
            }, 2000);
        }
    });
    
    xhr.addEventListener('error', function() {
        uploadStatus.textContent = '❌ Connection error';
        setTimeout(() => {
            hideModal(uploadModal);
            showNotification('Connection error', 'error');
        }, 2000);
    });
    
    window.currentUpload = xhr;
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/upload`);
    xhr.send(formData);
}

function cancelUpload() {
    if (window.currentUpload) {
        window.currentUpload.abort();
    }
    hideModal(document.getElementById('upload-modal'));
    showNotification('Upload cancelled', 'warning');
}

// Delete from Cloudinary - FIXED FUNCTION
function deleteFromCloudinary(publicId) {
    if (!publicId) return Promise.resolve();
    
    return new Promise((resolve, reject) => {
        const formData = new FormData();
        formData.append('public_id', publicId);
        formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
        
        fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/destroy`, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(result => {
            console.log('Cloudinary delete result:', result);
            resolve(result);
        })
        .catch(error => {
            console.error('Error deleting from Cloudinary:', error);
            reject(error);
        });
    });
}

// Render Data
function renderData() {
    document.getElementById('birthday-text').textContent = appData.birthdayMessage;
    renderMedia();
    renderNotes();
    renderVoiceNotes();
    renderMusic();
    renderTimeline();
    renderSecrets();
    renderReasons();
    renderWishes();
}

// Render Media - FIXED DELETE FUNCTIONALITY
function renderMedia() {
    const container = document.getElementById('media-container');
    
    if (appData.media.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-images"></i>
                <h3>No media yet</h3>
                <p>Click the + button to add your first photo or video</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appData.media.map(media => `
        <div class="media-item" data-id="${media.id}">
            <button class="delete-btn" onclick="deleteMediaItem(${media.id})">
                <i class="fas fa-trash"></i>
            </button>
            ${media.type === 'image' ? 
                `<img src="${media.url}" alt="${media.title}" onclick="showImageModal('${media.url}', '${media.title}', '${media.description || ''}')">` : 
                `<video controls><source src="${media.url}" type="video/mp4"></video>`
            }
            <div class="media-content">
                <div class="media-title">${media.title}</div>
                ${media.description ? `<div class="media-description">${media.description}</div>` : ''}
                ${media.date ? `<div class="media-date">${formatDate(media.date)}</div>` : ''}
            </div>
        </div>
    `).join('');
}

// Delete Media Item - FIXED FUNCTION
async function deleteMediaItem(id) {
    if (!confirm('Are you sure you want to delete this media?')) return;
    
    const mediaItem = appData.media.find(item => item.id === id);
    if (!mediaItem) return;
    
    try {
        // Delete from Cloudinary if publicId exists
        if (mediaItem.publicId) {
            await deleteFromCloudinary(mediaItem.publicId);
        }
        
        // Remove from local data
        appData.media = appData.media.filter(item => item.id !== id);
        saveData();
        renderMedia();
        showNotification('Media deleted successfully', 'success');
    } catch (error) {
        console.error('Error deleting media:', error);
        // Still remove from local data even if Cloudinary delete fails
        appData.media = appData.media.filter(item => item.id !== id);
        saveData();
        renderMedia();
        showNotification('Media deleted locally (Cloudinary error)', 'warning');
    }
}

// Render Notes
function renderNotes() {
    const container = document.getElementById('notes-container');
    
    if (appData.notes.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-sticky-note"></i>
                <h3>No love notes yet</h3>
                <p>Click the + button to add your first love note</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appData.notes.map(note => `
        <div class="note-item" data-id="${note.id}">
            <button class="delete-btn" onclick="deleteItem('notes', ${note.id})">
                <i class="fas fa-trash"></i>
            </button>
            <div class="note-title">${note.title}</div>
            <div class="note-content">${note.content}</div>
            ${note.date ? `<div class="note-date">${formatDate(note.date)}</div>` : ''}
        </div>
    `).join('');
}

// Render Voice Notes
function renderVoiceNotes() {
    const container = document.getElementById('voice-container');
    
    if (appData.voiceNotes.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-microphone"></i>
                <h3>No voice messages yet</h3>
                <p>Click the + button to add your first voice message</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appData.voiceNotes.map(voice => `
        <div class="voice-item" data-id="${voice.id}">
            <button class="delete-btn" onclick="deleteVoiceItem(${voice.id})">
                <i class="fas fa-trash"></i>
            </button>
            <div class="note-title">${voice.title}</div>
            ${voice.description ? `<div class="note-content">${voice.description}</div>` : ''}
            <audio controls class="audio-player">
                <source src="${voice.url}" type="audio/mpeg">
                Your browser does not support the audio element.
            </audio>
            ${voice.date ? `<div class="note-date">${formatDate(voice.date)}</div>` : ''}
        </div>
    `).join('');
}

// Delete Voice Item - FIXED FUNCTION
async function deleteVoiceItem(id) {
    if (!confirm('Are you sure you want to delete this voice message?')) return;
    
    const voiceItem = appData.voiceNotes.find(item => item.id === id);
    if (!voiceItem) return;
    
    try {
        // Delete from Cloudinary if publicId exists
        if (voiceItem.publicId) {
            await deleteFromCloudinary(voiceItem.publicId);
        }
        
        // Remove from local data
        appData.voiceNotes = appData.voiceNotes.filter(item => item.id !== id);
        saveData();
        renderVoiceNotes();
        showNotification('Voice message deleted successfully', 'success');
    } catch (error) {
        console.error('Error deleting voice message:', error);
        // Still remove from local data even if Cloudinary delete fails
        appData.voiceNotes = appData.voiceNotes.filter(item => item.id !== id);
        saveData();
        renderVoiceNotes();
        showNotification('Voice message deleted locally (Cloudinary error)', 'warning');
    }
}

// Render Music
function renderMusic() {
    const container = document.getElementById('music-container');
    
    if (appData.music.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-music"></i>
                <h3>No music yet</h3>
                <p>Click the + button to add your first song</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appData.music.map(music => `
        <div class="music-item" data-id="${music.id}">
            <button class="delete-btn" onclick="deleteMusicItem(${music.id})">
                <i class="fas fa-trash"></i>
            </button>
            <div class="note-title">${music.title}</div>
            <div class="note-content">${music.description}</div>
            <audio controls class="audio-player">
                <source src="${music.url}" type="audio/mpeg">
                Your browser does not support the audio element.
            </audio>
            ${music.date ? `<div class="note-date">${formatDate(music.date)}</div>` : ''}
        </div>
    `).join('');
}

// Delete Music Item - FIXED FUNCTION
async function deleteMusicItem(id) {
    if (!confirm('Are you sure you want to delete this music?')) return;
    
    const musicItem = appData.music.find(item => item.id === id);
    if (!musicItem) return;
    
    try {
        // Delete from Cloudinary if publicId exists
        if (musicItem.publicId) {
            await deleteFromCloudinary(musicItem.publicId);
        }
        
        // Remove from local data
        appData.music = appData.music.filter(item => item.id !== id);
        saveData();
        renderMusic();
        showNotification('Music deleted successfully', 'success');
    } catch (error) {
        console.error('Error deleting music:', error);
        // Still remove from local data even if Cloudinary delete fails
        appData.music = appData.music.filter(item => item.id !== id);
        saveData();
        renderMusic();
        showNotification('Music deleted locally (Cloudinary error)', 'warning');
    }
}

// Render Timeline
function renderTimeline() {
    const container = document.getElementById('timeline-container');
    
    if (appData.timeline.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-history"></i>
                <h3>No timeline events yet</h3>
                <p>Click the + button to add your first timeline event</p>
            </div>
        `;
        return;
    }
    
    // Sort timeline by date
    const sortedTimeline = [...appData.timeline].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    container.innerHTML = sortedTimeline.map((item, index) => `
        <div class="timeline-item" data-id="${item.id}">
            <div class="timeline-marker"></div>
            <div class="timeline-content">
                <button class="delete-btn" onclick="deleteItem('timeline', ${item.id})" style="top: 1rem; right: 1rem;">
                    <i class="fas fa-trash"></i>
                </button>
                <div class="timeline-date">
                    <i class="fas fa-calendar"></i>
                    ${formatDate(item.date)}
                </div>
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-description">${item.description}</div>
            </div>
        </div>
    `).join('');
}

// Render Secrets
function renderSecrets() {
    const container = document.getElementById('secrets-container');
    
    if (appData.secrets.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-lock"></i>
                <h3>No secret messages yet</h3>
                <p>Click the + button to add your first secret message</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appData.secrets.map(secret => {
        if (secret.unlocked) {
            return `
                <div class="secret-item" data-id="${secret.id}">
                    <button class="delete-btn" onclick="deleteItem('secrets', ${secret.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                    <div class="note-title">${secret.title}</div>
                    <div class="note-content">${secret.content}</div>
                </div>
            `;
        } else {
            return `
                <div class="secret-item locked-secret" onclick="unlockSecret(${secret.id})">
                    <div class="lock-icon">
                        <i class="fas fa-lock"></i>
                    </div>
                    <div class="note-title">Secret Message</div>
                    <div class="note-content">Click to unlock this secret message</div>
                </div>
            `;
        }
    }).join('');
}

// Render Reasons
function renderReasons() {
    const container = document.getElementById('reasons-container');
    
    if (appData.reasons.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-heart"></i>
                <h3>No reasons yet</h3>
                <p>Click the + button to add your first reason</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appData.reasons.map(reason => `
        <div class="reason-item" data-id="${reason.id}">
            <button class="delete-btn" onclick="deleteItem('reasons', ${reason.id})">
                <i class="fas fa-trash"></i>
            </button>
            <div class="note-content">${reason.content}</div>
        </div>
    `).join('');
}

// Render Wishes
function renderWishes() {
    const container = document.getElementById('wishes-container');
    
    if (appData.wishes.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-star"></i>
                <h3>No wishes yet</h3>
                <p>Click the + button to add your first wish</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appData.wishes.map(wish => `
        <div class="wish-item ${wish.priority}" data-id="${wish.id}">
            <button class="delete-btn" onclick="deleteItem('wishes', ${wish.id})">
                <i class="fas fa-trash"></i>
            </button>
            <div class="note-title">${wish.title}</div>
            <div class="note-content">${wish.description}</div>
            <div class="note-date">Priority: ${wish.priority}</div>
        </div>
    `).join('');
}

// Delete Item (for non-media items)
function deleteItem(category, id) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    appData[category] = appData[category].filter(item => item.id !== id);
    saveData();
    
    // Re-render the appropriate section
    switch(category) {
        case 'notes': renderNotes(); break;
        case 'timeline': renderTimeline(); break;
        case 'secrets': renderSecrets(); break;
        case 'reasons': renderReasons(); break;
        case 'wishes': renderWishes(); break;
    }
    
    showNotification('Item deleted successfully', 'success');
}

// Unlock Secret
function unlockSecret(id) {
    appData.currentSecretId = id;
    showModal('secret-modal');
}

// Secret Messages
function checkSecretPassword() {
    const password = document.getElementById('secret-password-input').value;
    const errorElement = document.getElementById('secret-password-error');
    
    if (password === "you love me more") {
        hideModal(document.getElementById('secret-modal'));
        document.getElementById('secret-password-input').value = '';
        errorElement.textContent = '';
        
        if (appData.currentSecretId) {
            const secret = appData.secrets.find(s => s.id === appData.currentSecretId);
            if (secret) {
                secret.unlocked = true;
                saveData();
                renderSecrets();
                showNotification('Secret message unlocked!', 'success');
            }
            appData.currentSecretId = null;
        }
    } else {
        errorElement.textContent = 'Incorrect password';
    }
}

// Image Modal
function showImageModal(url, title, description) {
    document.getElementById('modal-image').src = url;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-description').textContent = description;
    showModal('image-modal');
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function resetMediaForm() {
    document.getElementById('media-file').value = '';
    document.getElementById('media-title').value = '';
    document.getElementById('media-description').value = '';
    document.getElementById('media-date').value = '';
}

function resetForm(modalId) {
    const modal = document.getElementById(modalId);
    modal.querySelectorAll('input, textarea').forEach(input => {
        if (input.type !== 'button' && input.type !== 'submit') {
            input.value = '';
        }
    });
}

// Make functions globally available
window.deleteMediaItem = deleteMediaItem;
window.deleteVoiceItem = deleteVoiceItem;
window.deleteMusicItem = deleteMusicItem;
window.deleteItem = deleteItem;
window.showImageModal = showImageModal;
window.unlockSecret = unlockSecret;