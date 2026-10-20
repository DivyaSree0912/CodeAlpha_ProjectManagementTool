const mongoose = require("mongoose");

function invalid(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function validateBody(validator) {
  return (req, res, next) => {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return next(invalid("Request body must be a JSON object"));
    }

    try {
      validator(req.body);
      next();
    } catch (error) {
      next(error);
    }
  };
}

function requireString(body, field, { required = true, maxLength = 1000 } = {}) {
  const value = body[field];
  if (value === undefined && !required) return;
  if (!required && typeof value === "string" && !value.trim()) return;
  if (typeof value !== "string" || !value.trim()) {
    throw invalid(`${field} is required and must be a non-empty string`);
  }
  if (value.trim().length > maxLength) {
    throw invalid(`${field} must be ${maxLength} characters or fewer`);
  }
}

function validateProject(body) {
  requireString(body, "title", { maxLength: 120 });
  requireString(body, "description");
}

function validateTaskCreate(body) {
  requireString(body, "title", { maxLength: 120 });
  requireString(body, "description", { required: false });
  if (!mongoose.Types.ObjectId.isValid(body.projectId)) {
    throw invalid("projectId must be a valid project ID");
  }
}

function validateTaskEdit(body) {
  const allowed = ["title", "description"];
  if (Object.keys(body).some((field) => !allowed.includes(field))) {
    throw invalid("Only title and description can be edited here");
  }
  requireString(body, "title", { maxLength: 120 });
  requireString(body, "description", { required: false });
}

function validateTaskStatus(body) {
  if (!["To Do", "In Progress", "Completed"].includes(body.status)) {
    throw invalid("status must be To Do, In Progress, or Completed");
  }
}

function validateRegistration(body) {
  requireString(body, "name", { maxLength: 120 });
  requireString(body, "email", { maxLength: 254 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
    throw invalid("email must be a valid email address");
  }
  requireString(body, "password", { maxLength: 128 });
  if (body.password.length < 8) {
    throw invalid("password must be at least 8 characters");
  }
}

function validateLogin(body) {
  requireString(body, "email", { maxLength: 254 });
  requireString(body, "password", { maxLength: 128 });
}

function validateObjectId(parameter) {
  return (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params[parameter])) {
      return next(invalid(`${parameter} must be a valid ID`));
    }
    next();
  };
}

module.exports = {
  validateBody,
  validateProject,
  validateTaskCreate,
  validateTaskEdit,
  validateTaskStatus,
  validateRegistration,
  validateLogin,
  validateObjectId,
};
