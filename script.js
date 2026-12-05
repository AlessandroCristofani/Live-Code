let navbarColor=document.querySelector('#navbarColor');
let linkColor=document.querySelectorAll('.linkColor');
let logo_navbar=document.querySelector('#logo_navbar');

window.addEventListener('scroll',()=>{
    if(window.scrollY>0){
        navbarColor.style.backgroundColor='var(--blu-custom)';
        linkColor.forEach((navLink) => {
            navLink.style.color='var(--white-custom)';
        });
        logo_navbar.src="http://127.0.0.1:5500/images/whitelogo.png";
    } else {
        navbarColor.style.backgroundColor='transparent';
        linkColor.forEach((navLink) => {
            navLink.style.color='var(--blu-custom)';
        });
        logo_navbar.src="http://127.0.0.1:5500/images/favicon.png";
    }
})

// Incremental

let numberOne=document.querySelector('#numberOne');
let numberTwo=document.querySelector('#numberTwo');
let numberThree=document.querySelector('#numberThree');

function createInterval(finalN, element){
    let counter=0;
    let interval=setInterval(()=>{
        if(counter<finalN){
            counter++;
            element.innerHTML=counter;
        } else {
            clearInterval(interval)
        }
    })
}

let confirm=false;

let observer=new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting && confirm==false){
            createInterval(250, numberOne);
            createInterval(180, numberTwo);
            createInterval(300, numberThree);
            confirm=true;
            setTimeout(()=>{
                confirm=false;
            },5000)
        }
    })
})

observer.observe(numberOne);

//Reviews

let reviews=[
    {name: 'Riko7$', review: 'Cavolo fa veramente paura! Beh volevo qualcosa che impressionasse... la paura tende ad impressionare Ma é sicura? È piú che sicura, é a prova di morte.'},
    {name: 'John McEnroe', review: 'Buonasera, mi chiamo John McEnroe, mi sono trovato soddisfatto per la ricerca di bilocale in zona Casa del Diavolo'},
    {name: 'Noyz Narcos', review: 'Me so immaginato il funerale mio, cazzo ce volevo sta pur io'},
    {name: 'Marracash', review: "Pensavo fosse una roba da pischelli...ma poi ti tira dentro, di brutto"},
    {name: 'Simon di Monfort', review: "Usatelo tutti"},
    {name: 'Pelataiz', review: "Yeah!"},
    {name: 'Kid Yugi', review: "Sciamn"},
]

let carouselInner=document.querySelector('.carousel-inner');

reviews.forEach((review)=>{
    let div=document.createElement('div');
    div.classList.add('carousel-item');
    div.innerHTML=`
        <div class="reviewCard">
            <p class="lead fw-bold">${review.name}</p>
            <p class="p-3 col-7 text-center">${review.review}</p>
        </div>
    `
    carouselInner.appendChild(div);
})