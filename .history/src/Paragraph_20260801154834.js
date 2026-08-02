import { themeContext } from "./App.js";
import { useContext } from "react";
function Paragraph() {
  const theme = useContext(themeContext);
  return (
    <p className={theme}>
      Stricter Philippine rice inspections raise bar for Vietnamese exporters
      In-Depth Philippine importers have notified Vietnamese suppliers that
      authorities are stepping up pesticide residue inspections on rice imports,
      requiring...
    </p>
  );
}
export default Paragraph;
