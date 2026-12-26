const { memoryDb } = require('../config/db');

const getOrganizations = async (req, res) => {
  try {
    const { type, search, sortBy } = req.query;
    let list = [...memoryDb.organizations];

    // 1. Category Filtering
    if (type && type !== 'All') {
      const targetType = type.toLowerCase();
      list = list.filter(o => {
        const oType = (o.type || '').toLowerCase();
        if (targetType === 'bank' || targetType === 'banks') return oType.includes('bank');
        if (targetType === 'hospital' || targetType === 'hospitals') return oType.includes('hospital');
        if (targetType === 'government' || targetType === 'govt') return oType.includes('government') || oType.includes('rto') || oType.includes('transport');
        if (targetType === 'passport') return oType.includes('passport');
        if (targetType === 'education' || targetType === 'college') return oType.includes('college') || oType.includes('education');
        if (targetType === 'railway' || targetType === 'railways') return oType.includes('railway');
        if (targetType === 'clinics' || targetType === 'clinic') return oType.includes('clinic') || oType.includes('hospital');
        if (targetType === 'municipal' || targetType === 'municipality') return oType.includes('municipality') || oType.includes('utilities') || oType.includes('government');
        return oType.includes(targetType);
      });
    }

    // 2. Search Query Filtering
    if (search && search.trim() !== '') {
      const q = search.toLowerCase();
      list = list.filter(o =>
        o.name.toLowerCase().includes(q) ||
        (o.description && o.description.toLowerCase().includes(q)) ||
        (o.address && o.address.toLowerCase().includes(q)) ||
        (o.type && o.type.toLowerCase().includes(q))
      );
    }

    // 3. Sorting
    if (sortBy === 'shortest_queue') {
      list.sort((a, b) => (a.active_waiting || 0) - (b.active_waiting || 0));
    } else if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'category') {
      list.sort((a, b) => a.type.localeCompare(b.type));
    }

    return res.json({ success: true, count: list.length, data: list });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getOrganizationServices = async (req, res) => {
  try {
    const orgIdNum = parseInt(req.params.orgId);
    let services = memoryDb.services.filter(s => s.organization_id === orgIdNum);
    
    // Safety Fallback: If no explicit service exists, create default services
    if (services.length === 0) {
      const org = memoryDb.organizations.find(o => o.id === orgIdNum);
      const codePrefix = org ? org.name.substring(0, 4).replace(/[^A-Z]/gi, '').toUpperCase() : 'DEMO';
      
      const newServices = [
        { id: memoryDb.services.length + 1, organization_id: orgIdNum, name: 'General Counter & Enquiries', code: `${codePrefix}-GEN`, avg_service_time_mins: 8, status: 'Active' },
        { id: memoryDb.services.length + 2, organization_id: orgIdNum, name: 'Document Verification Counter', code: `${codePrefix}-VERIF`, avg_service_time_mins: 10, status: 'Active' },
        { id: memoryDb.services.length + 3, organization_id: orgIdNum, name: 'Token Payment & Billing Desk', code: `${codePrefix}-BILL`, avg_service_time_mins: 5, status: 'Active' }
      ];

      memoryDb.services.push(...newServices);
      services = newServices;
    }

    return res.json({ success: true, count: services.length, data: services });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getOrganizations,
  getOrganizationServices
};
