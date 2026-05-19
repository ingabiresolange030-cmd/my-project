const express = require("express");
const cors = require ("cors");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "sims",
});

// Connect Database
db.connect((err) => {
  if (err) {
    console.log("Database connection failed", err);
  } else {
    console.log("Connected to MySQL Database");
  }
});


// ================= INSERT =================
app.post("/api/sparepart", (req, res) => {
  const { name, category, quantity, unitprice, totalprice } = req.body;

  const sql =
    "INSERT INTO sparepart(name, category, quantity, unitprice, totalprice) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [name, category, quantity, unitprice, totalprice],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json(err);
      } else {
        res.json({
          message: "Data inserted successfully",
          result,
        });
      }
    }
  );
});


// ================= GET ALL =================
app.get("/api/sparepart", (req, res) => {
  const sql = "SELECT * FROM sparepart";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json(result);
    }
  });
});


// ================= GET ONE =================
app.get("/api/sparepart/:id", (req, res) => {
  const id = req.params.id;

  const sql = "SELECT * FROM sparepart WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json(result);
    }
  });
});


// ================= UPDATE =================
app.put("/api/sparepart/:id", (req, res) => {
  const id = req.params.id;

  const { name, category, quantity, unitprice, totalprice } = req.body;

  const sql =
    "UPDATE sparepart SET name=?, category=?, quantity=?, unitprice=?, totalprice=? WHERE id=?";

  db.query(
    sql,
    [name, category, quantity, unitprice, totalprice, id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json(err);
      } else {
        res.json({
          message: "Data updated successfully",
          result,
        });
      }
    }
  );
});


// ================= DELETE =================
app.delete("/api/sparepart/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM sparepart WHERE id=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json({
        message: "Data deleted successfully",
        result,
      });
    }
  });
});


// ================= SERVER =================
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
// ================= INSERT STOCKIN =================
app.post("/api/stockin", (req, res) => {
  const { stockinquantity, stockindate } = req.body;

  const sql =
    "INSERT INTO stockin(stockinquantity, stockindate) VALUES (?, ?)";

  db.query(sql, [stockinquantity, stockindate], (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json({
        message: "Stockin inserted successfully",
        result,
      });
    }
  });
});


// ================= GET ALL STOCKIN =================
app.get("/stockin", (req, res) => {
  const sql = "SELECT * FROM stockin";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json(result);
    }
  });
});


// ================= GET ONE STOCKIN =================
app.get("/stockin/:id", (req, res) => {
  const id = req.params.id;

  const sql = "SELECT * FROM stockin WHERE id=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json(result);
    }
  });
});


// ================= UPDATE STOCKIN =================
app.put("/stockin/:id", (req, res) => {
  const id = req.params.id;

  const { stockinquantity, stockindate } = req.body;

  const sql =
    "UPDATE stockin SET stockinquantity=?, stockindate=? WHERE id=?";

  db.query(
    sql,
    [stockinquantity, stockindate, id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json(err);
      } else {
        res.json({
          message: "Stockin updated successfully",
          result,
        });
      }
    }
  );
});


// ================= DELETE STOCKIN =================
app.delete("/stockin/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM stockin WHERE id=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json({
        message: "Stockin deleted successfully",
        result,
      });
    }
  });
});
// ================= INSERT STOCKOUT =================
app.post("/stockout", (req, res) => {
  const {
    stockoutquantity,
    stockoutprice,
    stockoutotalprice,
    stockoutdate,
  } = req.body;

  const sql =
    "INSERT INTO stockout(stockoutquantity, stockoutprice, stockoutotalprice, stockoutdate) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [
      stockoutquantity,
      stockoutprice,
      stockoutotalprice,
      stockoutdate,
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json(err);
      } else {
        res.json({
          message: "Stockout inserted successfully",
          result,
        });
      }
    }
  );
});


// ================= GET ALL STOCKOUT =================
app.get("/stockout", (req, res) => {
  const sql = "SELECT * FROM stockout";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json(result);
    }
  });
});


// ================= GET ONE STOCKOUT =================
app.get("/stockout/:id", (req, res) => {
  const id = req.params.id;

  const sql = "SELECT * FROM stockout WHERE id=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json(result);
    }
  });
});


// ================= UPDATE STOCKOUT =================
app.put("/stockout/:id", (req, res) => {
  const id = req.params.id;

  const {
    stockoutquantity,
    stockoutprice,
    stockoutotalprice,
    stockoutdate,
  } = req.body;

  const sql =
    "UPDATE stockout SET stockoutquantity=?, stockoutprice=?, stockoutotalprice=?, stockoutdate=? WHERE id=?";

  db.query(
    sql,
    [
      stockoutquantity,
      stockoutprice,
      stockoutotalprice,
      stockoutdate,
      id,
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json(err);
      } else {
        res.json({
          message: "Stockout updated successfully",
          result,
        });
      }
    }
  );
});


// ================= DELETE STOCKOUT =================
app.delete("/stockout/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM stockout WHERE id=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json({
        message: "Stockout deleted successfully",
        result,
      });
    }
  });
});
