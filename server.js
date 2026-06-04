const express = require("express");
const dotenv = require("dotenv");


const connectDB = require("./config/db");
const Product = require("./models/Products");
dotenv.config();
connectDB();


const app = express();
app.use(express.json());


const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Hello Backend");
});

app.post("/api/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// UPDATE PRODUCT
app.put("/api/products/:id", async (req, res) => {
  try {

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(updatedProduct);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});



// DELETE PRODUCT
app.delete("/api/products/:id", async (req, res) => {
  try {

    const deletedProduct = await Product.findByIdAndDelete(
      req.params.id
    );

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


app.listen(PORT, () => {
  console.log("chli gaya");
});