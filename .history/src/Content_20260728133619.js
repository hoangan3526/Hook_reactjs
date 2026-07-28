import { useEffect, useState } from "react";

function Content() {
  function FocusInput() {
    // 1. Tạo một ref để tham chiếu đến thẻ input
    const inputRef = useRef(null);

    const handleFocus = () => {
      // 3. Truy cập vào thẻ HTML thật thông qua inputRef.current và gọi lệnh focus()
      inputRef.current.focus();
    };
  }
  return (
    <div className="content">
      {/* 2. Gắn ref vào thẻ HTML bằng thuộc tính ref */}
      <input ref={inputRef} type="text" placeholder="Nhập tên sản phẩm..." />
      <button onClick={handleFocus}>Nháy chuột vào ô nhập</button>
    </div>
  );
}
export default Content;
