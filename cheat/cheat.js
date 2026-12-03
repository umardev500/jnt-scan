// copy plate and vendor name
const rows = [...document.querySelectorAll("tr.group")];

const values = rows.map(row => {
  const cells = row.querySelectorAll("td, th");
  return [
    cells[3]?.innerText.trim() ?? "",
    cells[4]?.innerText.trim() ?? ""
  ].join("\t");
});

copy(values.join("\n"));