const target = document.getElementById('target');
let yes = document.getElementById('yes');

function move(){
    const maxWidth = 400;
    const maxHeight = 400;

    const ranomX = Math.floor(Math.random() * maxWidth);
    const ranomY = Math.floor(Math.random() * maxHeight);

    target.style.left = ranomX + 'px';
    target.style.top = ranomY + 'px';

}

yes.addEventListener('click',()=>{
    alert("I Love you too meri babu 😘😍");
})



target.addEventListener('mouseenter',function(){
    move();
})