let ball = document.querySelector('.ball')
 let main = document.querySelector('#main')
 let y=1;
 let gravity=1;

 setInterval(function(){
    if(y>450){
        gravity= -gravity;
    }
    gravity+=1;
    y= y + gravity
    ball.style.top=(y) + "px";
    main.innerText="Y : "+ y +" , G: "+ gravity;
 },50)