const con =document.getElementById("products");

async function fetchproducts() {
    try{
        let response = await fetch("https://fakestoreapi.com/products");
        let data = await response.json();
      data.forEach(product => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>${product.description.substring(0, 150)}...</p>
                <p><strong>Category:</strong> ${product.category}</p>
                <p><strong>Price:</strong> $${product.price}</p>
                <p><strong>Rating:</strong> ${product.rating ? product.rating.rate : 'N/A'}</p>
            `;

            con.appendChild(card);
        });
    }
    catch (error){
          throw error;
    }
    
}
fetchproducts();