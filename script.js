document.addEventListener('DOMContentLoaded', () => {
    const menuBtnDesktop = document.querySelector('.menu-btn-desktop');
    const menuBtnMobile = document.querySelector('.menu-btn-mobile');
    const sidebar = document.querySelector('.sidebar');
    const playPauseBtn = document.querySelector('.play-pause-btn');
    const equalizer = document.querySelector('.equalizer');
    const overlay = document.querySelector('.overlay');
    const mainContent = document.querySelector('.main-content');

    // Desktop sidebar collapse/expand functionality
    if (menuBtnDesktop) {
        menuBtnDesktop.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            if (window.innerWidth > 768) {
                mainContent.style.marginLeft = sidebar.classList.contains('collapsed') ? '110px' : '290px';
            }
        });
    }

    // Mobile sidebar functionality
    if (menuBtnMobile) {
        menuBtnMobile.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        });
    }

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Play/Pause button logic with animation
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (playPauseBtn.classList.contains('fa-play')) {
                playPauseBtn.classList.remove('fa-play');
                playPauseBtn.classList.add('fa-pause');
                equalizer.classList.add('playing');
            } else {
                playPauseBtn.classList.remove('fa-pause');
                playPauseBtn.classList.add('fa-play');
                equalizer.classList.remove('playing');
            }
        });
    }
});