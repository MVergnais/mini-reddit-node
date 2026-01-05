const express = require('express');
const router = express.Router();
const linkController = require('../controllers/linkController');

/**
 * Routes CRUD pour les liens
 * CRUD = Creat, Read, Update, Delete
 **/

router.get('/',  linkController.getAllLinks) // /api/links
router.post ('/:id',  linkController.createLink)
router.get('/:id',  linkController.getLinkById)
router.put ('/:id',  linkController.updateLinkById)
router.delete ('/:id',  linkController.deleteLink);

module.exports = router;