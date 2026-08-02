import Paragraph from "./Paragraph";
function Content({ theme }) {
  return (
    <div className="content" style={{ padding: 20 }}>
      <Paragraph theme={theme} />
    </div>
  );
}

export default Content;
