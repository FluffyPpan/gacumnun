function Home() {
  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        การคำนวณกำไร/ขาดทุนเป็นเปอร์เซ็นต์
      </h1>

      <h2
        style={{
          textAlign: "center",
          marginTop: "30px",
          marginBottom: "50px",
        }}
      >
        สูตรมีดังนี้
      </h2>

      <table
        style={{
          margin: "0 auto",
          fontSize: "24px",
          fontWeight: "bold",
          borderCollapse: "collapse",
        }}
      >
        <tbody>
          <tr>
            <td></td>
            <td
              style={{
                textAlign: "center",
                paddingBottom: "5px",
              }}
            >
              ราคาขาย - ราคาทุน
            </td>
            <td></td>
          </tr>

          <tr>
            <td
              style={{
                paddingRight: "20px",
                whiteSpace: "nowrap",
              }}
            >
              เปอร์เซ็นต์กำไร/ขาดทุน =
            </td>

            <td
              style={{
                borderTop: "2px solid black",
                textAlign: "center",
                minWidth: "300px",
              }}
            >
              ราคาทุน
            </td>

            <td
              style={{
                paddingLeft: "20px",
                whiteSpace: "nowrap",
              }}
            >
              × 100%
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Home;