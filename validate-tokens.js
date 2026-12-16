import fs from 'node:fs';
import path from 'node:path';

const requiredTypes = [
    'color',
    'dimension',
    'fontFamily',
    'fontWeight',
    'boxShadow'
];

const errors = [];

function validate(filePath) {
    let content;

    try {
        content = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (error) {
        errors.push(`❌ ${filePath}: некорректный JSON`);
        return;
    }

    function traverse(value, currentPath = '') {
        if (
            value === null ||
            typeof value !== 'object' ||
            Array.isArray(value)
        ) {
            return;
        }

        if ('$value' in value) {
            if (!('$type' in value)) {
                errors.push(
                    `❌ ${filePath}: ${currentPath} — отсутствует $type`
                );
            } else if (!requiredTypes.includes(value.$type)) {
                errors.push(
                    `⚠️ ${filePath}: ${currentPath} — неизвестный тип ${value.$type}`
                );
            }

            return;
        }

        for (const [key, child] of Object.entries(value)) {
            traverse(
                child,
                currentPath ? `${currentPath}.${key}` : key
            );
        }
    }

    traverse(content);
}

function walk(dir) {
    for (const file of fs.readdirSync(dir)) {
        const full = path.join(dir, file);

        if (fs.statSync(full).isDirectory()) {
            walk(full);
        } else if (file.endsWith('.json')) {
            validate(full);
        }
    }
}

walk('tokens');

if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
} else {
    console.log('✅ Все токены валидны');
}