let listcart = [];

// get data from cookie 

function checkcart(){
    var cookievalue = document.cookie
    .split('; ')
    .find(row => row.startsWith('listcart='));
    if(cookievalue){
        listcart = JSON.parse(cookie.value.split('=')[1]);
    }
}

checkcart();
addcartoHTML();
function addcartoHTML(){
    // clear datany dari html
    let listcarthtml = document.querySelector('.returncart .list');
    listcarthmtl.innerhmtl = '';
    let totalquantityhtml = document.querySelector('.totalquantity');
    let totalpricehtml = document.querySelector('.totalprice');

    letquantity = 0 ;
    let totalprice = 0 ; 

    if(listcart){
        listcart.forEach(product => {
            if(product){
                let newP = document.createElement('div');
                newP.classList.add('item');
                newP.innerhmtl = 
                `<img src="${product.image}" alt = "">
                <div class="info">
                    <div class="name">
                        ${product.name}
                    </div>
                    <div class="price">
                        ${product.price}
                    </div>
                </div>
                <div class="quantity">${product.quantity}</div>
                <div class="returnprice">${product.price * product.quantity}</div>`;
                listcarthtml.appendChild(newP);
                totalquantity = totalquantity + product.quantity;
                totalprice = totalprice + (product.price * product.quantity);
            }
        })
    }
    totalquantityhtml.innertext = totalquantity
    totalpricehtml.innertext = '$' + totalprice;
}