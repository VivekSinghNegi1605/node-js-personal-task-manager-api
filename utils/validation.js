const isNull = (value) => {
  return value === null || value === undefined;
};

const isEmpty = (value) => {
  if (typeof value === "string" && value.trim() === "") {
    return true;
  }

  if (Array.isArray(value) && value.length === 0) {
    return true;
  }

  if (typeof value === "object" && Object.keys(value).length === 0) {
    return true;
  }

  return false;
};

const isEmail = (email) => {
  const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  return emailPattern.test(email);
};

const isPassword = (password) => {
  const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordPattern.test(password);
};

const isPasswordLength = (password) => {
  return password.length >= 8;
};

const isIn = (arr, value) => {
  return arr.includes(value);
};

const isValidDateFormat = (date) => {
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  return datePattern.test(date);
};

module.exports = {
  isNull,
  isEmpty,
  isEmail,
  isPassword,
  isPasswordLength,
  isIn,
  isValidDateFormat,
};
