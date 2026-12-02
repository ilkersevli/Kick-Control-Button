window.addEventListener('load', function () {
    const checkForVideoContainer = () => {
        const videoContainer = document.querySelector('#injected-embedded-channel-player-video');

        if (videoContainer) {
            console.log('Video kapsayıcısı bulundu!');

            // Sabit bir kapsayıcı oluştur
            const buttonContainer = document.createElement('div');
            buttonContainer.style.position = 'absolute';
            buttonContainer.style.bottom = '10px';
            buttonContainer.style.left = '50%';
            buttonContainer.style.transform = 'translateX(-50%)';
            buttonContainer.style.zIndex = '1000';
            buttonContainer.style.display = 'flex';
            buttonContainer.style.gap = '10px';
            buttonContainer.style.transition = 'opacity 0.3s';

            // Geri butonunu oluştur
            const backButton = document.createElement('button');
            backButton.innerText = '-5s';
            backButton.style.padding = '10px 15px';
            backButton.style.color = 'white';
            backButton.style.border = 'none';
            backButton.style.borderRadius = '5px';
            backButton.style.cursor = 'pointer';
            backButton.style.fontSize = '16px';
            backButton.style.userSelect = 'none'; // Metin seçimini engelle

            // İleri butonunu oluştur
            const forwardButton = document.createElement('button');
            forwardButton.innerText = '+5s';
            forwardButton.style.padding = '10px 15px';
            forwardButton.style.color = 'white';
            forwardButton.style.border = 'none';
            forwardButton.style.borderRadius = '5px';
            forwardButton.style.cursor = 'pointer';
            forwardButton.style.fontSize = '16px';
            forwardButton.style.userSelect = 'none'; // Metin seçimini engelle

            buttonContainer.appendChild(backButton);
            buttonContainer.appendChild(forwardButton);

            // Video elementini bulun
            const video = document.querySelector('video');
            if (video) {
                // Buton işlevleri
                backButton.addEventListener('click', () => {
                    video.currentTime = Math.max(0, video.currentTime - 5);
                });

                forwardButton.addEventListener('click', () => {
                    video.currentTime = Math.min(video.duration, video.currentTime + 5);
                });
            } else {
                console.error('Video elementi bulunamadı!');
            }

            // Kapsayıcıyı video oynatıcıya ekle
            videoContainer.appendChild(buttonContainer);

            // Gizlenme/görünme zamanlayıcısı
            let hideTimeout;

            const resetHideTimer = () => {
                clearTimeout(hideTimeout);
                buttonContainer.style.opacity = '1';
                hideTimeout = setTimeout(() => {
                    buttonContainer.style.opacity = '0';
                }, 1000);
            };

            resetHideTimer();

            document.addEventListener('mousemove', resetHideTimer);

            buttonContainer.addEventListener('mouseenter', () => {
                clearTimeout(hideTimeout);
                buttonContainer.style.opacity = '1';
            });

            buttonContainer.addEventListener('mouseleave', resetHideTimer);

            // Tam ekran modunu algıla
            const handleFullscreenChange = () => {
                const isFullscreen =
                    document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement;

                if (isFullscreen && videoContainer.contains(buttonContainer)) {
                    document.fullscreenElement.appendChild(buttonContainer);
                } else if (!isFullscreen && videoContainer.contains(buttonContainer) === false) {
                    videoContainer.appendChild(buttonContainer);
                }
            };

            document.addEventListener('fullscreenchange', handleFullscreenChange);
            document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
            document.addEventListener('mozfullscreenchange', handleFullscreenChange);

            observer.disconnect();
        } else {
            console.log('Video kapsayıcısı hâlâ bulunamadı, tekrar kontrol ediliyor...');
        }
    };

    const observer = new MutationObserver(checkForVideoContainer);
    observer.observe(document.body, { childList: true, subtree: true });

    checkForVideoContainer();
});
