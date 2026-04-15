import fs from 'fs';

export function saveLocators(filePath, locators) {
  let content = '';

  if (fs.existsSync(filePath)) {
    content = fs.readFileSync(filePath, 'utf-8');
  }

  locators.forEach((loc, i) => {
    if (!content.includes(loc)) {
      content += `\nexport const auto_${i} = '${loc}';`;
    }
  });

  fs.writeFileSync(filePath, content);
}