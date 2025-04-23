
document.addEventListener("DOMContentLoaded",()=>{

    const days = [
        {name:"Sunday",quote: "Holiday! Time to rest"},
        {name:"Monday",quote: "First day! Waiting for sunday"},
        {name:"Tuesday",quote: "Lol:Tuesday! When its come when its go, we dont know"},
        {name:"Wednesday",quote: "Day-3! Wait three days for Sunday will born"},
        {name:"Thursday",quote: "5th Day: Weekend comes up "},
        {name:"Friday",quote: "Fried day! Saturday laughing at corner"},
        {name:"Saturday",quote: "Last day of week, Saturday Joined to the chat"}
    ];

    const today = days[new Date().getDay()];
    document.getElementById("weekday").textContent = today.name;
    document.getElementById("phrase").textContent = today.quote;
});

