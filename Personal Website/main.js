$(document).ready(function () {

    /* ==============================
       SMOOTH SCROLL
    ============================== */

    $('.menu a, .hire-btn, .work-btn, .contact-btn').on('click', function (e) {

        var target = $(this).attr('href');

        if (target && target.startsWith('#')) {

            e.preventDefault();

            var section = $(target);

            if (section.length) {

                $('html, body').animate({
                    scrollTop: section.offset().top - 80
                }, 600);

            }
        }

    });


    /* ==============================
       ACTIVE MENU
    ============================== */

    $('.menu a').on('click', function () {

        $('.menu a').removeClass('active');

        $(this).addClass('active');

    });


    /* ==============================
       TYPING TEXT
    ============================== */

    var textElement = $('.txt-rotate');

    if (textElement.length) {

        var textArray = [
            "Web Designer",
            "Front-End Developer",
            "Website Editing",
            
        ];

        var textIndex = 0;
        var charIndex = 0;
        var deleting = false;


        function typeText() {

            var currentText = textArray[textIndex];

            if (!deleting) {

                textElement.text(
                    currentText.substring(0, charIndex + 1)
                );

                charIndex++;

                if (charIndex === currentText.length) {

                    deleting = true;

                    setTimeout(typeText, 1500);

                    return;
                }

            } else {

                textElement.text(
                    currentText.substring(0, charIndex - 1)
                );

                charIndex--;

                if (charIndex === 0) {

                    deleting = false;

                    textIndex++;

                    if (textIndex >= textArray.length) {
                        textIndex = 0;
                    }

                }
            }

            setTimeout(typeText, deleting ? 50 : 100);
        }


        typeText();

    }


    /* ==============================
       CONTACT FORM
    ============================== */

    $('.contact-form').on('submit', function (e) {

        e.preventDefault();

        alert('Thank you! Your message has been prepared.');

        this.reset();

    });

});