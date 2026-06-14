// ============================================
// SCRIPT UNTUK SEMUA HALAMAN (Home, Tujuan, Fenomena, Etika, Kesimpulan)
// ============================================

// 1. Fungsi untuk Login Simulasi
document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert("🔓 Selamat datang, Warga Bijak! Mari bersama kita jaga etika diskusi sesuai sila ke-4.");
        });
    }

    // 2. Set active menu berdasarkan halaman saat ini
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else if (currentPage === 'index.html' && href === 'index.html') {
            link.classList.add('active');
        } else if (currentPage === '' && href === 'index.html') {
            link.classList.add('active');
        }
    });

    // 3. Inisialisasi forum diskusi hanya jika ada di halaman etika.html
    initForumDiskusi();
});

// 4. Fungsi untuk Forum Diskusi Sehat (hanya berjalan jika elemennya ada)
function initForumDiskusi() {
    const commentInput = document.getElementById('commentInput');
    const postBtn = document.getElementById('postComment');
    const forumContainer = document.getElementById('forumComments');

    // Jika elemen forum tidak ada, hentikan fungsi
    if (!commentInput || !postBtn || !forumContainer) {
        return;
    }

    // Filter kata kasar (toxic words)
    const toxicPatterns = /(bego|tolol|idiot|goblok|dungu|sialan|bangsat|kasar|brengsek|anjing|setan|memek|kontol|ngentot|ampas|goblokkk|tololll)/i;

    // Fungsi escape HTML untuk keamanan
    function escapeHtml(str) {
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        }).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function(c) {
            return c;
        });
    }

    // Fungsi menambah komentar
    function addComment(commentText, userName = "Warga Bijak") {
        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment-item';
        commentDiv.innerHTML = `👤 <strong>${escapeHtml(userName)}</strong> : “${escapeHtml(commentText)}”`;
        forumContainer.appendChild(commentDiv);
        forumContainer.scrollTop = forumContainer.scrollHeight;
    }

    // Event klik tombol kirim
    postBtn.addEventListener('click', () => {
        let rawText = commentInput.value.trim();
        
        if (rawText === "") {
            alert("Silakan tulis opini Anda terlebih dahulu.");
            return;
        }
        
        if (toxicPatterns.test(rawText)) {
            alert("⚠️ Komentar mengandung kata kasar/tidak santun. Sila ke-4 menjunjung hikmat kebijaksanaan. Harap gunakan bahasa yang baik!");
            return;
        }
        
        // Daftar nama random untuk menjaga anonimitas positif
        const namesList = ["Pejuang Musyawarah", "Putri Bijak", "Netizen Santun", "Anak Pancasila", "Sahabat Diskusi", "Warga Bijak", "Pendengar Setia"];
        const randomName = namesList[Math.floor(Math.random() * namesList.length)];
        
        addComment(rawText, randomName);
        commentInput.value = "";
        
        // Tampilkan notifikasi sukses
        const notif = document.createElement('div');
        notif.innerText = "✅ Komentar santun telah ditambahkan. Terima kasih telah berkontribusi pada budaya musyawarah!";
        notif.style.background = "#d4e2c5";
        notif.style.padding = "8px";
        notif.style.borderRadius = "40px";
        notif.style.marginTop = "8px";
        notif.style.fontSize = "0.8rem";
        notif.style.textAlign = "center";
        
        const parent = postBtn.parentNode;
        const oldNotif = parent.querySelector('.temp-notif');
        if(oldNotif) oldNotif.remove();
        notif.classList.add('temp-notif');
        parent.appendChild(notif);
        
        setTimeout(() => notif.remove(), 2500);
    });

    // Optional: Tombol Enter untuk mengirim komentar
    commentInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            postBtn.click();
        }
    });
}

// 5. Smooth scroll untuk anchor link (jika ada)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});