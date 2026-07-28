import { useState } from "react";

function Content() {
  const [name, setName] = useState();
  const [price, setPrice] = useState();
  const [products, setProduct] = useState([]);
  const handelClick = () => {
    setProduct([
      ...products,
      {
        name,
        price: +price,
      },
    ]);
  };

  console.log(products);

  return (
    <div className="content">
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <br />
      <input value={price} onChange={(e) => setPrice(e.target.value)} />
      <br />
      <button onClick={handelClick}>add</button>
      <br />
      Total:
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
