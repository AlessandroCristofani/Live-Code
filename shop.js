fetch('./shop.json')
.then((response)=>response.json())
.then((data)=>{
    console.log(data);
    let radioWrapper=document.querySelector('#radioWrapper');
    let cardWrapper=document.querySelector('#cardWrapper');

    function setCategoryRadios(){
        let categories=data.map((ad)=>ad.category);
        let uniqueCategories=Array.from(new Set(categories));
        uniqueCategories.forEach((category)=>{
            category=category.split(' ').join('_');
            let div=document.createElement('div');
            div.classList.add('form-check');
            div.innerHTML=`
            <input class="form-check-input" type="radio" name="categories" id="${category}">
            <label class="form-check-label" for="${category}">
                ${category.split('_').join(' ')}
            </label>
            `;
            radioWrapper.appendChild(div);
        })
    }

    setCategoryRadios();

    function showCards(array){

        cardWrapper.innerHTML='';
        array.forEach((ad)=>{
            let div=document.createElement('div');
            div.classList.add('card-custom');
            div.innerHTML=`
            <div class="card articolo">
                <img src="./images/favicon.png" class="card-img-top logo mt-2" alt="immagine prodotto">
                <div class="card-body">
                    <h5 class="card-title ${ad.name}">${ad.name}</h5>
                    <p class="card-text lead">${ad.category}</p>
                    <p>${ad.price} €</p>
                    <p>Venditore: ${ad.seller}</p>
                    <a href="#" class="btn btn-primary">Aggiungi al carrello</a>
                </div>
            </div>
`;
            cardWrapper.appendChild(div);
        })
    }

    showCards(data);

    function filterByCategory(array){
        let arrayFromNodeList=Array.from(radios);
        let button=arrayFromNodeList.find((button)=>button.checked);
        let category=button.id.split('_').join(' ');
        if(category!='All'){
            let filtered=array.filter((ad)=>ad.category==category);
            return filtered;
        }else{
            return array;
        }
    }

    let radios=document.querySelectorAll('.form-check-input');
    radios.forEach((button)=>{
        button.addEventListener('click', ()=>{
            showCards(filterByCategory(data));
        })
    });

    let priceInput=document.querySelector('#priceInput');
    let priceRange=document.querySelector('#priceRange');

    function setRange(){
        let prices=data.map((ad)=>+ad.price);
        prices.sort((a,b)=>a-b);
        let maxPrice=Math.ceil(prices.pop());
        priceInput.max=maxPrice;
        priceInput.value=maxPrice;
        priceRange.innerHTML=maxPrice;
    }

    setRange();

    function filterByPrice(array){
        let filtered=array.filter((ad)=>+ad.price <= priceInput.value);
        return filtered;
    }

    let wordInput=document.querySelector('#wordInput');
    function filterByWord(array){
        let filtered=array.filter((ad)=>ad.name.toLowerCase().includes(wordInput.value.toLowerCase()));
        return filtered;
    }

    function globalFilter(){
        let filteredByWord=filterByWord(data);
        let filteredByPrice=filterByPrice(filteredByWord);
        let filteredByCategory=filterByCategory(filteredByPrice);

        showCards(filteredByCategory);
    }

    radios.forEach((button)=>{
        button.addEventListener('click',()=>{
            globalFilter();
        })
    });

    priceInput.addEventListener('input',()=>{
        globalFilter()
        priceRange.innerHTML=priceInput.value;
    });

    wordInput.addEventListener('input',()=>{
        globalFilter();
    });
});