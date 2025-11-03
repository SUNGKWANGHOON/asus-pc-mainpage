$(document).ready(function(){
	$(".gnb>li").mouseenter(function(){
        $(this).find(".submenu").stop().slideDown()
    })
    $(".gnb>li").mouseleave(function(){
        $(".submenu").stop().slideUp()
    })

    let i = 0;
    const slideCount = $(".imgGroups li").length;

    function showSlide(index){
        $(".imgGroups").css("margin-left", -1920 * index + "px");
        $(".indicator li").removeClass("on");
        $(".indicator li").eq(index).addClass("on");
    }

    function nextSlide(){
        i = (i + 1) % slideCount;
        showSlide(i);
    }

    let slideTimer = setInterval(nextSlide, 3000);

    $(".indicator li").click(function(){
        clearInterval(slideTimer);
        i = $(this).index();
        showSlide(i);
        slideTimer = setInterval(nextSlide, 3000);
    });
});

$(function() {
  let $slideList = $(".slide-list");
  let $slides = $(".slide-list > li");
  let slideCount = $slides.length;
  let currentIndex = 0;

  for (let i = 0; i < slideCount; i++) {
    $(".slide-indicator").append(`<li ${i === 0 ? 'class="active"' : ''}></li>`);
  }

  let $indicator = $(".slide-indicator li");

  function goToSlide(index) {
    const offset = -index * 110;
    $slideList.css("transform", `translateX(${offset}px)`);
    $indicator.removeClass("active").eq(index).addClass("active");
    currentIndex = index;
  }

  $(".slide-btn.next").click(function() {
    if (currentIndex < slideCount - 1) {
      goToSlide(currentIndex + 1);
    }
  });

  $(".slide-btn.prev").click(function() {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  });

  $indicator.click(function() {
    const index = $(this).index();
    goToSlide(index);
  });
});