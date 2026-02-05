const { HttpError, validateId, validateBookForCreate, validateBookForReplace, validateBookForPatch } = require('../validators/books.validators');
const service = require('../services/books.service');

const asyncHandler = fn => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

const list = asyncHandler(async (req, res) => {
    const books = await service.list();
    res.json({ books });
});

const get = asyncHandler(async (req, res) => {
    const id = validateId(req.params.id);
    const book = await service.getById(id);
    if (!book) throw new HttpError(404, 'Книга не найдена');
    res.json({ book });
});

const create = asyncHandler(async (req, res) => {
    const data = validateBookForCreate(req.body);
    const book = await service.create(data);
    res.status(201).json({ book });
});

const replace = asyncHandler(async (req, res) => {
    const id = validateId(req.params.id);
    const data = validateBookForReplace(req.body);
    const book = await service.replace(id, data);
    if (!book) throw new HttpError(404, 'Книга не найдена');
    res.json({ book });
});

const patch = asyncHandler(async (req, res) => {
    const id = validateId(req.params.id);
    const delta = validateBookForPatch(req.body);
    const book = await service.patch(id, delta);
    if (!book) throw new HttpError(404, 'Книга не найдена');
    res.json({ book });
});

const remove = asyncHandler(async (req, res) => {
    const id = validateId(req.params.id);
    const ok = await service.remove(id);
    if (!ok) throw new HttpError(404, 'Книга не найдена');
    res.status(204).send();
});

module.exports = { list, get, create, replace, patch, remove };