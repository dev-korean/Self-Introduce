AOS.init();

const span = document.querySelector("main h2 span.editable");
const typing = new Typewriter(span, {
    strings: [
        "Programming",
        "Web Develop",
        "Music",
        "Computer",
        "Video Editing",
    ],
    delay: 100,
    loop: true,
    autoStart: true,
});

$("main .swiper-slide span.anime").each(function () {
    const $text = $(this);
    const text = $text.text();

    $text.empty();

    [...text].forEach((char, index) => {
        if (char === " ") {
            $text.append(" ");
            return;
        }

        $("<span>")
            .text(char)
            .css("animation-delay", `${index * 0.05}s`)
            .appendTo($text);
    });
});

const $mainVideo = $("main > video");

function updateParallax() {
    const scrollY = window.scrollY || window.pageYOffset;
    const offsetY = scrollY * 0.3;

    $mainVideo.css("transform", `translate3d(0, ${offsetY}px, 0)`);
}

$(document).ready(function () {
    // 햄버거 버튼 클릭 시 active 클래스 토글
    $("button.menu").on("click", function (e) {
        e.stopPropagation();
        $(".links").toggleClass("active");
    });

    // 메뉴 외부 클릭 시 Fade/Resize Out 되며 닫힘
    $(document).on("click", function (e) {
        if (!$(e.target).closest("nav").length) {
            $(".links").removeClass("active");
        }
    });

    // ESC 키 누르면 닫기
    $(document).on("keydown", function (e) {
        if (e.key === "Escape") {
            $(".links").removeClass("active");
        }
    });

    let ticking = false;

    $(window).on("scroll resize", function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    });

    updateParallax();
});

$("#themeToggleButton").on("change", function () {
    if ($(this).is(":checked")) {
        $(".theme-toggle-switch .slider").css("background-color", "#52525c");
        $("body").addClass("dark-mode"); // 예시: body에 클래스 추가
        const $icon = $(".material-icons.icon-moon");
        $icon.addClass("blink");
        $icon.one("animationend", function () {
            $(this).removeClass("blink");
        });
    } else {
        $(".theme-toggle-switch .slider").css("background-color", "#ffb86a");
        $("body").removeClass("dark-mode"); // 예시: body에서 클래스 제거
    }
});

new countUp.CountUp("coding", 50, {
    autoAnimate: true,
    suffix: "%",
}).start();
new countUp.CountUp("exercise", 10, {
    autoAnimate: true,
    suffix: "%",
}).start();
new countUp.CountUp("sleep", 30, {
    autoAnimate: true,
    suffix: "%",
}).start();
new countUp.CountUp("others", 10, {
    autoAnimate: true,
    suffix: "%",
}).start();
