import { Router } from 'express';

import {
    getMongoProducts,
    getMongoProductsJson,
    insertOneProduct,
    insertManyProducts,
    updateOneProduct,
    updateManyProducts,
    replaceOneProduct,
    deleteOneProduct,
    deleteManyProducts,
} from '../controllers/mongoProductsController';

const router = Router();

router.get('/', getMongoProducts);

router.get('/json', getMongoProductsJson);

router.post('/insert-one', insertOneProduct);

router.post('/insert-many', insertManyProducts);

router.patch('/update-one/:id', updateOneProduct);

router.patch('/update-many', updateManyProducts);

router.put('/replace-one/:id', replaceOneProduct);

router.delete('/delete-one/:id', deleteOneProduct);

router.delete('/delete-many', deleteManyProducts);

export default router;