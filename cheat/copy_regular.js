// copy task code (2nd td) excluding codes starting with "JBGX"
const rows = [...document.querySelectorAll("tr.group")];

const values = rows
  .map(row => {
    const tds = row.querySelectorAll("td");
    return (tds[1]?.innerText ?? "").replace(/\s+/g, " ").trim();
  })
  .filter(code => code !== "" && !/^JBGX/i.test(code));

copy(values.join("\n"));