const links = document.querySelector('.links')
const menuOpen = document.querySelector('.menu-open')
const menuClose = document.querySelector('.menu-close')
const backdrop = document.querySelector('.backdrop')

menuOpen.addEventListener('click', ()=>{
    links.classList.add('active')
    menuOpen.classList.add('active')
    menuClose.classList.add('active')
    backdrop.classList.add('active')
})

menuClose.addEventListener('click', ()=>{
    links.classList.remove('active')
    menuClose.classList.remove('active')
    menuOpen.classList.remove('active')
    backdrop.classList.remove('active')
})



const testimonialCon = document.querySelector('.testimonial-con')
const testimonial = document.querySelectorAll('.testimonial')
// const nextBtn = document.querySelector('#next')
// const prevBtn = document.querySelector('#prev')

let currentIndex = 0
const slidePerView = 3
const tabPerView = 2
const totalSlides  = testimonial.length
const screenWidth = window.innerWidth



function updateSlider(){
    const slideWidth = testimonial[0].clientWidth + 16
    testimonialCon.style.transform = `translateX(-${currentIndex * slideWidth}px)`
}


function moveNext(){

    if(screenWidth < 768){
        
        if(currentIndex < totalSlides - 1){
            currentIndex++
        }else{
            currentIndex = 0
        }
    }else if(screenWidth < 900){
         if(currentIndex < totalSlides - tabPerView){
            currentIndex++
        }else{
            currentIndex = 0
        }
    }else{
         if(currentIndex < totalSlides - slidePerView){
            currentIndex++
        }else{
            currentIndex = 0
        }
    }


    updateSlider()
}

setInterval(moveNext, 4000)

// nextBtn.addEventListener('click', ()=>{
//     if(currentIndex < totalSlides - slidePerView){
//         currentIndex++
//     }

//     updateSlider()
// })

// prevBtn.addEventListener('click', ()=>{
//     if(currentIndex > 0){
//         currentIndex--
//     }

//     updateSlider()
// })

const form = document.querySelector('form')

form.addEventListener('submit', (e)=>{
    e.preventDefault()

    const email  = form.elements.email.value.trim()
    const emailInput = form.elements.email
    let emailError = ''
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,6}$/i

    if(!email){
        emailError = 'This field is required'
        emailInput.classList.add('error')
    }else if(!emailPattern.test(email)){
        emailError = 'Please insert a valid email'
        emailInput.classList.add('error')
    }else{
        emailInput.classList.remove('error')
    }

    document.getElementById('email-error').textContent = emailError


})























