function clock(){
    let month = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
    let days = ["SUNDAY","MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY"];

    let today = new Date();
    document.querySelector("#day").innerHTML = (days[today.getDay()]);
    document.querySelector("#date").innerHTML = (month[today.getMonth()] + " "+ today.getDate() + " " + today.getFullYear());

    let h = today.getHours();
    let m = today.getMinutes();
    let s = today.getSeconds();
    let day = h<11 ? 'AM': 'PM';

    h = h<10? '0'+h: h;
    m = m<10? '0'+m: m;
    s = s<10? '0'+s: s;

    document.getElementById('hours').innerHTML = h;
    document.getElementById('min').innerHTML = m;
    document.getElementById('secs').innerHTML = s;
}
let inter = setInterval(clock,400);

