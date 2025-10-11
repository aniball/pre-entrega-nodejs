import { agregarProducto, eliminarProducto, obtenerProductos} from "./fakestoreAPI.js"

const argumentos = process.argv.slice(2)
console.log(argumentos)

if (argumentos[0] == "GET" && argumentos[1] == "products"){
    obtenerProductos()
}else if(argumentos[0] == "GET" && argumentos[1].includes("products/")){
    const id = argumentos[1].split("/")[1];
    console.log("ID:", id);  
    obtenerProductos(id);
}else if (argumentos[0] == "POST" && argumentos[1] == "products" && argumentos.length == 5){
    const producto = {
        title: argumentos[2],
        price: argumentos[3],
        category: argumentos[4]
    }

    agregarProducto(producto)
}else if (argumentos[0] == "DELETE" && argumentos[1].includes("products/")) {
    const id = argumentos[1].split("/")[1];
    console.log("ID:", id);  
    eliminarProducto(id)
}else{
    console.log("Comando erroneo")
}