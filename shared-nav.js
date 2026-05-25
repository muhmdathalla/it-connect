// ITConnect System Engine — Premium Monochrome Edition
(function() {
  // Initialize LocalStorage Data Store schemas if missing
  if (!localStorage.getItem('itc_initialized')) {
    const initialProjects = [
      { id: 'p1', title: 'Website Toko Online UMKM Bandung', client: 'UMKM Bandung', budget: 3000000, duration: '3 Minggu', tags: ['React', 'Node.js', 'MySQL'], description: 'Membangun platform e-commerce minimalis responsif lengkap dengan katalog produk dinamis, keranjang belanja terintegrasi, dan gateway pembayaran lokal.', applicants: 8 },
      { id: 'p2', title: 'Aplikasi Presensi GPS Mahasiswa Magang Pemda', client: 'Dinas Kominfo Kota', budget: 5000000, duration: '4 Minggu', tags: ['Flutter', 'Laravel', 'PostgreSQL'], description: 'Sistem absensi berbasis geofencing GPS real-time untuk mencatat kehadiran harian mahasiswa magang beserta modul pelaporan otomatis format Excel.', applicants: 12 },
      { id: 'p3', title: 'Dashboard Analitik Penjualan Real-time F&B', client: 'Warung Kopi Nusantara', budget: 2200000, duration: '2 Minggu', tags: ['Python', 'Pandas', 'Streamlit'], description: 'Membuat visualisasi analitik interaktif data penjualan harian, tren performa mingguan, serta model prediksi restock bahan baku esensial.', applicants: 4 }
    ];
    
    const initialPortfolio = [
      { id: 'r1', name: 'smart-library-perpus-pintas', desc: 'Sistem otomasi manajemen sirkulasi buku cerdas berbasis web terintegrasi sistem katalog otomatis.', lang: 'TypeScript', stars: 14 },
      { id: 'r2', name: 'soetoredjo-family-portal', desc: 'Full-stack platform portal keluarga besar dengan CMS internal modern dan galeri dokumentasi arsip responsif.', lang: 'PHP / Laravel', stars: 9 }
    ];
    
    const initialPartnerships = [
      { id: 'c1', title: 'Startup Platform EduTech Baru', roles: 'UI Designer, Backend Dev', desc: 'Mengembangkan MVP platform pendidikan kolaboratif mahasiswa. Basis arsitektur mikroservis.', partnersCount: 2 },
      { id: 'c2', title: 'AI Chatbot Integrasi Whatsapp Customer Support', roles: 'ML Engineer / Python Expert', desc: 'Pembuatan kecerdasan bot otomatis penawab kendala transaksi pelanggan UMKM menggunakan NLP lokal.', partnersCount: 1 }
    ];

    const initialActiveProject = {
      title: 'Sistem Antrean Klinik Web',
      client: 'Dr. Suwandi',
      budget: 1200000,
      progress: 75,
      escrowStatus: 'Ditahan (Escrow)',
      milestones: [
        { name: 'Setup database & skema arsitektur API', done: true },
        { name: 'Autentikasi modul & manajemen antrean pasien', done: true },
        { name: 'Integrasi endpoint modul pembayaran utama', done: false },
        { name: 'Pengujian alpha menyeluruh & serah terima deployment', done: false }
      ]
    };

    localStorage.setItem('itc_projects', JSON.stringify(initialProjects));
    localStorage.setItem('itc_portfolio', JSON.stringify(initialPortfolio));
    localStorage.setItem('itc_partnerships', JSON.stringify(initialPartnerships));
    localStorage.setItem('itc_active_project', JSON.stringify(initialActiveProject));
    localStorage.setItem('itc_total_earnings', '3200000');
    localStorage.setItem('itc_initialized', 'true');
  }

  const PAGES = [
    { id: 'dashboard', label: 'Dashboard', icon: '⊞', href: 'dashboard.html' },
    { id: 'projects', label: 'Cari Proyek', icon: '🔍', href: 'projects.html' },
    { id: 'portfolio', label: 'Portofolio', icon: '📁', href: 'portofolio.html' },
    { id: 'collab', label: 'Kolaborasi', icon: '🤝', href: 'collab.html' },
    { id: 'chat', label: 'Chat Room', icon: '💬', href: 'chat.html', badgeKey: 'itc_unread_chat' },
    { id: 'payment', label: 'Manajemen Escrow', icon: '💳', href: 'payment.html' }
  ];

  window.buildNav = function(activePageId, titleText, subtitleText) {
    // Inject structural container to wrap pristine template injection
    const originalApp = document.getElementById('app');
    
    const appShell = document.createElement('div');
    appShell.className = 'app-shell';
    
    // Build Sidebar
    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    
    let menuHTML = '';
    PAGES.forEach(p => {
      const activeClass = p.id === activePageId ? 'active' : '';
      let badgeHTML = '';
      if (p.badgeKey) {
        const val = localStorage.getItem(p.badgeKey) || '2';
        if (val && val !== '0') badgeHTML = `<span class="nav-badge">${val}</span>`;
      }
      menuHTML += `
        <a href="${p.href}" class="nav-item ${activeClass}">
          <span>${p.icon}</span>
          <span>${p.label}</span>
          ${badgeHTML}
        </a>
      `;
    });

    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <div class="sidebar-logo-box">IT</div>
        <span>ITConnect</span>
      </div>
      <div class="nav-section-title">Menu Utama</div>
      <nav class="nav-menu">${menuHTML}</nav>
      
      <div class="nav-section-title">Aksi Sistem</div>
      <nav class="nav-menu">
        <a href="index.html" class="nav-item" onclick="localStorage.clear()">
          <span>🚪</span>
          <span>Keluar Sesi</span>
        </a>
      </nav>
      
      <div class="sidebar-footer">
        <div class="user-profile-widget" onclick="window.location.href='portofolio.html'">
          <div class="avatar">MA</div>
          <div class="user-meta-info">
            <div class="user-meta-name">M. Athalla Bagaskara</div>
            <div class="user-meta-sub">Informatika · NIM 123240212</div>
          </div>
        </div>
      </div>
    `;

    // Build Viewport Area
    const viewport = document.createElement('div');
    viewport.className = 'main-viewport';
    
    // Topbar construction
    const topbar = document.createElement('header');
    topbar.className = 'top-navbar';
    topbar.innerHTML = `
      <div class="global-search-bar">
        <span>🔍</span>
        <input type="text" placeholder="Cari penawaran, skill dev, atau tim partner...">
        <span class="shortcut-indicator">⌘K</span>
      </div>
      <div class="top-navbar-actions">
        <button class="action-icon-btn" onclick="showToast('Sistem sinkronisasi aman terverifikasi.', 'success')">🔔</button>
        <button class="action-icon-btn" onclick="window.location.href='portofolio.html'">⚙️</button>
      </div>
    `;
    
    const contentArea = document.createElement('main');
    contentArea.className = 'content-area';
    
    contentArea.innerHTML = `
      <div class="view-header">
        <h1 class="view-title">${titleText}</h1>
        <p class="view-subtitle">${subtitleText}</p>
      </div>
      <div id="view-mount-point"></div>
    `;
    
    viewport.appendChild(topbar);
    viewport.appendChild(contentArea);
    
    appShell.appendChild(sidebar);
    appShell.appendChild(viewport);
    
    document.body.appendChild(appShell);
    
    const mount = document.getElementById('view-mount-point');
    if (originalApp) {
      mount.appendChild(originalApp);
    }
  };

  // Toast system notification architecture
  window.showToast = function(message, type = 'info') {
    let tray = document.getElementById('toast-alerts-tray');
    if (!tray) {
      tray = document.createElement('div');
      tray.id = 'toast-alerts-tray';
      tray.className = 'toast-alerts-tray';
      document.body.appendChild(tray);
    }
    const card = document.createElement('div');
    card.className = 'toast-card';
    card.innerHTML = `<span>⚡</span> <span>${message}</span>`;
    tray.appendChild(card);
    
    setTimeout(() => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(15px)';
      card.style.transition = 'all 0.3s ease';
      setTimeout(() => card.remove(), 300);
    }, 4000);
  };

  // Global unexpected runtime script failure capture boundary
  window.addEventListener('error', function(e) {
    showToast(`Pengecualian Sistem: ${e.message}`, 'error');
  });

})();
