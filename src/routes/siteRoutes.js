const express = require('express');

const siteController = require('../controllers/siteController');

const router = express.Router();

router.get('/', siteController.home);
router.get('/about', siteController.about);
router.get('/services', siteController.services);
router.get('/services/:slug', siteController.serviceDetail);
router.get('/contact', siteController.contact);

module.exports = router;
