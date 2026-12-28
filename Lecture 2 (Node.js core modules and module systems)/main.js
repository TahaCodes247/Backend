import { createRequire } from "node:module"

const require = createRequire(import.meta.url)
//----------cjs------------

const Product = require("./product.cjs")
// const {createProduct , updateProduct} = require("./product.cjs")

Product.updateProduct()
Product.createProduct()


//----------mjs(es module)------------

import chat , {deleteChat , readMsg} from "./chat.mjs"

deleteChat()

console.log(import.meta.dirname);
console.log(import.meta.filename);

