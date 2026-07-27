// import { useState } from "react";

import { useState, useEffect } from "react";

// --- CHILD COMPONENT ---
function ChildComponent() {
  useEffect(() => {
    // 1. Dòng này chạy khi MOUNTED (Component xuất hiện)
    console.log("🟢 Component ĐÃ ĐƯỢC MOUNTED!");

    const timer = setInterval(() => {
      console.log("⏱️ Đang chạy ngầm...");
    }, 1000);

    // 2. Hàm return này chạy khi UNMOUNTED (Component biến mất)
    return () => {
      console.log("🔴 Component ĐÃ BỊ UNMOUNTED!");
      clearInterval(timer); // Dọn dẹp bộ đếm để không bị rò rỉ bộ nhớ
    };
  }, []); // <--- Mảng rỗng quyết định việc chỉ chạy 1 lần lúc Mount

  return (
    <div style={{ padding: 20, backgroundColor: "#ffeaa7", marginTop: 10 }}>
      <h2>Xin chào, tôi là Child Component! 👋</h2>
    </div>
  );
}

// --- APP COMPONENT ---
function App() {
  // State dùng để quyết định có hiển thị ChildComponent hay không
  const [show, setShow] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setShow(!show)}>
        Nhấn để Bật/Tắt (Mount/Unmount)
      </button>

      {/* Nếu show = true thì render (Mount), false thì gỡ bỏ (Unmount) */}
      {show && <ChildComponent />}
    </div>
  );
}

export default App;
