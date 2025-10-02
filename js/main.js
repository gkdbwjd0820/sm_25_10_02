$(document).ready(function(){

  var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    loop: true
  });


  var swiper = new Swiper(".mo_2", {
    slidesPerView: 2,
    spaceBetween: 2,
    grabCursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    loop:true
  });

  var swiper = new Swiper(".mo_3", {
    slidesPerView: 2,
    spaceBetween: 20,
    grabCursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    loop:true
  });

  $(window).scroll(function(){

    var pageY = $(window).scrollTop();
    // => 스크롤바의 높이값을 px단위로 가져옴
    console.log(pageY);

    if( pageY < 500){
        $('header').css({
          position:"absolute",
          top:0,
          left:0,
          backgroundColor: '#8d8d8d01'
          
      });
    }else if( pageY > 500 ){
      $('header').css({
          position:"fixed",
          top:0,
          left:0,
          backgroundColor: '#223055' 
          
      });
    }
    // => header 이벤트 끝

  });

  var text = document.querySelectorAll('.text_4');
    
    for( var i = 0; i < 5; i++){

      var con_4 = text[i].innerText;
      var sliceText = con_4.slice(0,30) + "...";
      text[i].innerText = sliceText;
    };
  
});

