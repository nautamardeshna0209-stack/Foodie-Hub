function normalizeDoc(doc) {
  if (!doc) return doc;

  if (Array.isArray(doc)) {
    return doc.map((item) => normalizeDoc(item));
  }

  const {
    _id,
    __v,
    password_hash,
    user_id,
    ...rest
  } = doc;

  const normalized = {
    ...rest
  };

  if (_id) {
    normalized.id = String(_id);
  }

  if (user_id && typeof user_id === 'object' && user_id.email) {
    normalized.email = user_id.email;
    if (user_id.name) {
      normalized.user_name = user_id.name;
    }
  } else if (user_id && typeof user_id !== 'object') {
    normalized.user_id = String(user_id);
  }

  return normalized;
}

module.exports = {
  normalizeDoc
};
