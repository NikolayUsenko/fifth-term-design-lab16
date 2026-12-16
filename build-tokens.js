import StyleDictionary from 'style-dictionary';
import chokidar from 'chokidar';

import {
    lightConfig,
    darkConfig
} from './style-dictionary.config.js';

async function build() {
    console.log('🎨 Генерация дизайн-токенов...');

    const sdLight = new StyleDictionary(lightConfig);
    const sdDark = new StyleDictionary(darkConfig);

    await sdLight.buildAllPlatforms();
    await sdDark.buildAllPlatforms();

    console.log('✅ Токены сгенерированы!');
}

await build();

// Watch-режим.
if (process.argv.includes('--watch')) {
    console.log('👀 Watch-режим: отслеживание JSON-файлов');

    chokidar.watch('tokens/**/*.json').on('all', async (event, file) => {
        if (event === 'change' || event === 'add') {
            console.log(`📝 Изменения — пересборка: ${file}`);
            await build();
        }
    });
}