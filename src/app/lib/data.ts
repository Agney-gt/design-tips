import fs from "fs";
import path from "path";
import * as XLSX from "xlsx";
export const runtime = "nodejs";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function split(value: any) {
  if (!value) return [];

  return String(value)
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

export function getPages() {
  const filePath = path.join(process.cwd(), "design.xlsx");
  const buffer = fs.readFileSync(filePath);

  const workbook = XLSX.read(buffer, {
    type: "buffer",
  });

  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rows = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, {
    defval: "",
  });

  return rows.map((row) => {
    const repeatedId = row["Is Repeated"] || row["is repeated"] || "";

    const id = row["ID"];
    const ownImageName = `${id}.png`;
    const repeatedImageName = repeatedId ? `${repeatedId}.png` : ownImageName;
    const publicDir = path.join(process.cwd(), "public");
    const imageToUse = fs.existsSync(path.join(publicDir, ownImageName))
      ? `/${ownImageName}`
      : `/${repeatedImageName}`;

    return {
      id: row["ID"],

      category: row["Category"],

      subcategory: row["Subcategory"],

      problem: row["Problem"],

      principles: split(row["Principles"]),

      badDesign: row["Bad Design"],

      goodDesign: row["Good Design"],

      explanation: row["Explanation"],

      why: split(row["Why"]),

      mistakes: split(row["Common Mistakes"]),

      checklist: split(row["Checklist"]),

      tailwind: row["Tailwind"],

      image: imageToUse,

      rule: row["Rule"],

      ruleDesc: row["RuleDesc"],

      isRepeated: repeatedId,
    };
  });
}
