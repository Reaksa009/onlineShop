import TshirtImage from '../../assets/images/tshirt.png';
import Shirt from '../../assets/images/shirt.png';
import Babyshirt from '../../assets/images/baby-shirt.png';
import Dress from '../../assets/images/dress.png';
import Sleepsuit from '../../assets/images/sleepsuit.png';
import skaterDress from '../../assets/images/skater.png';
import Skirt from '../../assets/images/skirt.png';
import leatherjacket from '../../assets/images/leather-jacket.png';
import shirtDress from '../../assets/images/shirt-dress.png';
import Hoodie from '../../assets/images/hoodie.png';
import jeans from '../../assets/images/jeans.png';
import Sweater from '../../assets/images/sweater.png';
const Products = [
    {
        id : 1,
        name : "Sports Tshirt",
        category : "Mens",
        price : 29.99,
        oldPrice : 39.99,
        newArrival : true,
        onSale : false,
        image :TshirtImage
    },
    {
        id : 2,
        name : "Shirt",
        category : "Mens",
        price : 12.99,
        oldPrice : 14.99,
        newArrival : true,
        onSale : false,
        image :Shirt
    },
    {
        id : 3,
        name : "baby-shirt",
        category : "Kids",
        price : 10.99,
        oldPrice : 12.99,
        newArrival : false,
        onSale : true,
        image :Babyshirt
    },
    {
        id : 4,
        name : "Dress Shirt",
        category : "Womens",
        price : 25.99,
        oldPrice : 29.99,
        newArrival : false,
        onSale : true,
        image :Dress
    },
    {
        id : 5,
        name : "Sleepsuit",
        category : "Kids",
        price : 10.99,
        oldPrice : 12.99,
        newArrival : true,
        onSale : false,
        image :Sleepsuit
    },
    {
        id : 6,
        name : "Skater Dress",
        category : "Womens",
        price : 34.99,
        oldPrice : 39.99,
        newArrival : true,
        onSale : false,
        image :skaterDress
    },
    {
        id : 7,
        name : "Skirt",
        category : "Womens",
        price : 22.99,
        oldPrice : 25.99,
        newArrival : true,
        onSale : false,
        image :Skirt
    },
    {
        id : 8,
        name : "Leather-Jacket",
        category : "Mens",
        price : 22.99,
        oldPrice : 27.99,
        newArrival : false,
        onSale : true,
        image :leatherjacket
    },
    {
        id : 9,
        name : "Shirt-Dress",
        category : "Womens",
        price : 22.99,
        oldPrice : 27.99,
        newArrival : true,
        onSale : false,
        image :shirtDress
    },
    {
        id : 10,
        name : "Hoodie",
        category : "Mens",
        price : 20.99,
        oldPrice : 22.99,
        newArrival : false,
        onSale : true,
        image :Hoodie
    },
    {
        id : 11,
        name : "Jeans Hoodie",
        category : "Mens",
        price : 20.99,
        oldPrice : 22.99,
        newArrival : true,
        onSale : false,
        image :jeans
    },

    {
        id : 12,
        name : "Sweater",
        category : "Womens",
        price : 20.99,
        oldPrice : 22.99,
        newArrival : true,
        onSale : false,
        image :Sweater
    },
]

export default Products;