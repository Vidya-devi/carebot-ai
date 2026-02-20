// In-memory data store — no MongoDB required
const store = {
  appointments: [],
  nextId: 1
};

const getAll = () => store.appointments;

const getByPatient = (patientId) =>
  store.appointments.filter((a) => a.patient === patientId);

const create = (data) => {
  const appointment = {
    _id: `appt_${store.nextId++}`,
    ...data,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  store.appointments.push(appointment);
  return appointment;
};

const findById = (id) => store.appointments.find((a) => a._id === id);

const updateStatus = (id, status) => {
  const appt = findById(id);
  if (appt) {
    appt.status = status;
  }
  return appt;
};

module.exports = { getAll, getByPatient, create, findById, updateStatus };
