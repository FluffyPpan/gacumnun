function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "80px",
      }}
    >
      <h1>Welcome</h1>

      <h2>Profit / Loss Calculator</h2>

      <p style={{ marginTop: "20px" }}>
        โปรแกรมคำนวณกำไรและขาดทุนเป็นเปอร์เซ็นต์
      </p>

      <h3 style={{ marginTop: "30px" }}>
        สูตร
      </h3>

      <p>
        (ราคาขาย - ราคาทุน) / ราคาทุน × 100%
      </p>
    </div>
  );
}

export default Home;