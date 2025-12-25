
// logout function start

document.getElementById("logoutBtn").addEventListener("click", function(e) {
    e.preventDefault();
    console.log('ppppp');
    
    alert("are you sure want to logout?");
    alert("Logout successful!");
    window.location.href = "index.html";
}); 

// logout function end


const search = () => {
    const searchBox = document.getElementById("search-item");
    const filter = searchBox.value.toUpperCase();
    const product = document.querySelectorAll(".product");
    for (let i = 0; i < product.length; i++) {
        const productName = product[i].querySelector(".card-title");
        if (productName) {
            const textValue = productName.textContent || productName.innerText;
            if (textValue.toUpperCase().indexOf(filter) > -1) {
                product[i].style.display = "";
            } else {
                product[i].style.display = "none";
            }
        }
    }   
};