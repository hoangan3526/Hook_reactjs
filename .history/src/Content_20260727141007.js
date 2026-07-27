// import { useEffect, useState } from "react";
function Content() {
  // const [file , setFile ] = useState();
  const handelPreviewAvatar = (e) => {
    const file = e.target.files[0];
    console.log(URL.createObjectURL(file));
  };
  return (
    <div className="content">
      <input type="file" onChange={handelPreviewAvatar} />
    </div>
  );
}
export default Content;
