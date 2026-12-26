const express = require('express');
const router = express.Router();
const { getOrganizations, getOrganizationServices } = require('../controllers/orgController');

router.get('/', getOrganizations);
router.get('/:orgId/services', getOrganizationServices);

module.exports = router;
