import { Card, Input, Button, Typography } from "antd";

const { Title, Text } = Typography;

function Calculate({
  sellingPrice,
  setSellingPrice,
  costPrice,
  setCostPrice,
  result,
  setResult,
}) {

  const calculate = () => {

    if (sellingPrice === "" || costPrice === "") {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const answer =
      ((Number(sellingPrice) - Number(costPrice)) /
        Number(costPrice)) *
      100;

    setResult(answer.toFixed(2));
  };

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
      }}
    >

      <Card
        title="Calculate Percentage Profit/Loss"
        style={{
          width: 500,
        }}
      >

        <Title level={5}>Selling Price</Title>

        <Input
          type="number"
          placeholder="sellingPrice (ราคาขาย)"
          value={sellingPrice}
          onChange={(e) =>
            setSellingPrice(e.target.value)
          }
        />

        <br />
        <br />

        <Title level={5}>Cost Price</Title>

        <Input
          type="number"
          placeholder="costPrice (ราคาทุน)"
          value={costPrice}
          onChange={(e) =>
            setCostPrice(e.target.value)
          }
        />

        <br />
        <br />

        <Button
          type="primary"
          block
          onClick={calculate}
        >
          Calculate
        </Button>

        <br />
        <br />

        <Title level={4}>
          Profit/Loss :
        </Title>

        {result !== "" && (
          <Text
            strong
            style={{
              color:
                Number(result) >= 0
                  ? "green"
                  : "red",
              fontSize: "22px",
            }}
          >
            {result} %
          </Text>
        )}

      </Card>

    </div>

  );
}

export default Calculate;