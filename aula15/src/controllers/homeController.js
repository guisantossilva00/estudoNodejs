exports.paginaInicial = (req, res) => {
    res.render('index', {
      titulo: 'Titulo',
      numeros: [0, 2, 4, 6, 8]
    });
    return;
}

exports.trataPost = (req, res, next) => {
    res.send(req.body);
    return;
}