export async function obtenerProductos(id) {
    try{
        const baseURL = "https://fakestoreapi.com/products";

        const url = id != null ? `${baseURL}/${id}` : baseURL;

        const response = await fetch(url,{
            method: "GET"
        })
        
        const text = await response.text();

        if (!text) {
            console.log(`No existe producto con el id ${id}`);
            return;
        }

        const data = JSON.parse(text);

        if(!Array.isArray(data)){
            console.log(`La informacion del producto es: `, data)
            return
        } 

        console.log(`Los productos son: `)
        data.map((producto) => {
            console.log(producto)
        })
    } catch(error){
        console.log(error)
    }        
}


export async function agregarProducto(producto) {
    try{
        const response = await fetch("https://fakestoreapi.com/products", {
            method: "POST",
            headers: {
               "Content-Type" : "application/json "
            },
            body: JSON.stringify(producto)
        })

        const data = await response.json()
        console.log("Producto agregado ", data)
    }catch(error){
        console.log(error)
    }
}

export async function eliminarProducto(id) {
    try{
        const response = await fetch(`https://fakestoreapi.com/products/${id}`,{
            method: "DELETE"
        })
        const data = await response.json()
        console.log("Producto eliminado con exito", data)
    }catch(error){
        console.log(error)
    }
}

export async function actualizarProducto(producto) {
    try{
        const response = await fetch(`https://fakestoreapi.com/products/${producto.id}`,{
            method: "PUT",
            headers: {
               "Content-Type" : "application/json "
            },
            body: JSON.stringify(producto)
        })
        const data = await response.json()
        console.log("Producto eliminado con exito", data)
    }catch(error){
        console.log(error)
    }

}


//obtenerProductos()
//console.log("")
//obtenerProducto("products/2")

/*
agregarProducto({
"title": "Prueba",
"price": 100,
"category": "prueba",
})*/

//eliminarProducto("products/2")
//obtenerProducto(1)
/*
actualizarProducto({
"id": 1,
"title": "Prueba",
"price": 100,
"description": "producto de prueba",
"category": "prueba",
"image": "http://example.com"
})*/