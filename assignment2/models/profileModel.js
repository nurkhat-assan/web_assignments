let profiles = [
  {
    id: 1,
    name: 'Nurkhat Assan',
    email: 'nurkhat@mail.com',
    title: 'Backend Developer',
    bio: 'Student learning Node.js and Express.'
  }
];

let currentId = 2;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find(p => p.id === Number(id));
}

function create(data) {
  const newProfile = {
    id: currentId,
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio
  };
  currentId++;
  profiles.push(newProfile);
  return newProfile;
}

function update(id, data) {
  const index = profiles.findIndex(p => p.id === Number(id));
  if (index === -1) {
    return null;
  }

  profiles[index] = {
    id: Number(id),
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio
  };
  return profiles[index];
}

function remove(id) {
  const index = profiles.findIndex(p => p.id === Number(id));
  if (index === -1) {
    return null;
  }

  const deleted = profiles[index];
  profiles.splice(index, 1);
  return deleted;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};