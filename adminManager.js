const fs = require('fs');
const path = './admins.json';

function loadData() {
    return JSON.parse(fs.readFileSync(path, 'utf8'));
}

function saveData(data) {
    fs.writeFileSync(path, JSON.stringify(data, null, 2));
}

function isSuperAdmin(id) {
    return loadData().superAdmins.includes(id);
}

function isAdmin(id) {
    const data = loadData();
    return data.superAdmins.includes(id) || data.admins.includes(id);
}

function addAdmin(by, id) {
    const data = loadData();
    data.admins.push(id);
    data.logs.push(`➕ ${by} added ${id}`);
    saveData(data);
}

function removeAdmin(by, id) {
    const data = loadData();
    data.admins = data.admins.filter(x => x !== id);
    data.logs.push(`➖ ${by} removed ${id}`);
    saveData(data);
}

module.exports = {
    isAdmin,
    isSuperAdmin,
    addAdmin,
    removeAdmin,
    loadData
};
