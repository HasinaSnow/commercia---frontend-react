import { TStock } from "../../stock.models"

export const productList: TStock[] = [
    { id: "1", name: "T-shirt coton", category: "Vêtements", quantity: 120, price: 9.99, supplier: "TextiCo", orderStatus: null },
    { id: "2", name: "Chaussures sport", category: "Chaussures", quantity: 20, price: 49.99, supplier: "RunFast", orderStatus: 'pending' },
    { id: "3", name: "Sac à dos", category: "Accessoires", quantity: 60, price: 29.99, supplier: "BagZone", orderStatus: null },
    { id: "4", name: "Casquette", category: "Accessoires", quantity: 0, price: 12.5, supplier: "StyleHead", orderStatus: 'onProcess' },
    { id: "5", name: "Pantalon jeans", category: "Vêtements", quantity: 80, price: 34.99, supplier: "DenimCo", orderStatus: null },
    { id: "6", name: "Montre digitale", category: "Accessoires", quantity: 18, price: 79.99, supplier: "TimeLux", orderStatus: 'onProcess' },
    { id: "7", name: "Bouteille inox", category: "Maison", quantity: 150, price: 15.0, supplier: "EcoDrink", orderStatus: null },
    { id: "8", name: "Sweat-shirt capuche", category: "Vêtements", quantity: 90, price: 24.99, supplier: "UrbanWear", orderStatus: null },
    { id: "9", name: "Lunettes de soleil", category: "Accessoires", quantity: 0, price: 19.99, supplier: "SunLook", orderStatus: null },
    { id: "10", name: "Carnet A5", category: "Papeterie", quantity: 200, price: 5.5, supplier: "NotePro", orderStatus: null },
    { id: "11", name: "Stylo bille", category: "Papeterie", quantity: 500, price: 1.2, supplier: "InkFlow", orderStatus: null },
    { id: "12", name: "Chargeur USB", category: "Électronique", quantity: 12, price: 17.99, supplier: "TechPower", orderStatus: 'pending' },
]


export const productOrder = [
    {
        idOrder: 1,
        idProduct: 5,
        orderStatus: 'pending',
        name: "Pantalon jeans",
        quantity: 3
    }
]