document.addEventListener('DOMContentLoaded', () => {
    const snowContainer = document.getElementById('snow-container');
    const numberOfSnowflakes = 50; // Số lượng bông tuyết

    for (let i = 0; i < numberOfSnowflakes; i++) {
        createSnowflake();
    }

    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❅'; // Ký hiệu bông tuyết

        // Vị trí ngẫu nhiên
        const startX = Math.random() * window.innerWidth;
        snowflake.style.left = `${startX}px`;

        // Kích thước ngẫu nhiên
        const size = Math.random() * 1.5 + 0.5; // từ 0.5em đến 2em
        snowflake.style.fontSize = `${size}em`;

        // Tốc độ và thời gian rơi ngẫu nhiên
        const duration = Math.random() * 10 + 5; // từ 5s đến 15s
        const delay = Math.random() * 10; // Thời gian chờ trước khi bắt đầu
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.animationDelay = `${delay}s`;

        // Thêm keyframes vào style của snowflake để tạo hiệu ứng lắc lư
        const fallAnimation = `fall-${i}`;
        const styleSheet = document.styleSheets[0];
        const endY = window.innerHeight + 10;
        
        // Thêm keyframes riêng cho mỗi bông tuyết để tạo sự đa dạng
        const keyframes = `
            @keyframes ${fallAnimation} {
                0% {
                    transform: translate(0, 0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: translate(${Math.random() * 100 - 50}px, ${endY / 2}px) rotate(${Math.random() * 360}deg);
                    opacity: 0.8;
                }
                100% {
                    transform: translate(0, ${endY}px) rotate(360deg);
                    opacity: 0.6;
                }
            }
        `;
        styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
        snowflake.style.animationName = fallAnimation;


        snowContainer.appendChild(snowflake);

        // Xóa bông tuyết sau khi rơi xong để tiết kiệm tài nguyên
        snowflake.addEventListener('animationend', () => {
            snowflake.remove();
            createSnowflake(); // Tạo bông tuyết mới
        });
    }

    // Điều chỉnh lại vị trí khi resize màn hình
    window.addEventListener('resize', () => {
        // Tái tạo lại tuyết khi resize để tránh lỗi vị trí
        snowContainer.innerHTML = '';
        for (let i = 0; i < numberOfSnowflakes; i++) {
            createSnowflake();
        }
    });
});