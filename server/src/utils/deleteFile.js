const { unlink } = require('fs/promises');

const deleteFile = async (filePath) => {
    try {
        await unlink(filePath);
    } catch (error) {
        throw error;
    }
};

module.exports = deleteFile;
