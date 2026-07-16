import { useEffect, useState } from "react";
import { Row, Col, Card, Image, Spin } from "antd";

function FetchApi() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "100px",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Fake Store API
      </h1>

      <Row gutter={[20, 20]}>
        {products.map((item) => (
          <Col
            xs={24}
            sm={12}
            md={8}
            key={item.id}
          >
            <Card
              hoverable
              title={item.title}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Image
                  src={item.image}
                  width={180}
                  height={180}
                  style={{
                    objectFit: "contain",
                  }}
                />
              </div>

              <br />

              <h3>${item.price}</h3>

              <p>
                <b>Category :</b> {item.category}
              </p>

              <p>
                {item.description.substring(0, 100)}...
              </p>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default FetchApi;