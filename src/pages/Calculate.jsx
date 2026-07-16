import { useState } from "react";

function Calculate() {
  const [sellingPrice, setSellingPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");

  let result = "";

  if (sellingPrice !== "" && costPrice !== "" && Number(costPrice) !== 0) {
    result = (
      ((Number(sellingPrice) - Number(costPrice)) / Number(costPrice)) *
      100
    ).toFixed(2);
  }

  return (
    <div
      style={{
        textAlign: "center",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Calculate Percentage Profit/Loss</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "80px",
          marginTop: "40px",
        }}
      >
        <div>
          <h3>Selling Price</h3>
          <input
            type="number"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(e.target.value)}
            placeholder="sellingPrice (ราคาขาย)"
            style={{
              padding: "10px",
              width: "220px",
              fontSize: "16px",
            }}
          />
        </div>

        <div>
          <h3>Cost Price</h3>
          <input
            type="number"
            value={costPrice}
            onChange={(e) => setCostPrice(e.target.value)}
            placeholder="costPrice (ราคาทุน)"
            style={{
              padding: "10px",
              width: "220px",
              fontSize: "16px",
            }}
          />
        </div>
      </div>

      <h2 style={{ marginTop: "50px" }}>
        Profit/Loss : <span style={{ color: "blue" }}>{result}</span> %
      </h2>
    </div>
  );
}

export default Calculate;