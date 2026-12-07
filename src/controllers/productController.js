import { v4 as uuidv4 } from "uuid";
import Product from "../models/Product.js";
import fileService from "../services/fileService.js";

export default new class ProductController {

async CreateProduct(req, res) {
    try {
      const {brand,model,title,description,price,quantity,storage,color,screen,camera,battery,os,cpu,ram} = req.body;

      // Создаём пустой массив, в котором будем хранить пути к изображениям товара
      let imagesPath = []

      // Проверяем, были ли вообще переданы изображения с формы
      if(req.files && req.files.images){

        // Если пришло одно изображение, превращаем его в массив.
        // Если пришло несколько изображений, они уже будут массивом.
        const files = Array.isArray(req.files.images)
          ? req.files.images
          : [req.files.images]

        // Перебираем все полученные изображения по очереди
        for(const file of files){

            // Сохраняем текущее изображение на сервере.
            // await ждёт завершения сохранения файла.
            // fileService.saveFile(file) возвращает путь к сохранённому изображению.
            let checkFile = await fileService.saveFile(file)

            // Добавляем путь сохранённого изображения в массив imagesPath
            imagesPath.push(checkFile)
        }
      }

      // Создаём новый товар в базе данных
      const newProduct = await Product.create({
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,

        // Сохраняем характеристики товара в отдельное поле specs
        specs: {
            screen,
            camera,
            battery,
            os,
            cpu,
            ram,
        },

        // Записываем массив путей к изображениям товара в базу данных
        images: imagesPath
      })

      // Отправляем клиенту созданный товар со статусом 200
      res.status(200).json(newProduct)

    } catch (err) {

        // Если произошла ошибка, отправляем сообщение об ошибке
        res.status(500).json("Ошибка при добавлении товара: " + err)
    }
}



    async GetProducts(req, res) {
        try {
            const products = await Product.find();
            res.status(200).json(products);

        } catch (err) {
            console.log("Ошибка при получении товаров:", err);
            res.status(500).json({ message: "Ошибка при получении товаров" });
        }
    }

    async GetProduct(req, res) {
        try {
            const { id } = req.params;
            const product = await Product.findById(id);

            if (!product) {
                return res.status(404).json({ message: "Товар не найден" });
            }

            res.status(200).json(product);

        } catch (err) {
            console.log("Ошибка при получении товара:", err);
            res.status(500).json({ message: "Ошибка при получении товара" });
        }
    }

    async DeleteProduct(req, res) {
        try {
            const { id } = req.params;
            const product = await Product.findByIdAndDelete(id);

            if (!product) {
                return res.status(404).json({ message: "Товар не найден" });
            }

            res.status(200).json(product);

        } catch (err) {
            console.log("Ошибка при удалении товара:", err);
            res.status(500).json({ message: "Ошибка при удалении товара" });
        }
    }

    async UpdateProduct(req, res) {
        try {
            const { id } = req.params;

            const {
                brand, model, title,
                description, price, quantity,
                storage, color, screen,
                camera, battery, os, cpu, ram
            } = req.body;

            const product = await Product.findByIdAndUpdate(
                id,
                {
                    brand,
                    model,
                    title,
                    description,
                    price,
                    quantity,
                    storage,
                    color,
                    specs: {
                        screen,
                        camera,
                        battery,
                        os,
                        cpu,
                        ram
                    }
                },
                { new: true, runValidators: true }
            );

            if (!product) {
                return res.status(404).json({ message: "Товар не найден" });
            }

            res.status(200).json(product);

        } catch (err) {
            console.log("Ошибка при обновлении товара:", err);
            res.status(500).json({ message: "Ошибка при обновлении товара" });
        }
    }
};
