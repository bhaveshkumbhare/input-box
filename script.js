const Input = document.querySelector("input");
const btn = document.querySelector("button");
const productContainer = document.querySelector('.productContainer')
const spinner = document.querySelector(".spinner")

async function getData(){

    const searchValue = Input.value;

    if(searchValue.trim() === ""){
        productContainer.innerHTML = "";
        return;
    }

    

    spinner.classList.remove("hidden");

    const url = `https://dummyjson.com/products/search?q=${searchValue}`;

    try {
        const response = await fetch(url);
        if(!response.ok){
            throw new Error(`Response Status: ${response.status}`);
        }

        const result = await response.json();
        displayData(result.products)


    } catch (error) {
        console.error(error.message);   
    }finally{
        spinner.classList.add("hidden");
    }
}

btn.addEventListener("click",getData);

async function displayData(products){

        productContainer.innerHTML = '';

        products.forEach((product)=>{

            productContainer.innerHTML += `

                <div class="col-md-4 mt-4">
                    <div class="card h-100 shadow">
                        <img src="${product.thumbnail}" 
                        class="card-img-top"
                        alt="${product.title}"/>
                        <div class="card-body">
                            <h5 class='card-title'>${product.title}</h5>
                            <p class="card-description">${product.description}</p>
                            <h4 class="">${product.price}</h4>
                        </div>
                    </div>

                </div>
                `;
                

        })
        productContainer.innerHTML += "";

}

Input.addEventListener("input",debounce(getData,1000));

function debounce(fnc,delay){
    let timeout ;

    return function(){
        clearTimeout(timeout);

        timeout = setTimeout(()=>{
            fnc();
        },delay)
    };

}







