function scrollCarousel(distance) {
    const container = document.getElementById('scroll-container');
    
    // Check if container exists to prevent errors
    if (!container) return; 

    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const currentScroll = container.scrollLeft;

    // Loop back to start if at the end and going right
    if (distance > 0 && (currentScroll + clientWidth) >= scrollWidth - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
    } 
    // Loop to end if at the start and going left
    else if (distance < 0 && currentScroll <= 0) {
        container.scrollTo({ left: scrollWidth, behavior: 'smooth' });
    } 
    // Regular scroll
    else {
        container.scrollBy({ left: distance, behavior: 'smooth' });
    }
}