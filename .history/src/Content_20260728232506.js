import { useMemo, useState } from "react";

function Content() {
  const [name, setName] = useState();
  const [price, setPrice] = useState();
  const [products, setProduct] = useState([]);
  const handelClick = () => {
    setProduct((prev) => {
      [
        ...products,
        {
          name,
          price: +price,
        },
      ];
    });
  };

  const total = useMemo(() => {
    const result = products.reduce((result, total) => {
      console.log("tinh toan lai");

      return result + total.price;
    }, 0);
    return result;
  }, [products]);

  return (
    <div className="content">
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <br />
      <input value={price} onChange={(e) => setPrice(e.target.value)} />
      <br />
      <button onClick={handelClick}>add</button>
      <br />
      Total: {total}
      <ul>
        {products.map((item) => (
          <li key={item.name}>
            {item.name} - {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Content;
