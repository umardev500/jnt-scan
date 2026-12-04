// Copy only task codes (2nd td) starting with "JBGX"
const rows = [...document.querySelectorAll("tr.group")];

const values = rows
  .map(row => {
    const tds = row.querySelectorAll("td");
    return (tds[1]?.innerText ?? "").replace(/\s+/g, " ").trim();
  })
  .filter(code => /^JBGX/i.test(code));

// Log total
console.log(`Total JBGX codes: ${values.length}`);

// Copy to clipboard
copy(values.join("\n"));