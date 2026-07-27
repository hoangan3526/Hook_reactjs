import { useEffect, useState } from "react";
function Content() {
  const [avatar, setAvatar] = useState();
  const handelPreviewAvatar = (e) => {
    const file = e.target.files[0];
    setAvatar(URL.createObjectURL(file));
  };
  return (
    <div className="content">
      <input type="file" onChange={handelPreviewAvatar} />
      {avatar && <img src={avatar} alt="" style={{ width: "80%" }} />}
    </div>
  );
}
export default Content;
