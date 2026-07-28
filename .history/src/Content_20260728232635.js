import { useMemo, useState } from "react";

function Content() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProduct] = useState([]);

  const handelClick = () => {
    // Dùng callback (prev) để cập nhật mảng an toàn
    setProduct((prev) => [
      ...prev,
      {
        name,
        price: +price,
      },
    ]);

    // Xóa trắng ô nhập để gõ sản phẩm tiếp theo
    setName("");
    setPrice("");
  };

  const total = useMemo(() => {
    const result = products.reduce((acc, currentItem) => {
      console.log("tinh toan lai");

      // Phải lấy acc + với currentItem.price (giá của sản phẩm)
      return acc + currentItem.price;
    }, 0);

    return result;
  }, [products]);

  return (
    <div className="content" style={{ padding: 20 }}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tên sản phẩm..."
      />
      <br />
      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Giá tiền..."
      />
      <br />
      <button onClick={handelClick}>Add</button>
      <br />

      <h3>Total: {total}</h3>

      <ul>
        {products.map((item, index) => (
          <li key={index}>
            {item.name} - {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Content;
