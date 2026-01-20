function scrollCarousel(distance) {
    const container = document.getElementById('scroll-container');
    
    if (!container) return; 

    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const currentScroll = container.scrollLeft;


    if (distance > 0 && (currentScroll + clientWidth) >= scrollWidth - 10) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
    } 

    else if (distance < 0 && currentScroll <= 0) {
        container.scrollTo({ left: scrollWidth, behavior: 'smooth' });
    } 

    else {
        container.scrollBy({ left: distance, behavior: 'smooth' });
    }
}