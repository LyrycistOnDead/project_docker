class HttpError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

function validateId(rawId) {
    const id = parseInt(rawId, 10);

    if(Number.isNaN(id) || id <= 0) {
        throw new HttpError(400, 'Некорректный ID');
    }

    return id;
}

function validateBookForCreate(body) {
    const { title, price } = body;
    if ('id' in body) throw new HttpError(400, 'Поле ID менять нельзя');

    const badTitle = typeof title !== 'string' || title.trim().length === 0;
    const badPrice = typeof price !== 'number' || !Number.isFinite(price) || price <= 0;

    if (badTitle || badPrice) {
        throw new HttpError(400, 'Некорректные данные для создания книги');
    }

    return { title: title.trim(), price };
}

function validateBookForReplace(body) {
    const { title, price } = body;
    if ('id' in body) throw new HttpError(400, 'Поле ID менять нельзя');

    const badTitle = typeof title !== 'string' || title.trim().length === 0;
    const badPrice = typeof price !== 'number' || !Number.isFinite(price) || price <= 0;

    if (badTitle || badPrice) {
        throw new HttpError(400, 'Некорректные входные данные');
    }
    return {title: title.trim(), price};
}

function validateBookForPatch(body) {
    const { title, price } = body
    if ('id' in body) throw new HttpError(400, 'Поле ID менять нельзя');

    const titleProvided = typeof title !== 'undefined';
    const priceProvided = typeof price !== 'undefined';

    if (!titleProvided && !priceProvided) {
        throw new HttpError(400, 'Нечего обновить');
    }

    const delta = {};

    if (titleProvided) {
        if (typeof title !== 'string' || title.trim().length === 0) {
            throw new HttpError(400, 'Некорректное имя книги');
        } 
    delta.title = title.trim();
    }

    if (priceProvided) {
        if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0 ) {
            throw new HttpError(400, 'Некорректная цена книги');
        } 
    delta.price = price;
    }

    return delta;
}

module.exports = { validateBookForReplace, validateId, validateBookForPatch, validateBookForCreate, HttpError};