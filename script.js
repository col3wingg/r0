$(document).ready(function() {
    $('.scroll-link').on('click', function(e) {
        e.preventDefault();

        const targetId = $(this).attr('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    });
});