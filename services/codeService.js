require("dotenv").config();

class CodeService {
  static validateMemberCode(code) {
    return code === process.env.MEMBER_SECRET_CODE;
  }

  static validateAdminCode(code) {
    return code === process.env.ADMIN_SECRET_CODE;
  }
}

module.exports = CodeService;
