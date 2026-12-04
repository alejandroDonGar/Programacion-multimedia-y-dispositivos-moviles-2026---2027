const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

//? En el navegador, SQLite es un archivo '.wasm'. Aquí se le dice a Expo que lo acepte.
config.resolver.assetExts.push('wasm');

//? Chrome solo deja funcionar a SQLite si la página llega con estas dos cabeceras.
config.server.enhanceMiddleware = (middleware) => {
    return (req, res, next) => {
        res.setHeader('Cross-Origin-Embedder-Policy', 'credentialless');
        res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
        middleware(req, res, next);
    };
};

module.exports = config;