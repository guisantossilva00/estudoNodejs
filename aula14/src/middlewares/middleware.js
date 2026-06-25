exports.middlewareGlobal = (req, res, next) => {
    res.local.umaVariavelLocal = 'Variavel local';
    next();
}