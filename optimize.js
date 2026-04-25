const fs = require('fs');
const path = require('path');

const dir = 'f:\\szkola\\witryny internetowe\\klasa4\\projekt';

fs.readdirSync(dir).forEach(file => {
    if (file.endsWith('.html')) {
        const filePath = path.join(dir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        const cssLink = '<link rel="stylesheet" href="./assets/css/style.css">';
        const replaceCssLink = `<link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Oswald:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="./assets/css/style.css">`;
        
        if (content.includes(cssLink) && !content.includes('fonts.googleapis.com')) {
            content = content.replace(cssLink, replaceCssLink);
        }

        const bootstrapBundleRegex = /<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/bootstrap@5\.3\.2\/dist\/js\/bootstrap\.bundle\.min\.js"><\/script>/g;
        if (bootstrapBundleRegex.test(content)) {
            content = content.replace(bootstrapBundleRegex, '<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.min.js" defer></script>');
        }

        const mainJsRegex = /<script src="\.\/assets\/js\/main\.js"><\/script>/g;
        if (mainJsRegex.test(content)) {
            content = content.replace(mainJsRegex, '<script src="./assets/js/main.js" defer></script>');
        }

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${file}`);
    }
});
