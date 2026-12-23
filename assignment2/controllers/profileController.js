const profileModel = require('../models/profileModel');

function getProfiles(req, res) {
  const profiles = profileModel.getAll();
  res.status(200).json(profiles);
}

function getProfile(req, res) {
  const profile = profileModel.getById(req.params.id);

  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(profile);
}

function createProfile(req, res) {
  const newProfile = profileModel.create(req.body);
  res.status(201).json(newProfile);
}

function updateProfile(req, res) {
  const updated = profileModel.update(req.params.id, req.body);

  if (!updated) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(updated);
}

function deleteProfile(req, res) {
  const deleted = profileModel.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json({ message: 'Profile deleted', profile: deleted });
}

module.exports = {
  getProfiles,
  getProfile,
  createProfile,
  updateProfile,
  deleteProfile
};