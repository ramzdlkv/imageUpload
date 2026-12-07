import { Router } from "express";
import ProductController from "../controllers/ProductController.js";

const productRouter = Router()

productRouter.post("/addproduct" , ProductController.CreateProduct)
productRouter.get("/getproducts" , ProductController.GetProducts)
productRouter.get("/getproduct/:id" , ProductController.GetProduct)
productRouter.delete("/deleteproduct/:id" , ProductController.DeleteProduct)
productRouter.patch("/updateproduct/:id" , ProductController.UpdateProduct)

export default productRouter