import { useEffect, useState } from "react";
function Content() {
  const [avatar, setAvatar] = useState();
  useEffect(() => {
    return () => avatar && URL.revokeObjectURL(avatar.preview);
  }, [avatar]);
  const handelPreviewAvatar = (e) => {
    const file = e.target.files[0];
    file.preview = URL.createObjectURL(file);
    setAvatar(file);
  };
  return (
    <div className="content">
      <input type="file" onChange={handelPreviewAvatar} />
      {avatar && <img src={avatar.preview} alt="" width="80%" />}
    </div>
  );
}
export default Content;
