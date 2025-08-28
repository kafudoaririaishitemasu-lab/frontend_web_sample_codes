function signuppanel(){
document.querySelector('.form-container').classList.add('right-panel-active');
};

function signinpanel(){
    document.querySelector('.container').classList.remove('overlay-right');
};


let signup = document.getElementById('signUp');
let signin = document.getElementById('signIn')


signup.addEventListener('click',function(){
    signinpanel();
})

signin.addEventListener('click',function(){
    signinpanel();
})




// document.getElementById('signUp').addEventListener('click', function(){
//     signuppanel();
// });

// document.getElementById('signIn').addEventListener('click', function(){
//    signinpanel();
// });

