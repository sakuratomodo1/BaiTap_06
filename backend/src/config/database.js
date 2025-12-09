const { Sequelize } = require("sequelize");
const dotenv = require("dotenv");

dotenv.config();

const { DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_DIALECT, DB_PORT } = process.env;

const sequelize = new Sequelize(
    DB_NAME,
    DB_USER,
    DB_PASSWORD,
    {
        host: DB_HOST,
        port: DB_PORT || 3306,
        dialect: DB_DIALECT,
        logging: false
    }
);

const connection = async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ MySQL Connection has been established successfully.");

        // --- THÊM ĐOẠN NÀY ---
        // alter: true => Tự động sửa bảng nếu có thay đổi cột
        // force: false => Không xóa bảng cũ (nếu để true là nó xóa sạch dữ liệu đấy)
        await sequelize.sync({ alter: true });
        console.log("✅ All models were synchronized successfully.");
        // ---------------------

    } catch (error) {
        console.error("Unable to connect to the database:", error.message);
        process.exit(1);
    }
};

module.exports = { sequelize, connection };