const container = document.getElementById("container");

const API = "https://fakestoreapi.com/products";

function getProducts(){

    fetch(API)

    .then(res=>res.json())

    .then(products=>{

        container.innerHTML="";

        products.forEach(product=>{

            const card=document.createElement("div");

            card.className="card";

            card.innerHTML=`
                <img class="image" src="${product.image}">

                <h3 class="title">${product.title}</h3>

                <p class="price">$${product.price}</p>

                <div class="buttons">

                    <button class="edit">
                        Edit
                    </button>

                    <button class="delete">
                        Delete
                    </button>

                </div>
            `;

            // PUT
            card.querySelector(".edit").onclick=()=>{

                fetch(`${API}/${product.id}`,{

                    method:"PUT",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({

                        title:"Updated Product",

                        price:999,

                        description:product.description,

                        image:product.image,

                        category:product.category

                    })

                })

                .then(res=>res.json())

                .then(data=>{

                    console.log(data);

                    alert("Товар изменен");

                    getProducts();

                });

            };

            // DELETE
            card.querySelector(".delete").onclick=()=>{

                fetch(`${API}/${product.id}`,{

                    method:"DELETE"

                })

                .then(res=>res.json())

                .then(data=>{

                    console.log(data);

                    alert("Товар удален");

                    getProducts();

                });

            };

            container.append(card);

        });

    });

}

getProducts();