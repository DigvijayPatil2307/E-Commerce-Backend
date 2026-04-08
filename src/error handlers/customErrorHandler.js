export default class CustomErrorHanlder extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
}
