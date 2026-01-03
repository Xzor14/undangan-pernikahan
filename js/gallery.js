// Gallery Configuration and Management
class GalleryManager {
    constructor() {
        this.galleryData = [
            {
                src: 'assets/images/bg-cover.jpg',
                thumb: 'assets/images/bg-cover.jpg',
                title: 'Pertemuan Pertama',
                desc: 'Tempat dimana semua bermulai'
            },
            {
                src: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                title: 'Liburan Bersama',
                desc: 'Momen bahagia di pantai'
            },
            {
                src: 'https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                title: 'Kencan Romantis',
                desc: 'Makan malam spesial'
            },
            {
                src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                title: 'Pre-Wedding',
                desc: 'Sesi foto di taman'
            },
            {
                src: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                title: 'Lamaran',
                desc: 'Momen spesial lamaran'
            },
            {
                src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                thumb: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                title: 'Persiapan Pernikahan',
                desc: 'Mempersiapkan hari bahagia'
            }
        ];
        
        this.init();
    }
    
    init() {
        this.renderGallery();
        this.initLightGallery();
        this.setupViewMore();
    }
    
    renderGallery() {
        const galleryContainer = document.getElementById('gallery-container');
        const lightgalleryContainer = document.getElementById('lightgallery');
        
        if (!galleryContainer || !lightgalleryContainer) return;
        
        // Clear containers
        galleryContainer.innerHTML = '';
        lightgalleryContainer.innerHTML = '';
        
        // Render gallery items
        this.galleryData.forEach((item, index) => {
            // Gallery grid item
            const galleryItem = document.createElement('a');
            galleryItem.className = 'gallery-item';
            galleryItem.href = item.src;
            galleryItem.dataset.index = index;
            galleryItem.setAttribute('data-aos', 'flip-up');
            galleryItem.setAttribute('data-aos-delay', (index * 100) + 300);
            
            const img = document.createElement('img');
            img.src = item.thumb;
            img.alt = item.title;
            img.className = 'gallery-img';
            img.loading = 'lazy';
            
            const overlay = document.createElement('div');
            overlay.className = 'gallery-overlay';
            overlay.innerHTML = `
                <div style="position: absolute; bottom: 15px; left: 15px; color: white; text-shadow: 0 2px 5px rgba(0,0,0,0.5);">
                    <h4 style="margin-bottom: 5px; font-size: 1rem;">${item.title}</h4>
                    <p style="font-size: 0.8rem; opacity: 0.9;">${item.desc}</p>
                </div>
            `;
            
            galleryItem.appendChild(img);
            galleryItem.appendChild(overlay);
            galleryContainer.appendChild(galleryItem);
            
            // LightGallery item
            const lgItem = document.createElement('a');
            lgItem.href = item.src;
            lgItem.dataset.index = index;
            
            const lgImg = document.createElement('img');
            lgImg.src = item.thumb;
            lgImg.alt = item.title;
            
            lgItem.appendChild(lgImg);
            lightgalleryContainer.appendChild(lgItem);
        });
    }
    
    initLightGallery() {
        const lightGallery = document.getElementById('lightgallery');
        
        if (lightGallery && lightGallery.children.length > 0) {
            lightGallery.addEventListener('click', (e) => {
                e.preventDefault();
                
                const items = Array.from(lightGallery.children).map((child, index) => ({
                    src: child.href,
                    thumb: child.querySelector('img').src,
                    subHtml: `<h4>${this.galleryData[index].title}</h4><p>${this.galleryData[index].desc}</p>`
                }));
                
                // Initialize LightGallery
                const gallery = window.lightGallery(lightGallery, {
                    dynamic: true,
                    dynamicEl: items,
                    download: false,
                    share: false,
                    autoplay: true,
                    pause: 5000,
                    progressBar: true,
                    selector: 'a'
                });
                
                gallery.openGallery(0);
            });
        }
    }
    
    setupViewMore() {
        const viewMoreBtn = document.getElementById('view-more-gallery');
        
        if (viewMoreBtn) {
            viewMoreBtn.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Open first image in gallery
                const lightGallery = document.getElementById('lightgallery');
                if (lightGallery && lightGallery.firstChild) {
                    lightGallery.firstChild.click();
                }
            });
        }
    }
    
    // Method to add custom images
    addCustomImage(src, thumb, title = '', desc = '') {
        this.galleryData.push({ src, thumb, title, desc });
        this.renderGallery();
        this.initLightGallery();
    }
    
    // Method to clear gallery
    clearGallery() {
        this.galleryData = [];
        this.renderGallery();
    }
}

// Initialize gallery when page loads
document.addEventListener('DOMContentLoaded', () => {
    new GalleryManager();
});

// Export for custom usage
window.GalleryManager = GalleryManager;