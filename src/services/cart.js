// add item
async function addItem(userCart, item) {
    userCart.push(item);
}

// calcular total
async function calculateTotal(userCart) {
    console.log("Shopee Cart TOTAL IS: ");
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`💵Total: ${result}`);
}

// deletar item
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name );

    if (index !== -1) {
        userCart.splice (index, 1);
    }
}

// remover um item
// async function removeItem(userCart, index) {
// const deleteIndex = index -1;

//     if(index => 0 && index < user.Cart.length){
//         userCart.splice(deleteIndex, 1);
//     }
    
// }

async function displaycart(userCart) {
    console.log("Shopee cart list: \n")
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x |Subtotal = ${item.subtotal()} `);
    });
}

async function removeItem(userCart, item) {
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    console.log("Item encontrado no Index: ")
    console.log(indexFound);

    if (indexFound == -1) {
        console.log("Item não encontrado.");
        return;
    }



    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1
        return;
    }


    if(userCart[indexFound].quantity == 1) {
        userCart.splice(indexFound, 1)
    }
}



export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displaycart,
}