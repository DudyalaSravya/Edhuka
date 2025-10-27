document.addEventListener('DOMContentLoaded', () => {
    const categoryButtons = document.querySelectorAll('.cat-button');
    const videoItems = document.querySelectorAll('.video-item');
    const videoGallery = document.querySelector('.video-gallery');

    /**
     * Filters the video gallery based on the selected category.
     * @param {string} category - The data-category value to filter by.
     */
    function filterVideos(category) {
        let itemsVisible = 0;

        videoItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');

            // Check if the item should be visible
            if (category === 'all' || itemCategory === category) {
                // Ensure the item is visible and count it
                item.classList.remove('hidden');
                itemsVisible++;
            } else {
                // Hide the item
                item.classList.add('hidden');
            }
        });

        // Optional: Add a message if no videos are found
        if (itemsVisible === 0) {
            console.log('No videos found for this category.');
            // You could dynamically insert a "No videos found" message into videoGallery
        }
    }

    // --- Attach event listeners to category buttons ---
    categoryButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const selectedCategory = event.currentTarget.getAttribute('data-category');

            // 1. Update the 'active' state on buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            event.currentTarget.classList.add('active');

            // 2. Filter the videos
            filterVideos(selectedCategory);
        });
    });

    // --- INITIAL LOAD: Filter to 'all' on page load ---
    filterVideos('all');

    // --- EXTENSION IDEA: Add Lightbox/Modal functionality (for extra credit) ---
    // If you add a "lightbox" class to your HTML, you can implement the following:
    /*
    videoItems.forEach(item => {
        item.addEventListener('click', () => {
            // Logic to open a modal/lightbox displaying the full video or a larger view
            alert(`Opening lightbox for: ${item.querySelector('h3').textContent}`);
        });
    });
    */
});