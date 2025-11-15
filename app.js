const time = document.querySelector('.time');
const reset = document.querySelector('.reset');
const pause = document.querySelector('.illssijunggi');
const study = document.querySelector('.gongbuorrest');
const start = document.querySelector('.start');
let timer_interval;
let timer = 0;
let a = 0;
let flag= 'false';

if(flag == 'false'){
    start.innerHTML = '시작';
    start.addEventListener('click', ()=> {
        flag = 'true';
        timer = parseInt(prompt('시간 입력 (분)',0));
        let a = timer *60 % 60;
        timer_interval = setInterval(() => {
            if(a == -1){
                a = 59;
                timer-=1;
            }
            time.innerHTML = `${timer}:${a}`;
            a -= 1;
        }, 1000);
        if(a == 0){
            a = '00';
        }
    })
}
else if (flag == 'true'){
    start.innerHTML = '일시정지';
    start.addEventListener('click', ()=> {
        clearInterval(timer_interval);
        flag = 'false';
        
    })
}
reset.addEventListener('click', () =>{
    time.innerHTML = '';
    timer = 0;
    a = 0;
    clearInterval(timer_interval);    
    time.innerHTML = '00:00';
})