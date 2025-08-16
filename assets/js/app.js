$(function(){
   let searchMenu = $('.mobile_search_bar');

   let searchBody =  $('.mobile_search');

   let cross = $('.cross');

   searchMenu.on('click', function(){
    searchBody.addClass('search_active')
   })

   cross.on('click', function(){
 searchBody.removeClass('search_active');
   })


  // ** banner slider **
  $('.slide').slick({
   dots: true,
   arrows:false,
   autoplay:true,
   autoplayspeed:2500,
  
});

// products
$('.category-button').categoryFilter();

// Enable tooltips
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

// BUYING PRODUCT 
 $('.buying_for').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  centerMode: true,
  arrows: false,
  fade: true,
  asNavFor: '.buying_nav'
 });

$('.buying_nav').slick({
  slidesToShow: 4,
  slidesToScroll: 1,
  asNavFor: '.buying_for',
  dots: false,
  centerMode: false,
  centerPadding: '0',
  focusOnSelect: true,
  vertical:true,
  prevArrow :'<span class="prev"> <iconify-icon icon="iconamoon:arrow-up-2" width="24" height="24"></iconify-icon> </span>',
  nextArrow: '<span class="next"> <iconify-icon icon="ri:arrow-down-s-line" width="24" height="24"></iconify-icon></span>',


  // BUYING PRODUCT RESPONSIVE
   responsive: [
    {
      breakpoint: 1024,
      settings: {
      vertical:false,
      arrows:false,
      centerMode: false,
      centerPadding: '0',
      }
    
    }
  
  ]

});

// IMG ZOOM PLUGIN
$(".example").imagezoomsl({

  // loading spinner
  loadinggif: 'loading.gif',

  // opacity
  loadopacity: 0.1,

  // background color
  loadbackground: '#878787'
  
});

//* INCREMENT AND DECREMENT

 let countPrice = $('.count_price');
  let convertPrice = parseFloat(countPrice.text());

$(".inc").on('click', function(){
let result = parseInt($(".count_rslt").val());

if(result < 5){
result++;

countPrice.text(convertPrice*result);


$(".count_rslt").val(result);
$(".dec").css({
  'cursor':'pointer'
})

}else{
$(".inc").css({
  'cursor': 'not-allowed',
})
}
});

//*DECREMENT 
$(".dec").on('click', function(){
  let decResult = parseInt($(".count_rslt").val());

  if(decResult > 1){
  decResult--;

  $('.count_price').text(decResult * convertPrice);

  $(".count_rslt").val(decResult);
  $(".inc").css({
    'cursor':'pointer'
  })
  }else{
    $(".dec").css({
      'cursor':'not-allowed'
    })
  }
})

//* COWNDOWN 
const counDate = $('.cowndown').attr('data-time')

$('.cowndown').countdown({
date: counDate,
}, function () {
  // alert('Merry Christmas!');
});

//* venobox
// jQuery Version
$('.venobox').venobox({
  // settings here
});

// Vanilla JS Version
new VenoBox();


});