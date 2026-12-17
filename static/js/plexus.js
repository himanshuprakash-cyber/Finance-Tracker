document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('plexus');
    const ctx = canvas.getContext('2d');
    let width, height;
    let points = [];
    const numPoints = 100;
    const maxDistance = 100;
    
    // Set canvas to window size
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        
        // Reset points if needed
        if (points.length === 0) {
            initPoints();
        }
    }
    
    // Initialize points
    function initPoints() {
        points = [];
        for (let i = 0; i < numPoints; i++) {
            points.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 1,
                vy: (Math.random() - 0.5) * 1
            });
        }
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    let mouse = { x: null, y: null };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    // Main drawing function
    function draw() {
        ctx.clearRect(0, 0, width, height);
        
        // Adapt colors to the current theme
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const pointColor = currentTheme === 'dark' ? '#00ffe0' : '#0068ff';
        const lineBaseColor = currentTheme === 'dark' ? '0,255,224' : '0,104,255';
        const mouseLineColor = currentTheme === 'dark' ? '255,255,255' : '255,255,255';
        
        // Draw points and connections
        points.forEach((p, i) => {
            // Move points
            p.x += p.vx;
            p.y += p.vy;
            
            // Bounce off edges
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;
            
            // Draw point
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = pointColor;
            ctx.fill();
            
            // Connect to other points
            for (let j = i + 1; j < points.length; j++) {
                let dx = p.x - points[j].x;
                let dy = p.y - points[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < maxDistance) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(points[j].x, points[j].y);
                    ctx.strokeStyle = `rgba(${lineBaseColor},${1 - dist / maxDistance})`;
                    ctx.stroke();
                }
            }
            
            // Connect to mouse
            if (mouse.x !== null && mouse.y !== null) {
                let dx = p.x - mouse.x;
                let dy = p.y - mouse.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < maxDistance * 1.5) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(${mouseLineColor},${1 - dist / (maxDistance * 1.5)})`;
                    ctx.stroke();
                }
            }
        });
        
        requestAnimationFrame(draw);
    }
    
    // Start animation
    draw();
});
